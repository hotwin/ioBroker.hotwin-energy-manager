'use strict';

const https = require('node:https');
const REGISTRY = 'https://registry.npmjs.org/-/package/iobroker.hotwin-energy-manager/dist-tags';
const stable = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/;
const installedPattern = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

function newerStable(installed, latest) {
    const current = installedPattern.exec(typeof installed === 'string' ? installed : '');
    const next = stable.exec(typeof latest === 'string' ? latest : '');
    if (!current || !next) return false;
    for (let i = 1; i <= 3; i++) {
        const a = BigInt(current[i]), b = BigInt(next[i]);
        if (a !== b) return b > a;
    }
    return Boolean(current[4]);
}

function readLatest(signal) {
    return new Promise((resolve, reject) => {
        const request = https.get(REGISTRY, { signal, headers: { Accept: 'application/json' } }, response => {
            if (response.statusCode !== 200) {
                response.resume();
                reject(Error('Registry HTTP ' + response.statusCode));
                return;
            }
            response.setEncoding('utf8');
            let body = '';
            response.on('data', chunk => {
                body += chunk;
                if (body.length > 65536) request.destroy(Error('Registry response too large'));
            });
            response.on('error', reject);
            response.on('end', () => {
                try {
                    const latest = JSON.parse(body)?.latest;
                    if (typeof latest !== 'string' || !stable.test(latest)) throw Error('Invalid latest version');
                    resolve(latest);
                } catch (error) { reject(error); }
            });
        });
        request.on('error', reject);
    });
}

async function checkUpdate(installed, signal, read = readLatest) {
    try {
        const latest = await read(signal);
        return newerStable(installed, latest) ? { available: true, latest } : null;
    } catch {
        return null;
    }
}
module.exports = { newerStable, checkUpdate };
