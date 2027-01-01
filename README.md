# Ds牛牛 V4 · 静态分发

本仓库只做一件事：公开托管两个静态文件，供壳（Koreplay / 视界）按 `index.js.md5` 契约取包。

- `index.js` —— 源码包本体（零依赖，包内不依赖任何自建后端）
- `index.js.md5` —— 32 字节指纹，壳读它判断是否重下

## 接口链接（填进壳的「接口链接」框）

首选，国内直连，手机实测可用（**注意末尾的 `?v=sj2`，见下方「换版本」**）：

```
https://gh-proxy.com/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5?v=sj2
```

备用镜像（同内容，任一条通就够用）：

```
https://hk.gh-proxy.com/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5?v=sj2
https://ghproxy.net/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5?v=sj2
```

### 换版本时为什么要改 `?v=`

镜像（`gh-proxy.com` 等）有自己的一层 CDN，缓存 key 含 query。**不带 `?v=`** 的地址会被缓存住 —— 实测推新版 2 分钟后，无 query 的 md5 仍返回旧值，而 `?v=sj2` / `?v=v4r1` / `?v=20270101` 任意值都立刻返回新值。

所以：**每次换包，把 `?v=` 的值改一下**（`sj2` → `sj3` → …），壳那边重新填一次链接即可，不用等镜像缓存过期。

好在 `index.js` 本体没有这个问题：实测镜像上的 `index.js` 已经同步为 600,801 B、重算 md5 正确，无 query 也不受影响。

原链（PC 可达；部分移动网络会被中间人阻断，报 `ssl3_read_bytes: tlsv1 alert internal error / SSL alert number 80`，别用这条）：

```
https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5
```

## 当前包

- 22 源（21 源 + 红果短剧 `hg`）
- `index.js` 600,801 B（约 587 KB）
- md5 `7e0b701377d7d14f8ffdb8e9426d5ad7`

## 本地反代（L6.5，本版新增）

播放器拉 HLS 只带一次 header：清单里的 `.ts` 分片、`#EXT-X-KEY` 的 `enc.key`，都是它自己发起的请求，Referer 一丢就 403 —— 这就是「清单能打开、播两秒黑屏」的成因。

内核因此在壳给的端口上开了一条本地反代：

```
GET /mp.m3u8?u=<真实地址>&r=<referer>
```

清单由内核拉回来，只把里面的 URI 指向自己，再吐给播放器；分片流式转手，Referer 在进程内补齐。

**它只改 URI 指向，不碰内容**：`#EXT-X-KEY` 的 `METHOD` / `IV` / 密钥字节一律原样，`#EXTINF` / `#EXT-X-TARGETDURATION` 也一行不动。所以它不破「禁改清单」那条约束。

真实验证过：红牛资源那条 AES-128 清单（70,743 字符、473 段），经反代后 key 取回 16 B `l7IhcsNp9nLo8IHe`，首段分片 1,176,896 B / `video/mp2t`。

## 边界

不部署任何服务器，无反向代理。壳把包下载到本地，`/check` `/config` `/spider/...` `/mp.m3u8` 全在手机本地 `127.0.0.1` 上跑。反代只绑回环、只允许 http/https，不是对外的开放代理。
