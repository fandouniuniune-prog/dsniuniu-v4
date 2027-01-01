/**
 * Ds牛牛 V4 · 壳侧运行时配置（可选文件）
 * ────────────────────────────────────────────────────────────────
 * 用法：把本文件改名为 `index.config.js`，和 `index.js` 放在同一个目录。
 *      壳会自己读它，并作为 `start(config)` 的入参（run-bundle.cjs:214–217）。
 *
 * 为什么值得单独放一个文件：
 *   `index.config.js` 有**自己独立的** `index.config.js.md5`，与 `index.js.md5` 完全无关。
 *   改这个文件不会动包体 md5 —— 已经验过的包不会作废，壳不需要重装插件，
 *   而且 `run-bundle.cjs:338–349` 支持热重载（performReload 清 require.cache 重读）。
 *
 * 默认状态：本文件不存在 = 全默认 = 与不加任何配置的老版本行为完全一致。
 *          下面每个字段都注释掉了，一个字段都不给，就什么都不变。
 *
 * 本文件不给 md5 也能用：壳只校验 `index.js` 的 md5。
 */
module.exports = {
    sites: {
        // 关掉的源：不挂载、不进站源列表、请求直接返回 E_NO_SOURCE（不拿旧缓存冒充）
        // off: ['jbd', 'fengye'],

        // 置顶排序：写在前面的先出现，没列到的保持注册顺序（稳定排序）
        // order: ['hg', 'xifan'],

        // 给站源名加「组」前缀 —— 只改显示名，不动 key
        // （key 是 lastgood 缓存键、health-series 的列、巡检 report 的键，改它会让人天数据全失配）
        // group: { '短剧': ['hg', 'xifan', 'hema', 'baidu', 'weiguan', 'xingya'], '影视': ['wencai', 'jbd', 'fengye'] },

        // 直接覆盖显示名，优先级高于 group
        // label: { hg: '红果短剧' },
    },

    relay: {
        // play 出口是否自动改写成本进程内的本地反代地址（L6.5，见 docs/38）
        // 默认关。打开后只对「源自己声明了 Referer 并且地址是 m3u8」的生效：
        //   2027-01-01 实测 22 源里命中 2 个 —— wencai、animegongheguo
        //   其余 5 个带 Referer 的源出的是 mp4 直链，不需要绕（bilibili / bilixiqu / biliych / weiguan / netflix_cat）
        //   另有 2 个出 m3u8 但不带 Referer，直连即可，不绕（jbd / yqs）
        // auto: false,
    },

    // 主题：原样透传给壳的 /config，内核不自己造
    // color: [],
};
