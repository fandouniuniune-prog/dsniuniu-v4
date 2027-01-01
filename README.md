# Ds牛牛 V4 · 猫源体系

> 一句话：**一个 `dsniuniu.js.md5` 链接，填进软件就能用；换 WiFi、换热点、异地都照样播。**

- 项目路径：`E:\DsPRO\dsniuniu-v4`
- 品牌：`Ds牛牛`
- 版本：`4.0.0`
- 当前阶段：**三层骨架定稿（待签核），代码未开始**（内核骨架 3,912 B 已真机跑通全链）
- 工程法：**以根目录 `PRINCIPLES.md` / `GOALS.md` / `FRAMEWORK-V4.md` 为准**，`docs/13` 只作历史；冲突裁决见 `docs/21-骨架四件套审核.md`

## 这个项目要解决什么

V1/V2/V3 已经把「源能跑」这件事做成过，但有三个东西一直没解决：

1. **分发太重**：每站一个 `pc.js`，几十个链接要维护
2. **换机器就挂**：源靠本机 `node_modules` 路径重写，异地必然加载失败
3. **换网就死**：部分源把出口 IP 当鉴权，换个网络播放地址就失效

V4 就是把这三点从架构上根除，而不是再打一次补丁。

## 目录

```
dsniuniu-v4/
├── docs/
│   ├── 01-功能清单.md      ← 能实现的功能（按使用者视角，33 项）
│   ├── 02-框架设计.md      ← 分层、模块、数据流（8 层）
│   ├── 03-源规范.md        ← 写一个源必须遵守的契约
│   ├── 04-踩雷清单.md      ← 7 类 50 条实证雷
│   ├── 05-功能落位矩阵.md  ← 33 项功能钉到具体模块 + 验收钩子
│   ├── 06-V1V2V3-全量台账.md ← V1/V2/V3 全部雷与功能（207 条雷 + 123 项功能）
│   ├── 07-巡检实证-2026-12-31.md ← 真机与真密钥实测取证
│   ├── 08-密钥配位表.md    ← 9 组密钥的变量/来源/验证程度（不含明文）
│   ├── 09-能力缺口对照-他人有我们缺.md ← 41 条能力缺口（G01–G41）
│   ├── 10-已有能力承接落差-123对33.md ← 123 项已验证能力 vs 33 个槽位（98 项无槽位）
│   ├── 11-123项三档分派.md ← 123 项定档：A 承接 79 / B 降级 33 / C 不做 11
│   ├── 12-207条雷承接表.md ← 207 条雷逐条指承接模块：✅5 / ⚠️114 / ❌88
│   ├── 13-零服务器架构-重建版.md ← 硬约束「不部署服务器 + 异地可用」，9 层重建
│   ├── 14-宿主取证-四壳双族双运行时.md ← 视界/Dsplayer/koreplay/kore：2 壳族 × 2 运行时 = 4 种契约形态
│   ├── 15-猫源vs-py源-切换评估.md ← 是否改用 py 源：不建议整体切换，主干不变、py 作族 C 补充
│   ├── 16-node源运行机制与开发搭建.md ← node 源=本地 HTTP 服务（Worker+127.0.0.1）；整包实测 1.9 MB
│   ├── 17-koreplay真机取证.md ← 真机实测：node 插件 36MB/libnode v24；我们线上整包 303KB/9源；py 插件存在
│   ├── 18-Koreplay官方文档-硬约束.md ← 官方 README 提炼：四件套必须同目录、入口支持 ?v=、插件只认签发、改名禁令
│   └── 19-Koreplay界面层-Node源如何体现.md ← 真机界面全链路：一条 .js.md5 链接=一条接口；专属「Node.js 缓存」(7档TTL)；1接口→N张站源卡
│   └── 20-真机闭环-契约实测与根因.md ← 实证：?v= 只作用于 md5；缓存目录=md5(整条URL)；包必须 exports.start() + CJS；最小内核包已跑通全链
│   └── 21-骨架四件套审核.md ← 对四份骨架的逐条复核：2 处硬错、3 处脏数字、1 个未验证前提
│   └── 22-端侧持久化实测.md ← 真机实测：__dirname 与 tmp 均可写、跨强杀保留；包自检 md5 可行
│   └── 23-批1施工记录.md ← 批 1 完工：257,357 B 实包 / md5 ec325f53 / 真机三源出片 + 播放出画 / G1 读数
│   ├── 24-批2入场-断网降级演练.md ← 真机断网三源 stale 顶上（22–278 ms）、detail 不缓存、断网冷启动 3.3 s、抓到"空结果覆盖好快照"真 bug；附 play 入参跨壳归一（flag→id）
│   ├── 25-单源隔离真机演练.md ← 演练包（4 源，1 个必挂）真机读数：坏源 8–15 ms 快速失败并点名、3 真源同批满分、第 4 次 E_BREAKER、/check 仍 run:true
│   ├── 26-第二壳视界G1实测与批2规划.md ← 视界 1.0.53 零改动全链通（79 部内容 + 真出画）；三家壳同代码基；root 取证能力；后续五批排期
│   ├── 27-熔断长观测与L5出口首条.md ← 定时任务最短 1h（改常驻 600s + 小时看护）；分片 2322 条全相对但真机已出画；CDN 不吃 Referer；海报是 octet-stream 不是 403；auth_key 与请求同秒 → play 禁落盘
│   ├── 28-L5出口第二条与play验链上机.md ← 三源两media一master全相对；jbd 清单不认 Range；play 地址绑 IP（whip）；fengye 清单间歇 404 → 新增 egress 验链；home 超时 20s→8s
│   ├── 29-L5第三条起播耗时分解.md ← logcat 毫秒时间戳切 6 段：我们 0.88s/33%，壳 1.78s/67%；curl 的 1.1s 是假数；screencap 单次 3s 不能卡时间；三源清单无 EXT-X-KEY
│   ├── 30-批3扩源第一批七源.md ← 3→7 源；真 bug：HEAD 403 假死，改 GET 复核
│   ├── 31-批3第二批十二源.md ← 7→12 源；单例导出形态修好（一源炸=整包死）；12/12 三关全过
│   ├── 32-批3第三批二十一源.md ← 12→21 源；真 bug：验链没带源声明的 header，B 站族误杀
│   ├── 33-看护落地与L4出口净化.md ← 看护落成本地 .ps1 + Windows 计划任务（不再依赖平台落地机器）；L4 出口字段净化 + 源侧 str() 修根因（年份 [object Object] → 2026）；残缺快照跌幅闸 0.7；视界 21 源验证
│   └── 34-L6判定与接口清理复核.md ← L6 判定「不实现」（hnzy/yqs 是 AES-128 但密钥公开可直取，真机出画复证）；禁改清单进 FRAMEWORK §五·补；清测试接口实况复核（9 条早已不在）；工具口径三处修正（flag 不截断、失败带 id 重试、采样深度 3）
│   ├── 35-PC端契约回归.md ← 新增 tools/contract-check.mjs：25 项断言无需手机（md5/?v=/no-store、/check /config /health 形状、21 源三关、play 不落盘、出口字段、并发）；真机范围收窄到只剩「真出画」
│   ├── 36–39.md ← 批 4 红果 / hmtv 评估 / L6.5 relay 落地 / fiihxrt-cat 评估（评估②照出我们自己的 detail 入参真 bug）
│   ├── 40-壳侧config通道落地与分季线路判定.md ← config 五开关 + relay.auto 落地；「分季线路」用实测判定不做；sites.group 零破坏实现分区命名
│   └── 41-正式包PC验收与断言自查.md ← 在正式包（不是演练包）上补跑两道回归：契约 25/0、config 40/0；修的全是断言（台账≠运行时显示名、label 哨兵值、上游抖动不该算 FAIL）
├── PRINCIPLES.md           ← 宪法层 P1–P9（v2，已签核 2027-01-01）
├── GOALS.md                ← 目标层 G1–G5 + 6 子系统（v2，已签核）
├── FRAMEWORK-V4.md         ← 结构层 L0–L9 + 3 容器（v2）
├── ZERO-SERVER-AUDIT.md    ← 零服务器合规矩阵 + 异地四关（v2）
├── gates/                  ← 门禁容器（空，仅 README；A 档 31 项落点）
├── host/                   ← 宿主适配与控制面承接（空，仅 README；9 项）
├── store/                  ← L9 口径说明容器（空，仅 README；实现落在 src/store/）
├── src/                    ← 11 个模块目录，与 FRAMEWORK-V4 §三 一致（批 1 已落地 6 个）
│   ├── boot/        ✅L1   本机画像：__dirname / tmp / 可写性 / catServerFactory 在不在
│   ├── dispatch/    ⬜L0   命名/装配/台账/伪装（批 3 才需要）
│   ├── loader/      ✅L2   budget（单关超时）+ lastgood（双写回退）+ isolate（熔断/单源隔离）
│   ├── contract/    ✅L3   router（/check /config /spider）+ codes
│   ├── sources/     ✅L4   adapter（假 fastify 垫片）+ registry.generated.js（构建期生成）
│   ├── proxy/       ⬜L5   出口：entry/hls/fallback/retry/tls/policy/img/egress（批 2）
│   ├── crypto/      ⬜L6   加密：primitives/signer/derive/cenc（批 2）
│   ├── common/      ⬜L7   公共：homeCache/aggregate/health/session/diagnose（批 4）
│   ├── control/     ⬜L8   控制：静态 config + kill switch（批 5）
│   ├── store/       ✅L9   dual（两档双写 / 原子替换 / 主档坏退备份）
│   └── secrets/     ⬜P3   密钥单一入口（批 1 走构建期 sealed 注入，源码侧不落明文）
├── build/build-v4.mjs      出包：源表 → 密封注入 → esbuild CJS → index.js + md5 → 反查
├── dist/v4/                发布暂存：**就叫** index.js + index.js.md5（+ build.json 台账）
├── tools/                  运维辅助（serve-static.mjs 局域网静态源，no-store）
├── tests/                  验收脚本（lastgood.test.mjs 6 项）
└── scripts/                运维辅助
```

### 产物从哪来、为什么要改名（P3 唯一口径）

| 位置 | 角色 |
|---|---|
| `E:\DsPRO\infra\catpaw\nodejs\dist\v4\` | 旧 V3 形态构建输出：`dsniuniu.js` 442,336 B（带 fastify，已不再用于 V4） |
| 本工程 `dist/v4/` | V4 发布暂存：只放 `index.js` + `index.js.md5` |

壳只认 `index.js` 与 `index.js.md5`（`run-bundle.cjs:155–158`）。**不改名直接填进软件，连 md5 都拉不到**；改名后必须对文件重算 md5 再写 `.md5`。V4 的 `build/build-v4.mjs` 直接产出这两个名字，改名这一步不再是"SOP 上写着、脚本里没做"。

## 已经验证过的

设计阶段用 3 个源（文采/金牌/枫叶）做过打包验证，确认「单文件自包含」这条路是通的：

| 项 | 结果 |
|---|---|
| **批 1 实包（不引 fastify）** | `dist/v4/index.js` **257,357 B**，md5 `ec325f53ef1bc1defa547a6c0ecfb5ad` |
| 真机实测 | koreplay 2.0.0 / Node v24.22.1 / arm64：三源首页出图、详情可开、**播放真出画**（`docs/23`） |
| 旧对照（带 fastify 的 V3 形态） | 442,336 B / `24e3e1c3914f9fa394480edcdf3638a5` —— 省掉 fastify + json-db 后体积 −42% |
| md5 与 `.md5` | 逐字节一致；文件改了 md5 必变（真机已验证 md5 一变立即重下） |
| 顶层 `import` | 0（ESM 版 441,538 B / `494e50…` 已作废：壳按 CJS 加载，会报 `Cannot use import statement outside a module`） |
| 密钥 | sealed-v2，10 项入包，产物明文泄漏检出 0 |

说明：**体积主要来自 axios/cheerio 内联**。这个数直接决定后面「全量 50 源能不能压进 1.5 MB」的设计取舍。

## 下一步

**前置四件已全部结清**：① 签核（**已签，2027-01-01**）；② 互斥与过期"待测"清理（已做）；③ 三个空容器（已建）；④ 端侧持久化探针（已跑，`docs/22`）。

**批 1 已完工**（`docs/23`）：内核闭环 + 三真源 + last-good 双写 + 真机 G1 读数。`src/` 不再是空目录。

**批 3 已扩到 22 源**（`docs/32` + `docs/36`）：21 源三关全绿 → 加红果短剧 `hg`。`home`/`category` 超时 8 s → 12 s（8 s 被上游限流抖动打穿四次）。

**L6.5 本地反代已落地**（`docs/38`）：`GET /mp.m3u8?u=<真实地址>&r=<referer>`，修「m3u8 清单能开、播两秒黑屏」——分片与 `#EXT-X-KEY` 的 key 是播放器自己发的请求，Referer 一丢就 403。只把清单里的 URI 指向自己，`METHOD`/`IV`/密钥字节/`#EXTINF` 一行不动。

当前包以 `dist/v4/index.js.md5` 为准（**每次打包都会变，本行只是快照**）：本次 **607,739 B**，md5 **`63209d9e05c0ba9ec96f0e119c6b8bf6`**；**在正式包上**跑过两道回归 —— 契约回归 **PASS 25 / FAIL 0**，home 22/22、detail 22/22、play 22/22（`docs/35`）；config 验收 **FAIL 0**（`docs/41`；**PASS 总数随 relay 命中源数浮动，40/38 都是绿的**，口径见 `docs/45` 附）；**两道回归现在都固定打一行 `coverage`，读数看「FAIL 0 + 覆盖满编」，不看 PASS 数字**（`docs/46`），`tools/config-check.mjs`，断言 7 段、全量日志落在 `dist/v4/config-check.log`）；单测 **139 项全绿**（10 个文件，含新增 `tests/prefs.test.mjs` 39 项）。本版做两件事：① 把壳侧 `index.config.js` 这条通道真正用起来 —— `sites.off` / `order` / `group` / `label` + `relay.auto`，**改 config 不动包体 md5**（`docs/40`，模板见随包的 `index.config.example.js`）；② 修掉「config 关掉的源仍回旧缓存」的真 bug（关了还在喂昨天数据）。上一版的 detail 入参归一（`docs/39` §六）仍在本版内。

**异地接口链接（固定写法，不再带 `?v=`｜包体积与 md5 见同目录 `index.js.md5`，不自校验就报这个）**：`https://gh-proxy.com/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5`；整包同法 `…/main/index.js`。**两壳（Koreplay `com.koreplay.mobile` / 视界 `com.freeplay.mobile`）都填这条裸链接，以后换包只做两步：推仓 → 重启壳，不必再改链接。** 依据与限制（2027-01-01 实测，`docs/47` 修正了早前「TTL≈0」的结论）：`?v=` **不必带** —— 反代的缓存键忽略 query，带随机 `?v=` 与裸链接拿到同一个值（实测加 `?probe=7777` 仍回旧内容），它挡不了缓存，只剩每次换包的手工负担。但要交代一个**陈旧窗口**：反代对「已经预热过的条目」有 TTL，实测经 `gh-proxy.com` 的 `index.js.md5` 在推送后 **约 325 秒**才变新，同时刻 `ghproxy.net` 也仍是旧值（≥57 秒）；只有冷条目（首次被请求）才直通。所以换包后壳若立刻去拉，可能读到旧 md5 而判「无需更新」——**等 3–6 分钟再重启壳**即自愈；急用就走 `raw.githubusercontent.com` 直连（实测即时）或局域网 `http://192.168.0.124:8092`（本机静态源，无缓存）。可选文件 `index.config.example.js` 也在同一目录，改名成 `index.config.js` 后与 `index.js` 同放，就能在不重出包的前提下关源 / 排序 / 分组 / 开反代。

接下来按批次走：**批 5 L8 控制面存储**。（L7 诊断并入看护已做，见 `docs/33`；扩源剩 34 站建议冻结；L6 加密层已判「不实现」，见 `docs/34`。）

**P0 十二项**（F01 F02 F03 F07 F08 F09 F14 F15 F16 F27 F29 F30）分布在五个层：
- 出口层不过 → **换网播不了**，V4 不能算成
- 加密层不过 → **数据解不开**，等于没有这个源
- 头部策略不过 → **一个源都出不来数据**

这三条是这一轮补出来的，之前只盯着「装不进来」和「换网断」，漏了「解不开」和「被识别成机器人」。





