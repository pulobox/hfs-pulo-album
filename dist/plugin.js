// =========================================================================
// 【pulo-album（深色畫廊・工具列一鍵相簿檢視引擎）】
// =========================================================================

exports.description = "pulo-album — HFS 3 圖庫・工具列一鍵相簿檢視引擎 v2.0 / One-Click Dark Gallery Album Viewer for HFS 3 v2.0"
exports.version = 2.0
exports.apiRequired = 9.6
exports.repo = "pulobox/hfs-pulo-album"

exports.config = {
    desktopCols: {
        label: '電腦端每列欄數 / Desktop Columns',
        type: 'number',
        defaultValue: 4,
        min: 2,
        max: 8,
        frontend: true,
        helperText: 'Default columns in album mode on desktop (default: 4) / 電腦端相簿模式的預設欄數（預設 4 欄）'
    },
    tabletCols: {
        label: '平板端每列欄數 / Tablet Columns',
        type: 'number',
        defaultValue: 3,
        min: 1,
        max: 6,
        frontend: true,
        helperText: 'Default columns in album mode on tablets, ~769px–1024px (default: 3) / 平板端尺寸（約 769px～1024px）相簿模式的預設欄數（預設 3 欄）'
    },
    tvCols: {
        label: '電視端每列欄數 / TV Columns',
        type: 'number',
        defaultValue: 6,
        min: 2,
        max: 10,
        frontend: true,
        helperText: 'Default columns in album mode on large screens/TVs, 1920px+ (default: 6) / 大螢幕／電視端（1920px 以上）相簿模式的預設欄數（預設 6 欄）'
    },
    mobileCols: {
        label: '手機端每列欄數 / Mobile Columns',
        type: 'number',
        defaultValue: 2,
        min: 1,
        max: 4,
        frontend: true,
        helperText: 'Default columns in album mode on mobile screens (default: 2) / 手機端相簿模式的預設欄數（預設 2 欄）'
    },
    imageBrightness: {
        label: '相簿圖片護眼亮度 (0.5~1) / Image Brightness',
        type: 'number',
        defaultValue: 0.9,
        min: 0.5,
        max: 1,
        step: 0.05,
        frontend: true,
        helperText: 'Reduces glare on bright photos; 1 is original brightness (default: 0.9) / 降低過亮照片的刺眼感，1 為原圖亮度（預設 0.9）'
    }
}

exports.init = api => {
    const allowedKeys = Object.keys(exports.config)

    function readLatestConfig() {
        const out = {}
        for (const key of allowedKeys) {
            const val = api.getConfig(key)
            if (val !== undefined) out[key] = val
        }
        return out
    }

    return {
        frontend_css: ['style.css'],
        frontend_js: ['client.js'],
        onFrontendConfig(config) {
            return {
                ...config,
                ...readLatestConfig()
            }
        }
    }
}
