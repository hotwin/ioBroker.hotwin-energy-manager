'use strict';

const $ = id => document.getElementById(id);
const de = (new URLSearchParams(location.search).get('lang') || window.systemLang || window.sysLang || navigator.language || 'en').toLowerCase().startsWith('de');
const tr = (german, english) => de ? german : english;
const adapter = 'hotwin-energy-manager';
const scope = ['autoShelly', 'autoTuya', 'autoZigbee', 'detectedMeterSelections', 'meterOverlaps'];
const brands = [['shelly','Shelly','autoShelly'],['tuya','Tuya','autoTuya'],['zigbee','Zigbee / Zigbee2MQTT','autoZigbee']];
let includedPowerIds = new Set();
let socket, instance, original, draft, choices = [], ready = false, busy = false, tab = 'devices', lastToken;
const dismiss = () => !dirty() || window.confirm(tr('Nicht gespeicherte Änderungen verwerfen?', 'Discard unsaved changes?'));
const stateId = value => 'system.adapter.' + adapter + '.' + value;
const dataOf = x => Object.fromEntries(scope.filter(key => Object.hasOwn(x,key)).map(key => [key, x[key]]));
const snapshot = x => JSON.stringify(dataOf(x));
const dirty = () => original && draft && snapshot(original) !== snapshot(draft);
const showStatus = message => { $('status').textContent = message; };
const el = (tag, value, style) => {
    const n = document.createElement(tag);
    if (value) n.textContent = value;
    if (style) n.className = style;
    return n;
};
const rowLabel = (label, note) => {
    const o = el('div'); o.append(el('strong',label),el('small',note)); return o;
};

function rpc(event, ...args) {
    return new Promise((resolve,reject) => {
        if (!ready) return reject(new Error('offline'));
        const timer = setTimeout(() => reject(new Error('timeout')), 9000);
        const done = (...result) => {
            clearTimeout(timer);
            if (event === 'sendTo' && result.length === 1 && typeof result[0] !== 'string') return resolve(result[0]);
            if (result[0]) reject(new Error('denied'));
            else resolve(result[1]);
        };
        socket.emit(event, ...args, done);
    });
}

async function current() {
    const o = await rpc('getObject',stateId(instance));
    if (o?._id !== stateId(instance) || o.type !== 'instance' || !o.native) throw new Error('not instance');
    return o;
}
function buttons() {
    $('body').inert = busy;
    $('save').disabled = !ready || busy || !dirty();
    $('refresh').disabled = !ready || busy || !instance;
    $('instance').disabled = busy || !ready;
}
function changed() {
    buttons();
    showStatus(tr('Ungespeicherte Änderungen.','Unsaved changes.'));
}
function inputToggle(label, value, change) {
    const checkbox = el('input'); checkbox.type = 'checkbox'; checkbox.checked = Boolean(value);
    checkbox.setAttribute('aria-label',label);
    checkbox.addEventListener('change',() => { change(checkbox.checked); changed(); });
    return checkbox;
}
const matches = (...v) => v.filter(Boolean).join(' ').toLowerCase().includes($('filter').value.trim().toLowerCase());
function render() {
    buttons();
    const box = $('body'); box.replaceChildren();
    for (const b of $('tabs').querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.dataset.tab === tab));
    if (!draft) return;
    if (tab === 'devices') {
        const grid=el('div',null,'switches');
        for (const [,name,key] of brands) {
            const on = key === 'autoShelly' ? draft[key] !== false : draft[key] === true;
            const tile=el('label',null,'tile');
            tile.append(rowLabel(name,tr('Anzeigen und mitzählen','Show and count')),
                inputToggle(name,on,value => { draft[key] = value; }));
            grid.append(tile);
        }
        box.append(grid);
    }
    const devices = Array.isArray(draft.detectedMeterSelections) ? draft.detectedMeterSelections : [];
    if (tab === 'links') {
        const rows = Array.isArray(draft.meterOverlaps) ? draft.meterOverlaps : [];
        const all = new Map(choices.map(choice => [choice.value,{ value:choice.value,label:choice.label }]));
        for (const row of rows) if (row?.downstreamId && !all.has(row.downstreamId)) {
            all.set(row.downstreamId,{value:row.downstreamId,label:row.detectedName || row.downstreamId});
        }
        const grid=el('div',null,'cards');
        box.append(el('h2',tr('Hängt an …','Plugged into …')),grid);
        if (!all.size) grid.append(el('p',tr('Lade zuerst die gemessenen Geräte.','Load your measured devices first.')));
        for (const [id,choice] of all) {
            if (!matches(choice.label)) continue;
            const row = rows.find(candidate => candidate?.downstreamId === id);
            const tile=el('label',null,'tile');
            const select=el('select');select.setAttribute('aria-label',tr('Hängt an: ','Plugged into: ') + choice.label);
            const opt = (value,label) => {const option=el('option',label);option.value=value;select.append(option);};
            opt('',tr('Eigenständig','Standalone'));
            for (const other of all.values()) if (other.value !== id) opt(other.value,other.label);
            if (row?.upstreamId && !all.has(row.upstreamId)) opt(row.upstreamId,row.upstreamId);
            select.value=row?.upstreamId || '';
            select.addEventListener('change',() => {
                const links = draft.meterOverlaps || [];
                const pending = links.find(candidate => candidate?.downstreamId === id);
                const existing = links.filter(candidate => candidate?.downstreamId !== id);
                const parents = new Map(existing.map(r => [r.downstreamId,r.upstreamId]));
                let walk = select.value; const seen = new Set([id]);
                while (walk && !seen.has(walk)) { seen.add(walk); walk = parents.get(walk); }
                if (walk) {
                    showStatus(tr('Diese Verbindung würde einen Kreis erzeugen.','This would create a circular link.'));
                    select.value = pending?.upstreamId || '';
                    return;
                }
                draft.meterOverlaps = [...existing,{...pending,downstreamId:id,upstreamId:select.value}]; changed();
            });
            tile.append(rowLabel(choice.label,tr('Direkt nachgeschaltet','Direct downstream meter')),select);grid.append(tile);
        }
        return;
    }
    for (const [id,name] of brands) {
        const matchesBrand=devices.filter(row => row?.brand === id && matches(row.name,row.room,name));
        if (!matchesBrand.length) continue;
        const grid=el('div',null,'cards');box.append(el('h2',name),grid);
        for (const row of matchesBrand) {
            const tile=el('article',null,'tile');
            const label=rowLabel(row.name || tr('Messgerät','Meter'),row.room || tr('Ohne Raum','No room'));
            tile.append(label);
            if (tab === 'details') {
                if (row.powerId) label.append(el('code',row.powerId));
                if (row.energyId) label.append(el('code',row.energyId));
            } else {
                const included = includedPowerIds.has(row.powerId);
                if (included) label.append(el('span',tr('Wird schon mitgerechnet','Already included'),'meter-included'));
                if (!included || row.enabled === true) {
                    const choice=el('label',null,'meter-choice');
                    const labelText=checked=>included ? tr('Zusätzlich manuell gewählt','Also selected manually') :
                        checked ? tr('Einbezogen','Included') : tr('Einbeziehen','Include');
                    const caption=el('span',labelText(row.enabled));
                    choice.append(inputToggle(tr('Einbeziehen: ','Include: ') + row.name,row.enabled,value => {
                        row.enabled = value;
                        if(included) choice.remove();
                        else caption.textContent=labelText(value);
                    }),caption);
                    tile.append(choice);
                }
            }
            grid.append(tile);
        }
    }
    if (!devices.length) box.append(el('p',tr('Noch keine Geräteliste. Klicke auf „Geräte neu laden“.','No meter list yet. Click “Reload meters”.')));
}
async function load(refresh) {
    if (busy) return;
    busy=true; buttons();
    try {
        if (!refresh) {
            original = dataOf((await current()).native);
            draft = structuredClone(original);
        }
        try {
            const l = await rpc('sendTo',adapter+'.'+instance,'listLinkableMeters',{});
            if (Array.isArray(l)) choices = l;
        } catch { choices = []; }
        const included = await rpc('sendTo',adapter+'.'+instance,'listIncludedPowerIds',{}).catch(()=>null);
        includedPowerIds=new Set(Array.isArray(included) ? included : []);
        if (refresh) {
            const update=await rpc('sendTo',adapter+'.'+instance,'prefillMeterLinks',{
                rows:draft.meterOverlaps || [], selections:draft.detectedMeterSelections || [],
            });
            if (!Array.isArray(update?.native?.detectedMeterSelections)) throw new Error('no list');
            for (const k of ['detectedMeterSelections','meterOverlaps']) if (Array.isArray(update.native[k])) draft[k]=update.native[k];
        }
        showStatus(dirty() ? tr('Ungespeicherte Änderungen.','Unsaved changes.') :
            tr('Verbindung zur Instanz steht.','Connected to the instance.'));
    } catch { showStatus(tr('Keine Antwort von der Instanz. Prüfe, ob sie läuft.','No response. Check whether the instance is running.')); }
    finally { busy = false; render(); }
}
async function save() {
    if (busy || !dirty()) return;
    busy = true; buttons();
    try {
        const o=await current();
        if (snapshot(o.native) !== snapshot(original)) {
            showStatus(tr('Die Einstellungen wurden woanders geändert. Bitte Seite neu laden.','The settings changed elsewhere. Reload this page.'));
            return;
        }
        const patch=Object.fromEntries(scope.filter(k => JSON.stringify(draft[k]) !== JSON.stringify(original[k])).map(k => [k,draft[k]]));
        await rpc('extendObject',stateId(instance),{native:patch});
        const verified=dataOf((await current()).native);
        if (snapshot(verified) !== snapshot(draft)) throw new Error('not saved');
        original=structuredClone(verified);
        showStatus(tr('Gespeichert. ioBroker aktualisiert die Instanz.','Saved. ioBroker is updating the instance.'));
    } catch { showStatus(tr('Speichern nicht bestätigt. Bitte prüfen und erneut laden.','Save not confirmed. Check permissions and reload.')); }
    finally {busy=false;render();}
}
async function setup() {
    ready = true;
    try {
        const view=await rpc('getObjectView','system','instance',{
            startkey:stateId(''),endkey:stateId('')+'\u9999',
        });
        const ids=(view?.rows || []).map(x => x.id?.slice(stateId('').length)).filter(id => /^\d+$/.test(id));
        if (!ids.length) throw new Error('no instance');
        const requested=new URLSearchParams(location.search).get('instance');
        const chosen=instance || (ids.includes(requested) ? requested : ids.length === 1 ? ids[0] : '');
        $('instance').replaceChildren(el('option',tr('Bitte wählen','Choose an instance')));
        $('instance').firstElementChild.value='';
        for (const id of ids) {const option=el('option',adapter+'.'+id);option.value=id;$('instance').append(option);}
        $('instanceLabel').hidden=ids.length===1;
        $('instance').value=chosen;
        if (!instance) {instance=chosen;if (instance) await load(false);}
        if (!instance) showStatus(tr('Wähle die Instanz.','Choose the instance.'));
        buttons();
    } catch { showStatus(tr('Keine ioBroker-Instanz erreichbar.','No ioBroker instance available.'));ready=false;buttons(); }
}
function authToken() {
    if (!ready) return;
    try {
        const s=window.sessionStorage.getItem('iob_tokens') || window.localStorage.getItem('iob_tokens');
        const [, , token, expiry] = (s || '').split(';');
        if (token && token !== lastToken && Date.parse(expiry) > Date.now()) {
            socket.emit('updateTokenExpiration',token,(error,ok) => { if (!error && ok) lastToken=token; });
        }
    } catch { /* cookie-based sessions do not need a token */ }
}
for (const b of $('tabs').querySelectorAll('button')) b.addEventListener('click',() => {tab=b.dataset.tab;render();});
$('filter').addEventListener('input',render);
$('instance').addEventListener('change',() => {
    const value=$('instance').value;
    if (!value || !dismiss()) { $('instance').value=instance;return; }
    instance=value;original=null;draft=null;choices=[];void load(false);
});
$('refresh').addEventListener('click',() => void load(true));
$('save').addEventListener('click',() => void save());
window.addEventListener('beforeunload',event => { if (dirty()) {event.preventDefault();event.returnValue='';} });
if (!de) {
    document.documentElement.lang='en';
    document.title='Energy Manager · Meter settings';
    $('tabs').setAttribute('aria-label','Views');
    for (const [id,label] of Object.entries({pageTitle:'Meter settings',subtitle:'Find, organize and link your meters.',
        instanceText:'Instance',tabDevices:'Meters',tabLinks:'Outlet links',tabDetails:'Data points',refresh:'Reload meters',
        save:'Save changes'})) $(id).textContent=label;
    $('filter').placeholder='Name, room or brand …';$('filter').setAttribute('aria-label','Filter meters');
}
try {
    const base=new URL('../../',location.href);
    const client=window.io || window.iob;
    const url=base.origin + (typeof window.socketPath === 'string' && /^\/[\w./-]*$/.test(window.socketPath) ? window.socketPath : '');
    const options={path:base.pathname+'socket.io',query:'ws=true',name:'hotwin-energy-manager-settings'};
    socket=client.connect ? client.connect(url,options) : client(url,options);
    const authenticate=()=>socket.emit('authenticate',ok=>{if(ok === true)void setup();else showStatus(tr('Bitte in ioBroker Admin anmelden.','Sign in to ioBroker Admin.'));});
    socket.on('connect',authenticate);
    socket.on('connect_error',()=>{ready=false;buttons();showStatus(tr('Keine Verbindung zu ioBroker Admin.','No connection to ioBroker Admin.'));});
    socket.on('disconnect',()=>{ready=false;lastToken=null;buttons();showStatus(tr('Verbindung unterbrochen.','Connection lost.'));});
    socket.on('reauthenticate',()=>{lastToken=null;authToken();});
    window.addEventListener('storage',authToken);
    window.setInterval(authToken,30000);
    if(socket.connected)authenticate();
} catch {showStatus(tr('Nur über ioBroker Admin verfügbar.','Available from ioBroker Admin only.'));}
