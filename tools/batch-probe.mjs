/**
 * 批 4 扩源探针：逐源跑 home → detail → play，输出「能不能出 list / 能不能拿到可播地址」。
 *
 * 为什么不用 contract-check：那份工具的源清单是写死的 22 源，扩源后它不会覆盖新源，
 * 跑出来「22/22」会被误读成"全绿"。扩源必须逐源实测，用真实读数决定留/删。
 *
 * 用法：node tools/batch-probe.mjs --dir dist/v4 --keys auete,banlan,...
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PROJ = path.resolve(HERE, '..');
const argv = process.argv.slice(2);
const argOf = (n, d) => {
    const i = argv.indexOf(n);
    return i >= 0 && argv[i + 1] ? argv[i + 1] : d;
};
const DIR = path.resolve(PROJ, argOf('--dir', 'dist/v4'));
const KEYS = String(argOf('--keys', '')).split(',').map((s) => s.trim()).filter(Boolean);

const req = createRequire(import.meta.url);
const mod = req(path.join(DIR, 'index.js'));
const start = mod.start || (mod.default && mod.default.start) || mod.default;
const server = await start({});
const port = (server.address() && server.address().port) || 0;
const B = `http://127.0.0.1:${port}`;
const get = async (p) => {
    try {
        const r = await fetch(B + p);
        return await r.json();
    } catch (e) {
        return { code: 'E_FETCH', msg: String(e && e.message) };
    }
};

const rows = [];
for (const KEY of KEYS) {
    const t0 = Date.now();
    const home = await get(`/spider/${KEY}/3/home`);
    const list = home.list || [];
    const first = list[0] || {};
    let detailN = 0;
    let flag = '';
    let epId = '';
    let playLen = 0;
    let playCode = '';
    let playMsg = '';
    if (first.vod_id) {
        const d = await get(`/spider/${KEY}/3/detail?id=${encodeURIComponent(first.vod_id)}`);
        const dFirst = (d.list || [])[0] || {};
        detailN = (d.list || []).length;
        const froms = String(dFirst.vod_play_from || '').split('$$$');
        const groups = String(dFirst.vod_play_url || '').split('$$$');
        if (froms[0]) flag = froms[0];
        const firstEp = String(groups[0] || '').split('#')[0];
        epId = firstEp.includes('$') ? firstEp.split('$').slice(1).join('$') : firstEp;
        if (epId) {
            const p1 = await get(`/spider/${KEY}/3/play?flag=${encodeURIComponent(flag)}&id=${encodeURIComponent(epId)}`);
            const one = (p1 && Array.isArray(p1.list) ? p1.list[0] : p1) || {};
            playLen = String(one.url || '').length;
            playCode = p1.code || '(none)';
            playMsg = String(one.msg || '').slice(0, 60);
        }
    }
    const ms = Date.now() - t0;
    rows.push({ KEY, home: list.length, detail: detailN, playLen, code: playCode, msg: playMsg, ms, err: home.code || '' });
    console.log(
        `[probe] ${KEY.padEnd(15)} home=${String(list.length).padStart(3)} detail=${detailN} playLen=${String(playLen).padStart(4)} code=${playCode} ${ms}ms ${playMsg ? '| ' + playMsg : ''}`
    );
}
console.log('\n[probe] 汇总：');
const live = rows.filter((r) => r.home > 0 && r.detail > 0 && r.playLen > 0);
const dead = rows.filter((r) => !(r.home > 0 && r.detail > 0 && r.playLen > 0));
console.log(`  可用 ${live.length}/${rows.length}：${live.map((r) => r.KEY).join(',') || '-'}`);
console.log(`  待删/待修 ${dead.length}：${dead.map((r) => `${r.KEY}(home=${r.home},detail=${r.detail},play=${r.playLen})`).join(' ') || '-'}`);
server.close && server.close();
process.exit(0);
