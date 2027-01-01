/**
 * 取单源真实播放地址，用于排查"源侧给的地址到底能不能被播"。
 *
 * 探针只报 E_UPSTREAM / 200✓head，看不到实际 URL；验链判死时，
 * 需要把 URL 拿出来手工打一遍（带不带 Referer / UA），才能区分
 * "地址死了" 与 "地址需要特定请求头"。
 *
 * 用法：node tools/dump-play.mjs --dir dist/v4-exp --key bilibili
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
const KEY = argOf('--key', '');
if (!KEY) {
    console.error('[dump] 需要 --key');
    process.exit(2);
}

const req = createRequire(import.meta.url);
const mod = req(path.join(DIR, 'index.js'));
const start = mod.start || (mod.default && mod.default.start) || mod.default;
const server = await start({});
const port = (server.address() && server.address().port) || 0;
const B = `http://127.0.0.1:${port}`;
const get = async (p) => {
    const r = await fetch(B + p);
    return await r.json();
};

const home = await get(`/spider/${KEY}/3/home`);
const first = (home.list || [])[0] || {};
console.log('[dump] home list=%d first=%j', (home.list || []).length, {
    vod_id: first.vod_id,
    vod_name: first.vod_name,
});

let flag = '默认';
let epId = String(first.vod_id);
const d = await get(`/spider/${KEY}/3/detail?id=${encodeURIComponent(first.vod_id)}`);
const dFirst = (d.list || [])[0] || {};
// play 的两个入参与 detail 的字段对应关系（TVBox 口径）：
//   flag = vod_play_from 的第一条线路名（不是 vod_id！）
//   id   = vod_play_url 第一条线路里第一集的地址（不是 vod_id！）
// 旧版把 vod_id 当 flag 又当 id，源侧只会回"空地址"，排查时极易误判成"源挂了"。
const froms = String(dFirst.vod_play_from || '').split('$$$');
const urlGroups = String(dFirst.vod_play_url || '').split('$$$');
if (froms[0]) flag = froms[0];
const firstEp = String(urlGroups[0] || '').split('#')[0];
if (firstEp.includes('$')) epId = firstEp.split('$').slice(1).join('$');
const playUrl = epId;
console.log('[dump] detail list=%d flag=%s ep=%s', (d.list || []).length, flag, String(playUrl).slice(0, 120));

const p1 = await get(`/spider/${KEY}/3/play?flag=${encodeURIComponent(flag)}&id=${encodeURIComponent(epId)}`);
// /play 回的是**平铺对象**（{parse,url,msg}），不是 {list:[...]}；旧版按 list[0] 取，
// 于是 urlLen 永远是 0，看起来像"源给了空地址"——排查时这条坑会直接把人带偏。
const list = (p1 && Array.isArray(p1.list) ? p1.list[0] : p1) || {};
console.log('[dump] play code=%s parse=%s urlLen=%d', p1.code || '(none)', list.parse, String(list.url || '').length);
console.log('[dump] url=%s', String(list.url || '').slice(0, 400));
if (list.msg) console.log('[dump] msg=%s', String(list.msg).slice(0, 300));
if (list.detail) console.log('[dump] detail=%s', String(list.detail).slice(0, 300));
// 整段原始载荷只在显式 --raw 时打：默认打出来是一坨几百字符的 url + header，日志没法看。
if (argv.includes('--raw')) console.log('[dump] raw=%j', p1);
server.close && server.close();
process.exit(0);
