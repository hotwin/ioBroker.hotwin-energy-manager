'use strict';

(() => {
    const host = document.getElementById('energy-config');
    const shadow = host.attachShadow({ mode:'open' });
    shadow.append(document.getElementById('energy-shell').content.cloneNode(true));
    const query = new URLSearchParams(location.search);
    const isDark = () => query.get('react') === 'dark' || !query.has('react') && matchMedia('(prefers-color-scheme: dark)').matches;
    const setTheme = () => host.dataset.theme = isDark() ? 'dark' : 'light';
    setTheme();
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change',setTheme);
    const $ = id => shadow.getElementById(id);
    const pane = $('page');
    let de = true, dict = {}, schema = {}, initial = {}, config, notify, choices = [], roomChoices = [], page = 'devices', search = '';
    let revision = 0, edits = 0, picker, includedPowerIds = new Set();
    let nextLink = { children:[] }, identities = [];
    const tr = (german, english) => de ? german : english;
    const t = key => typeof key === 'string' ? dict[key] || key : key?.[de ? 'de' : 'en'] || key?.en || '';
    const n = (tag,text,style) => {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (style) node.className = style;
        return node;
    };
    const btn = (label,run,style = '') => {
        const b = n('button',label,'button ' + style); b.type = 'button'; b.addEventListener('click',run);return b;
    };
    const msg = text => { $('feedback').textContent = text; };
    const changed = () => {
        edits++;
        notify(JSON.stringify(initial) !== JSON.stringify(config));
        msg(tr('Änderungen erst mit „Speichern“ übernehmen.','Use Save to apply changes.'));
    };
    const brands = [['shelly','Shelly'],['tuya','Tuya'],['zigbee','Zigbee / Zigbee2MQTT']];
    const expandedCatalog = { meters:new Set(), rooms:new Set(), points:new Set() };
    const sections = [
        ['devices','Geräte erkennen','Detect devices','Hersteller auswählen und festlegen, welche Geräte erfasst werden.','Choose brands and which devices to include.'],
        ['meterConnections','Steckdosen zuordnen','Link outlets','Festlegen, welche Messsteckdose in welcher steckt.','Set which metering outlet is plugged into which.'],
        ['namesRooms','Namen & Räume','Names & rooms','Anzeigenamen ändern und Messgeräte Räumen zuordnen.','Edit display names and assign meters to rooms.'],
        ['tariff','Stromtarif','Electricity tariff','Vertrag, Preisquelle und Abschläge.','Contract, price feed and advance payments.'],
        ['measurement','Zähler & Verlauf','Meters & history','Hausstromzähler, Solar und Messverlauf einrichten.','Set up the main meter, solar and measurement history.'],
        ['dashboardAppearance','Dashboard-Design','Dashboard design','Ansicht, Farben und Navigation einstellen.','Choose the design, colors and navigation.'],
        ['meterTechnical','Erweitert','Advanced','Manuelle Datenpunkte und technische Dashboard-Optionen.','Manual data points and technical dashboard options.'],
    ];
    function surface(title) {
        const card=n('section',null,'surface'); if(title)card.append(n('h2',title));pane.append(card);return card;
    }
    function option(select,value,label) {
        const o=n('option',label);o.value=String(value ?? '');select.append(o);
    }
    function rpc(op,...args) {
        return new Promise((resolve,reject) => {
            const timer=setTimeout(()=>reject(new Error('timeout')),8000);
            window.socket.emit(op,...args,(...r)=>{
                clearTimeout(timer);
                if (op==='sendTo' && r.length===1 && typeof r[0]!=='string') return resolve(r[0]);
                if (r[0]) reject(new Error('request failed')); else resolve(r[1]);
            });
        });
    }
    const send = (command,data) => rpc('sendTo','hotwin-energy-manager.' + window.instance,command,data);
    async function assets() {
        const loc=de?'de':'en';
        const [def,lang]=await Promise.all([fetch('settings-schema.json'),fetch('i18n/'+loc+'/translations.json')]);
        if (!def.ok || !lang.ok) throw new Error('schema');
        schema=(await def.json()).items;dict=await lang.json();
    }
    async function pickPoint(value,callback) {
        if (!picker) {
            picker=(async()=>{
                for (const href of ['../../lib/css/themes/jquery-ui/default/jquery-ui.min.css',
                    '../../lib/css/fancytree/ui.fancytree.min.css','../../lib/css/iob/selectID.css']) {
                    const link=n('link');link.rel='stylesheet';link.href=href;document.head.append(link);
                }
                for (const src of ['../../lib/js/jquery-ui-1.10.3.full.min.js',
                    '../../lib/js/jquery.fancytree-all.min.js','../../lib/js/selectID.js']) {
                    await new Promise((resolve,reject)=>{
                        const script=n('script');script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script);
                    });
                }
            })().catch(error=>{picker=null;throw error;});
        }
        try { await picker; window.showSelectIdDialog(value,callback); }
        catch { msg(tr('Auswahldialog nicht verfügbar. Die Datenpunkt-ID kann von Hand eingegeben werden.',
            'Picker unavailable. You can enter the state ID manually.')); }
    }
    function roomSelect(value, automatic = '') {
        const input=n('select');
        option(input,'',automatic ? tr('Automatisch: ','Automatic: ')+automatic : tr('Automatisch','Automatic'));
        for (const room of roomChoices) option(input,room,room);
        if (value && !roomChoices.includes(value)) option(input,value,value);
        input.value=value || '';
        input.setAttribute('aria-label',t('source_room'));
        return input;
    }
    const roomRows = () => Array.isArray(config.meterDeviceNames) ? config.meterDeviceNames : [];
    function roomChange(id,value) {
        const list=roomRows();
        const meter=identityFor(id);
        const match=list.find(row=>row.meterId===id);
        if (!value && meter) {
            const rows=overridesFor(meter);
            config.meterDeviceNames=list.map(row=>rows.includes(row)?{...row,room:''}:row);
        } else {
            config.meterDeviceNames=match ? list.map(row=>row===match?{...row,room:value}:row) :
                [...list,{meterId:id,room:value}];
        }
        changed();
    }
    function identityFor(id) {
        return identities.find(meter=>id && (meter.powerId===id || meter.energyId===id));
    }
    function overridesFor(meter) {
        return roomRows().filter(row=>row.meterId && (row.meterId===meter.powerId || row.meterId===meter.energyId));
    }
    function resetIdentity(meter,key) {
        const rows=overridesFor(meter);
        if (rows.some(row=>row[key])) {
            config.meterDeviceNames=roomRows().map(row=>rows.includes(row)?{...row,[key]:''}:row);
        }
        if(key==='name' && meter.aliasKey && Object.hasOwn(config.deviceAliases || {},meter.aliasKey)) {
            const aliases={...config.deviceAliases};delete aliases[meter.aliasKey];config.deviceAliases=aliases;
        }
        changed();render();
        $('sections').querySelector('[aria-current=page]')?.focus({preventScroll:true});
    }
    function identityDifferences(card) {
        const differences=n('div',null,'stack');
        for(const meter of identities) {
            const rows=overridesFor(meter);
            const currentName=rows.findLast(row=>row.meterId===meter.powerId && typeof row.name==='string')?.name ??
                rows.findLast(row=>row.meterId===meter.energyId && typeof row.name==='string')?.name ??
                config.deviceAliases?.[meter.aliasKey];
            const currentRoom=rows.findLast(row=>row.meterId===meter.powerId && row.room?.trim())?.room ||
                rows.findLast(row=>row.meterId===meter.energyId && row.room?.trim())?.room;
            for(const [key,current,original,reset] of [
                ['name',currentName,meter.defaultName,tr('Standardnamen verwenden','Use default name')],
                ['room',currentRoom,meter.defaultRoom,tr('Raum automatisch übernehmen','Use automatic room')],
            ]) {
                if(typeof current!=='string' || !current.trim() || current.trim()===original)continue;
                const line=n('div',null,'row');
                const description=n('div',null,'name');
                const subject=key==='name'?original:meter.defaultName;
                description.append(n('strong',subject),
                    n('small',tr('Eigene Einstellung: ','Custom setting: ')+current.trim()),
                    n('small',tr('Standard: ','Default: ')+(original||tr('Ohne Raum','No room'))));
                const action=btn(reset,()=>resetIdentity(meter,key));
                action.setAttribute('aria-label',reset+': '+subject);
                line.append(description,action);differences.append(line);
            }
        }
        if(differences.childElementCount)card.append(n('h3',tr('Abweichende Einstellungen','Overrides that differ')),differences);
    }
    function field(container,key,def,target,excluded = null) {
        const label=t(def.label || def.title || key);
        const box=n('div',null,'editor');
        container.append(box);
        let input;
        const isPicker=def.type==='objectId' || def.type==='autocompleteSendTo';
        if (key==='room') input=roomSelect(target[key]);
        else if (def.type==='select' || def.type==='autocompleteSendTo') {
            input=n('select');
            option(input,'',tr('Nicht ausgewählt','Not selected'));
            const opts=def.type==='select' ? def.options || [] : choices.filter(item=>item.value!==excluded);
            for (const item of opts) option(input,item.value,def.type==='select'?t(item.label):item.label);
            if (target[key] != null && target[key]!=='' && !Array.from(input.options).some(o=>o.value===String(target[key]))) {
                option(input,target[key],String(target[key]));
            }
            input.value = target[key] ?? '';
        } else {
            input=n('input');
            input.type=def.type==='checkbox'?'checkbox':def.type==='number'?'number':'text';
            if (input.type==='checkbox') input.checked=key==='autoShelly'?target[key]!==false:target[key]===true;
            else input.value=target[key] ?? '';
            if (def.type==='number') {
                input.step='any';
                if (def.min!=null) input.min=def.min;
                if (def.max!=null) input.max=def.max;
            }
            if (key==='contractStart') input.placeholder='YYYY-MM-DD';
            if (def.maxLength) input.maxLength=def.maxLength;
        }
        input.setAttribute('aria-label',label);
        const name=n('label');name.append(n('span',label),input);
        if (def.type==='checkbox') name.className='setting';
        else { name.className='editor'; }
        box.append(name);
        if (def.type==='objectId') box.append(btn(tr('Auswählen','Choose'),()=>void pickPoint(input.value,id=>{
            target[key]=id;input.value=id;changed();
        })));
        if (def.help && !isPicker) box.append(n('small',t(def.help)));
        const read = () => {
            if (input.type==='checkbox') return input.checked;
            if (input.type==='number') return input.value===''?null:input.valueAsNumber;
            if (def.type==='select') return (def.options || []).find(o=>String(o.value)===input.value)?.value ?? input.value;
            return input.value;
        };
        input.addEventListener(input.tagName==='SELECT' || input.type==='checkbox'?'change':'input', () => {
            target[key]=read();changed();
            if (key==='marketPriceSource' || key==='tariffFormula') render();
        });
        return input;
    }

    const configuredLinks = () => (Array.isArray(config.meterOverlaps)?config.meterOverlaps:[])
        .filter(row=>typeof row?.downstreamId==='string' && row.downstreamId &&
            typeof row.upstreamId==='string' && row.upstreamId);
    function linkError(rows, row, index) {
        const others=rows.filter((_,i)=>i!==index);
        if(others.some(r=>r.downstreamId===row.downstreamId)) {
            return tr('Diese Steckdose ist schon zugeordnet.','This meter already has a parent.');
        }
        const parents=new Map(others.map(r=>[r.downstreamId,r.upstreamId]));
        const visited=new Set([row.downstreamId]);
        for(let id=row.upstreamId;id;id=parents.get(id)) {
            if(visited.has(id))return tr('Die Verbindung würde einen Kreis erzeugen.','This would create a circular link.');
            visited.add(id);
        }
        return '';
    }
    function linkGroup(saved) {
        const form=n('div',null,'connection-form connection-batch');
        form.dataset.linkRow='new';
        form.append(n('h3',tr('Eine oder mehrere Steckdosen zuordnen','Link one or more outlets')));
        const grid=n('div',null,'layout connection-fields connection-batch-grid');
        const parentLabel=n('label',null,'editor');
        const parent=n('select');parent.name='upstreamId';
        option(parent,'',tr('Steckdose auswählen','Select an outlet'));
        for(const choice of choices)option(parent,choice.value,choice.label);
        parent.value=nextLink.upstreamId || '';
        parentLabel.append(n('span',tr('1. Welche Steckdose sitzt davor?','1. Which outlet sits upstream?')),parent,
            n('small',tr('Diese Steckdose nur einmal auswählen.','Select this outlet just once.')));
        const right=n('div',null,'connection-child-group');
        const child=n('select');child.name='downstreamId';
        const childLabel=n('label',null,'editor');
        childLabel.append(n('strong',tr('2. Welche Steckdosen stecken dahinter?','2. Which outlets plug in downstream?')),child);
        const summary=n('p',null,'connection-selection-title');
        summary.setAttribute('role','status');
        const entries=n('ul',null,'connection-child-rows');
        const apply=btn(tr('Zuordnung übernehmen','Apply links'),()=>{
            const result=[...saved];
            for(const downstreamId of nextLink.children.filter(Boolean)) {
                const row={upstreamId:parent.value,downstreamId};
                const problem=linkError(result,row,result.length);
                if(problem){msg(problem);return;}
                result.push(row);
            }
            if(!parent.value||result.length===saved.length)return;
            config.meterOverlaps=result;
            nextLink={upstreamId:parent.value,children:[]};
            changed();render();
            pane.querySelector('[data-link-row=new] select[name=downstreamId]')?.focus({preventScroll:true});
        },'primary');
        const drawChildren=()=>{
            child.replaceChildren();
            option(child,'',nextLink.children.length ? tr('Weitere Steckdose auswählen…','Select another outlet…') :
                tr('Erste Steckdose auswählen…','Select the first outlet…'));
            for(const choice of choices) {
                if(choice.value===parent.value || saved.some(row=>row.downstreamId===choice.value) ||
                    nextLink.children.includes(choice.value))continue;
                option(child,choice.value,choice.label);
            }
            child.disabled=child.options.length<2;
            entries.replaceChildren();
            const parentName=choices.find(choice=>choice.value===parent.value)?.label || parent.value;
            summary.textContent=nextLink.children.length
                ? (parentName ? tr('Schon in „','Already included in “') + parentName + tr('“ mitgemessen:','”:') :
                    tr('Ausgewählt, oben die Steckdose davor wählen.','Selected, choose the upstream outlet first.'))
                : '';
            summary.hidden=!summary.textContent;
            entries.hidden=!nextLink.children.length;
            for(const [index,value] of nextLink.children.entries()) {
                const name=choices.find(choice=>choice.value===value)?.label || value;
                const line=n('li',null,'connection-child-line');
                const remove=btn('×',()=>{
                    nextLink.children.splice(index,1);drawChildren();
                    child.focus({preventScroll:true});
                },'connection-child-remove');
                remove.setAttribute('aria-label',name+tr(' aus der Auswahl entfernen',' remove from selection'));
                line.append(n('span',name),remove);entries.append(line);
            }
            apply.disabled=!parent.value || !nextLink.children.length;
        };
        child.addEventListener('change',()=>{
            if(!child.value)return;
            const candidate={upstreamId:parent.value,downstreamId:child.value};
            const problem=linkError(saved,candidate,saved.length);
            if(problem){child.value='';msg(problem);return;}
            nextLink.children.push(child.value);
            msg('');drawChildren();
            if(child.disabled)apply.focus({preventScroll:true});
        });
        parent.addEventListener('change',()=>{
            const attempted=parent.value;
            const issue=nextLink.children.map(downstreamId=>linkError(saved,{upstreamId:attempted,downstreamId},saved.length))
                .find(Boolean);
            if(issue && attempted){parent.value=nextLink.upstreamId || '';msg(issue);return;}
            nextLink.upstreamId=attempted;
            msg('');drawChildren();
        });
        right.append(childLabel,summary,entries);grid.append(parentLabel,right);form.append(grid);
        const footer=n('div',null,'connection-batch-footer');
        footer.append(apply,n('small',tr('Die Zuordnungen werden erst mit „Speichern“ aktiv.','The links only take effect when you Save.')));
        form.append(footer);drawChildren();
        return form;
    }
    function linkRows(card) {
        const saved=configuredLinks();
        const label=id=>choices.find(item=>item.value===id)?.label || id;
        const explanation=n('div',null,'connection-guide');
        const intro=n('div',null,'connection-copy');
        intro.append(
            n('p',tr('Nur eintragen, wenn eine Messsteckdose wirklich in einer anderen steckt.',
                'Only add a link if one metering outlet is physically plugged into another.')),
            n('small',tr('Die erste Steckdose misst den Verbrauch dahinter bereits mit. Beide bleiben einzeln sichtbar, aber der Verbrauch wird nicht doppelt gezählt.',
                'The first meter already includes the power used downstream. Both stay visible, but their usage is not counted twice.'))
        );
        const example=n('div',null,'connection-example');
        example.append(
            n('small',tr('BEISPIEL · KEINE LIVEWERTE','EXAMPLE · NOT LIVE DATA')),
            n('div',tr('Hauptsteckdose Aquarium · 210 W','Main aquarium outlet · 210 W')),
            n('div',tr('Heizstab-Steckdose · 150 W','Heater outlet · 150 W'),'connection-example-child'),
            n('strong',tr('Zusammen: 210 W, nicht 360 W','Total: 210 W, not 360 W'))
        );
        explanation.append(intro,example);card.append(explanation);

        card.append(linkGroup(saved));
        const draw=(row,index) => {
            const tile=n('details',null,'connection-form connection-edit');
            tile.dataset.linkRow='configured';
            tile.append(n('summary',label(row.downstreamId) + tr(' steckt in ',' is plugged into ') + label(row.upstreamId)));
            const grid=n('div',null,'layout connection-fields');tile.append(grid);
            const fields=Object.create(null);
            for (const [key,caption,placeholder] of [
                ['downstreamId',tr('1. Welche Steckdose steckt in einer anderen?','1. Which outlet is plugged into another?'),
                    tr('Diese Steckdose auswählen','Select this outlet')],
                ['upstreamId',tr('2. Wo steckt diese Steckdose drin?','2. Where is that outlet plugged in?'),
                    tr('Die Steckdose davor auswählen','Select the outlet it plugs into')],
            ]) {
                const editor=n('label',null,'editor');
                const select=n('select');select.name=key;
                option(select,'',placeholder);
                for (const choice of choices) option(select,choice.value,choice.label);
                const value=row[key] || '';
                if(value && !choices.some(c=>c.value===value))option(select,value,value);
                select.value=value;
                fields[key]=select;
                editor.append(n('span',caption),select);grid.append(editor);
                select.addEventListener('change',()=>{
                    const updated={...row,downstreamId:fields.downstreamId.value,upstreamId:fields.upstreamId.value};
                    if(!updated.downstreamId || !updated.upstreamId) {
                        select.value=value;
                        msg(tr('Zum Aufheben bitte „Verbindung entfernen“ nutzen.','Use Remove connection to clear this row.'));
                        return;
                    }
                    const problem=linkError(saved,updated,index);
                    if(problem){select.value=value;msg(problem);return;}
                    config.meterOverlaps=saved.map((r,i)=>i===index?updated:r);
                    changed();render();
                    const target='[data-link-row=configured]:nth-child('+(index+1)+') summary';
                    pane.querySelector(target)?.focus({preventScroll:true});
                });
            }
            tile.append(btn(tr('Verbindung entfernen','Remove connection'),()=>{
                config.meterOverlaps=saved.filter((_,i)=>i!==index);changed();render();
            }));
            return tile;
        };
        if(!saved.length)return;

        const preview=n('section',null,'connection-preview');
        preview.append(n('h3',tr('So stecken sie ineinander','How the outlets connect')));
        const parents=new Map(saved.map(row=>[row.downstreamId,row.upstreamId]));
        const children=new Map();
        for(const [child,parent] of parents) {
            if(!children.has(parent))children.set(parent,[]);
            children.get(parent).push(child);
        }
        const seen=new Set(), network=n('ul',null,'connection-tree');
        const queue=[...children.keys()].filter(id=>!parents.has(id)).reverse().map(id=>[id,0]);
        while(queue.length) {
            const [id,depth]=queue.pop();
            if(seen.has(id)) continue;
            seen.add(id);
            const item=n('li',null,'connection-branch');
            item.style.setProperty('--depth',String(Math.min(depth,4)));
            item.append(n('strong',label(id)),
                n('small',depth?tr('Oben bereits mitgemessen','Already measured upstream'):
                    tr('Erfasst die ganze Kette','Measures the full chain'),'connection-badge'));
            network.append(item);
            for(const child of [...(children.get(id)||[])].reverse())queue.push([child,depth+1]);
        }
        if(seen.size<new Set([...parents.keys(),...children.keys()]).size) {
            preview.append(n('p',tr('Eine gespeicherte Zuordnung bildet einen Kreis und lässt sich hier nicht darstellen. Prüfe sie unten.',
                'A saved link forms a loop and cannot be shown here. Check the links below.'),'muted'));
        }
        preview.append(network);
        const existing=n('div',null,'stack');
        existing.append(...saved.map(draw));
        card.append(preview,existing);
    }

    function rows(card,key,def) {
        const list=Array.isArray(config[key])?config[key]:[];
        const container=n('div',null,'stack');card.append(container);
        if (!list.length) container.append(n('p',tr('Noch keine Einträge.','No entries yet.'),'muted'));
        list.forEach((value,i)=>{
            const row=n('div',null,'surface');const grid=n('div',null,'layout');
            const attrs=def.items.filter(item=>!item.readOnly);
            const label=key==='meterDeviceNames' ? choices.find(x=>x.value===value.meterId)?.label : value.name;
            row.append(n('strong',label || tr('Eintrag ','Entry ') + (i+1)),grid);
            for (const item of attrs) field(grid,item.attr,item,value,item.attr==='upstreamId'?value.downstreamId:null);
            row.append(btn(tr('Eintrag entfernen','Remove entry'),()=>{
                config[key]=list.filter((_,index)=>index!==i);changed();render();
            }));
            container.append(row);
        });
        card.append(btn(tr('Eintrag hinzufügen','Add entry'),()=>{
            config[key]=[...list,Object.fromEntries(def.items.filter(it=>!it.readOnly).map(it=>[it.attr,it.default ?? '']))];
            changed();render();
        }));
    }
    function configCards(items) {
        let card,grid;
        for (const [key,def] of Object.entries(items || {})) {
            if(key==='meterOverlapsHeading'||key==='meterDeviceNamesHeading')continue;
            if(key==='meterOverlaps') {linkRows(surface(tr('Was steckt wo?','What plugs into what?')));card=null;grid=null;continue;}
            if (def.type==='header') {card=surface(t(def.text));grid=null;continue;}
            if (key.startsWith('_') || def.type==='instance' && key!=='storageInstance') continue;
            if (key==='marketPriceStateId' && config.marketPriceSource!=='state') continue;
            if (['marketMarkupPercent','energyMinGrossCt','energyMaxGrossCt'].includes(key) && config.tariffFormula!=='awattarHourly') continue;
            if (def.type==='table') { rows(surface(t(def.label)),key,def);card=null;grid=null;continue; }
            if (!card) card=surface();
            if (!grid) {grid=n('div',null,'layout');card.append(grid);}
            field(grid,key,def,config);
        }
    }

    function drawCatalog(card,mode = 'meters') {
        let heading=false;
        for (const [brand,name] of brands) {
            const filtered=(config.detectedMeterSelections || []).filter(r=>r?.brand===brand &&
                [r.name,r.room,name].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase()));
            if (!filtered.length) continue;
            heading ||= true;
            const expanded=expandedCatalog[mode];
            const group=n('details',null,'maker-group');
            const title=n('summary',null,'maker-summary');
            title.append(n('strong',name),n('span',String(filtered.length),'maker-count'));
            const grid=n('div',null,'stack');
            group.open=Boolean(search.trim()) || expanded.has(brand);
            group.addEventListener('toggle',()=>{
                if(search.trim() || !group.isConnected)return;
                if(group.open)expanded.add(brand);else expanded.delete(brand);
            });
            group.append(title,grid);card.append(group);
            for (const row of filtered) {
                const tile=n('div',null,'row');const nameBox=n('div',null,'name');
                const metadata=identityFor(row.powerId);
                const assigned=roomRows().find(item=>item.meterId===row.powerId)?.room ||
                    (metadata?.energyId && roomRows().find(item=>item.meterId===metadata.energyId)?.room);
                const automatic=metadata ? metadata.defaultRoom : row.room;
                nameBox.append(n('strong',metadata?.name || row.name || t('meterDeviceChoice')),n('small',assigned || automatic || tr('Ohne Raum','No room')));
                tile.append(nameBox);
                if(mode==='points') {
                    for(const key of ['powerId','energyId']) if(row[key])nameBox.append(n('code',row[key]));
                } else if(mode==='rooms') {
                    if(row.powerId) {
                        const room=roomSelect(assigned,automatic);
                        room.setAttribute('aria-label',t('source_room')+': '+row.name);
                        room.addEventListener('change',()=>{
                            roomChange(row.powerId,room.value);
                            nameBox.querySelector('small').textContent=room.value || automatic || tr('Ohne Raum','No room');
                        });
                        tile.append(room);
                    }
                } else {
                    const included=includedPowerIds.has(row.powerId);
                    if(included) {
                        nameBox.append(n('span',tr('Wird schon mitgerechnet','Already included'),'meter-included'));
                    }
                    if(!included || row.enabled===true) {
                        const choose=n('label',null,'setting');const checkbox=n('input');
                        checkbox.type='checkbox';checkbox.checked=row.enabled===true;
                        const label=n('span',included ? tr('Zusätzlich manuell gewählt','Also selected manually') :
                            checkbox.checked ? tr('Einbezogen','Included') : t('detectedInclude'));
                        choose.append(checkbox,label);
                        checkbox.addEventListener('change',()=>{
                            row.enabled=checkbox.checked;changed();
                            if(included)choose.remove();
                            else label.textContent=checkbox.checked ? tr('Einbezogen','Included') : t('detectedInclude');
                        });
                        tile.append(choose);
                    }
                }
                grid.append(tile);
            }
        }
        if (!heading) card.append(n('p',tr('Keine passenden Geräte.','No matching meters.'),'muted'));
    }
    async function refresh() {
        const mine=revision, snapshot=edits;
        msg(tr('Lese Messgeräte …','Reading meters …'));
        try {
            const [reply, included]=await Promise.all([
                send('prefillMeterLinks',{rows:config.meterOverlaps || [], selections:config.detectedMeterSelections || []}),
                send('listIncludedPowerIds',{}).catch(()=>null),
            ]);
            if (mine!==revision) return;
            if (snapshot!==edits) {msg(tr('Während der Suche wurden Einstellungen geändert. Bitte nochmals laden.',
                'Settings changed during discovery. Reload again if needed.'));return;}
            if (!Array.isArray(reply?.native?.detectedMeterSelections)) throw new Error('no list');
            includedPowerIds=new Set(Array.isArray(included) ? included : []);
            for (const key of ['detectedMeterSelections','meterOverlaps']) if(Array.isArray(reply.native[key]))config[key]=reply.native[key];
            changed();render();
        } catch { if(mine===revision)msg(tr('Die Instanz antwortet nicht. Läuft der Adapter?','No response. Is the adapter running?')); }
    }
    const dashboardColors = [
        ['dashboardTileColor','#f8fbff','Kachelfarbe','Tile color'],
        ['dashboardAccentColor','#0864e9','Akzentfarbe','Accent color'],
    ];
    const validColor = value => typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value);
    function dashboardAppearance() {
        const card=surface(tr('Dashboard-Design','Dashboard appearance'));
        card.append(n('p',tr('Vorgabe für diese Instanz. Im Dashboard kannst du sie für deinen Browser überschreiben.',
            'Default for this instance. The dashboard can override it for your browser.'),'muted'));
        const grid=n('div',null,'layout');card.append(grid);
        const choice=(key,label,values,fallback)=>{
            const box=n('label',null,'editor'), input=n('select');
            for (const [value,name] of values) option(input,value,name);
            input.value=values.some(([value])=>value===config[key])?config[key]:fallback;
            input.addEventListener('change',()=>{ config[key]=input.value;changed(); });
            box.append(n('span',label),input);grid.append(box);
        };
        choice('dashboardDesign',tr('Design','Design'),[['prototype',tr('Erstes Dashboard (Nov. 2026)','First dashboard (Nov 2026)')],
            ['legacy',tr('Altes Dashboard (0.6.1)','Old dashboard (0.6.1)')],
            ['classic',tr('Aktuelles Dashboard','Current dashboard')],['web20','Web 2.0']],'classic');
        choice('dashboardMode',tr('Hintergrund','Background'),[
            ['auto',tr('Automatisch','Automatic')],['light',tr('Hell','Light')],['dark',tr('Dunkel','Dark')],
        ],'auto');
        choice('dashboardNavigation',tr('Navigation in Web 2.0','Navigation in Web 2.0'),[
            ['top',tr('Oben','Above')],['side',tr('Seitenleiste','Sidebar')],
        ],'top');
        field(grid,'web20Compact',{type:'checkbox',label:tr('Web 2.0 kompakt','Compact Web 2.0'),
            help:tr('Wichtige Werte bleiben sichtbar; Details lassen sich aufklappen.','Key readings stay visible; expand the sections for details.')},config);
        for (const [key,fallback,german,english] of dashboardColors) {
            const box=n('div',null,'editor'), label=tr(german,english);
            const picker=n('input'), hex=n('input'), colorLabel=n('label',null,'editor'), hexLabel=n('label',null,'editor');
            picker.type='color';hex.type='text';hex.maxLength=7;hex.spellcheck=false;hex.autocomplete='off';
            const display=()=>{
                const color=validColor(config[key])?config[key]:fallback;
                picker.value=color.toLowerCase();hex.value=color.toUpperCase();
            };
            const change=(value)=>{config[key]=value;changed();};
            display();
            picker.addEventListener('input',()=>{change(picker.value);display();});
            hex.addEventListener('input',()=>{
                const value=hex.value.trim();
                change(value&&!value.startsWith('#')?'#'+value:value);
                if(validColor(config[key]))picker.value=config[key].toLowerCase();
            });
            colorLabel.append(n('span',label),picker);
            hexLabel.append(n('span',label+' · '+tr('Farbcode','Hex code')),hex);
            box.append(colorLabel,hexLabel,btn(tr('Standardfarbe','Default color'),()=>{change(fallback);display();}));grid.append(box);
        }
    }

    function render() {
        if(!config || !Object.keys(schema).length)return;
        pane.replaceChildren();$('sections').replaceChildren();
        const current=sections.find(x=>x[0]===page);
        $('page-title').textContent=tr(current[1],current[2]);
        $('page-description').textContent=tr(current[3],current[4]);
        for (const [key,german,english] of sections) {
            const b=btn(tr(german,english),()=>{
                page=key;search='';render();
                $('sections').querySelector('[aria-current=page]')?.focus({preventScroll:true});
            });
            b.dataset.section=key;
            if(key==='meterTechnical')b.classList.add('advanced-section');
            if(key===page)b.setAttribute('aria-current','page');
            $('sections').append(b);
        }
        if(page==='devices') {
            const card=surface(tr('Hersteller','Brands')); card.append(n('p',t('autoDetectionNote'),'muted'));
            const grid=n('div',null,'layout');card.append(grid);
            for(const key of ['autoShelly','autoTuya','autoZigbee'])field(grid,key,schema.devices.items[key],config);
            const list=surface(tr('Erkannte Messgeräte','Detected meters'));
            const tools=n('div',null,'toolbar'), input=n('input');input.type='search';input.value=search;
            input.placeholder=tr('Gerät, Raum oder Hersteller …','Device, room or brand …'); input.setAttribute('aria-label',input.placeholder);
            const holder=n('div',null,'stack');
            input.addEventListener('input',()=>{search=input.value;holder.replaceChildren();drawCatalog(holder);});
            tools.append(input,btn(t('meterFillAction'),()=>void refresh(),'primary'));list.append(tools,holder);drawCatalog(holder);
        } else if (page==='meterConnections') {
            linkRows(surface(tr('Was steckt wo?','What plugs into what?')));
        } else if (page==='namesRooms') {
            const rooms=surface(tr('Geräte einem Raum zuordnen','Assign devices to a room'));
            rooms.append(n('p',tr('Ohne eigene Auswahl gilt der Raum aus ioBroker.','Without an override, the ioBroker room is used.'),'muted'));
            identityDifferences(rooms);
            drawCatalog(rooms,'rooms');
            configCards({meterDeviceNames:schema.meterConnections.items.meterDeviceNames});
        } else if (page==='meterTechnical') {
            drawCatalog(surface(tr('Erkannte Datenpunkte','Detected data points')),'points');
            configCards({sources:schema.meterTechnical.items.sources});
            const advanced=surface(tr('Dashboard-Technik','Dashboard technology'));
            field(advanced,'compactDashboardUpdates',schema.storage.items.compactDashboardUpdates,config);
        } else if (page==='dashboardAppearance') {
            dashboardAppearance();
        } else {
            configCards(schema[page].items);
            if(page==='measurement') {
                const history=surface(tr('Messverlauf speichern','Store measurement history'));
                field(history,'storageInstance',schema.storage.items.storageInstance,config);
            }
        }
    }
    window.load = (settings,onChange) => {
        const mine=++revision;
        de=(query.get('lang') || window.systemLang || window.sysLang || navigator.language || 'en').toLowerCase().startsWith('de');
        document.documentElement.lang=de?'de':'en';
        document.title=tr('Energy Manager · Instanzeinstellungen','Energy Manager · Instance settings');
        $('sections').setAttribute('aria-label',tr('Einstellungsbereiche','Settings sections'));
        msg(tr('Lade Instanzeinstellungen …','Loading instance settings …'));
        $('brand-caption').textContent=tr('Instanzeinstellungen','Instance settings');
        $('project-responsible').textContent=tr('Verantwortlich:','Responsible:');
        $('project-issues').textContent=tr('Fehler melden','Report a bug');
        initial=structuredClone(settings || {});config=structuredClone(initial);notify=onChange;choices=[];roomChoices=[];nextLink={children:[]};
        includedPowerIds=new Set();identities=[];
        notify(false);
        void assets().then(async()=>{
            if(mine!==revision)return;
            msg('');render();
            const [links,rooms,included,meterIdentity]=await Promise.allSettled([
                send('listLinkableMeters',{}),
                rpc('getObjectView','system','enum',{startkey:'enum.rooms.',endkey:'enum.rooms.\u9999'}),
                send('listIncludedPowerIds',{}),
                send('listMeterIdentity',{}),
            ]);
            if(mine!==revision)return;
            if(included.status==='fulfilled' && Array.isArray(included.value)) includedPowerIds=new Set(included.value);
            if(meterIdentity.status==='fulfilled' && Array.isArray(meterIdentity.value)) {
                identities=meterIdentity.value.filter(meter=>typeof meter?.defaultName==='string');
            }
            if(links.status==='fulfilled' && Array.isArray(links.value)) choices=links.value;
            if(rooms.status==='fulfilled') {
                const rows=rooms.value?.rows || [];
                const names=rows.map(({value})=>value?.common?.name).map(name=>typeof name==='string'?name:
                    name?.[de?'de':'en'] || name?.en).filter(Boolean);
                roomChoices=[...new Set(names)].sort((a,b)=>a.localeCompare(b,de?'de':'en'));
            }
            render();
        }).catch(()=>msg(tr('Die Einstellungsdatei konnte nicht geladen werden.','Unable to load the settings definition.')));
    };
    window.save = callback => {
        if(!config)return;
        const patch={};
        for(const [key,value] of Object.entries(config)) {
            if(JSON.stringify(value) !== JSON.stringify(initial[key]))patch[key]=value;
        }
        if(typeof config.contractStart==='string' && config.contractStart &&
            !/^\d{4}-\d{2}-\d{2}$/.test(config.contractStart) && Object.hasOwn(patch,'contractStart')) {
            msg(tr('Vertragsbeginn als JJJJ-MM-TT eingeben.','Enter the contract date as YYYY-MM-DD.'));return;
        }
        if (config.tariffFormula==='awattarHourly' && config.energyMinGrossCt!=null && config.energyMaxGrossCt!=null &&
            config.energyMinGrossCt!=='' && config.energyMaxGrossCt!=='' && Number(config.energyMaxGrossCt)<Number(config.energyMinGrossCt) &&
            ['energyMinGrossCt','energyMaxGrossCt','tariffFormula'].some(k=>Object.hasOwn(patch,k))) {
            msg(t('contractInvalidLimit'));return;
        }
        if(dashboardColors.some(([key])=>Object.hasOwn(patch,key)&&!validColor(patch[key]))) {
            msg(tr('Farbcodes als #RRGGBB eingeben, z. B. #0864E9.','Enter hex colors as #RRGGBB, e.g. #0864E9.'));return;
        }
        const invalid=Object.entries(patch).some(([key,value])=>{
            const def=Object.values(schema).map(section=>section.items?.[key]).find(Boolean);
            return def?.type==='number' && value!==null && (!Number.isFinite(value) ||
                def.min!=null && value<def.min || def.max!=null && value>def.max);
        });
        if(invalid){msg(tr('Bitte Zahlenwerte prüfen.','Check numeric values.'));return;}
        callback(patch);
    };
})();
