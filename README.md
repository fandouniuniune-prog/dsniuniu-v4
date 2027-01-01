# Ds牛牛 V4 · 静态分发

本仓库只做一件事：公开托管两个静态文件，供壳（Koreplay / 视界）按 `index.js.md5` 契约取包。

- `index.js` —— 源码包本体（零依赖，包内不依赖任何自建后端）
- `index.js.md5` —— 32 字节指纹，壳读它判断是否重下

接口链接填：`https://raw.githubusercontent.com/fandouniuniune-prog/dsniuniu-v4/main/index.js.md5`

不部署任何服务器，无运行时代理，无反向代理。
