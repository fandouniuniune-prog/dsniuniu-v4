# Ds牛牛 V4 · 静态分发

本仓库只做一件事：公开托管两个静态文件，供壳（Koreplay / 视界）按 `index.js.md5` 契约取包。

- `index.js` —— 源码包本体（零依赖，包内不依赖任何自建后端）
- `index.js.md5` —— 32 字节指纹，壳读它判断是否重下

## 接口链接（填进壳的「接口链接」框）

首选，国内直连，手机实测可用：

```
https://gh-proxy.com/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5
```

备用镜像（同内容，任一条通就够用）：

```
https://hk.gh-proxy.com/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5
https://ghproxy.net/https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5
```

原链（PC 可达；部分移动网络会被中间人阻断，报 `ssl3_read_bytes: tlsv1 alert internal error / SSL alert number 80`，别用这条）：

```
https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5
```

## 当前包

- 22 源（21 源 + 红果短剧 `hg`）
- `index.js` 597,954 B（约 584 KB）
- md5 `7f743f394cb46d9a232dac3d9d142fe7`

## 边界

不部署任何服务器，无运行时代理，无反向代理。壳自己把包下载到本地，`/check` `/config` `/spider/...` 全在手机本地 127.0.0.1 上跑。
