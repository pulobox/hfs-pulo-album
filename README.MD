# pulo-album — HFS 3 工具列一鍵相簿檢視引擎 / One-Click Dark Gallery Album Viewer for HFS 3

![預覽圖 1](screenshots/1.png)
![預覽圖 2](screenshots/2.png)
![預覽圖 3](screenshots/3.png)

[![HFS Version](https://img.shields.io/badge/HFS-3.0%2B%20(API%209.6)-blue.svg)](https://github.com/rejetto/hfs)
[![Version](https://img.shields.io/badge/version-1.0-green.svg)]()
[![License](https://img.shields.io/badge/license-MIT%20with%20Attribution-lightgrey.svg)]()

[繁體中文](#繁體中文) | [English](#english)

---

## 繁體中文

專為 **HFS 3 (HTTP File Server 3)** 打造的深色護眼圖影相簿檢視插件（`v3.0`，API `9.6+`）。當目前資料夾包含達到顯示門檻的圖片或影片時，頂部導覽區附近會顯示相簿切換按鈕（`圖影 (數量)` / `Media (count)`），可將原本的檔案列表切換為深色護眼相簿檢視，並提供媒體類型篩選、燈箱縮放平移、滑動切圖與自訂間隔幻燈片播放。

### 目錄

- [功能特色](#功能特色)
- [後台可調設定參數](#後台可調設定參數)
- [目錄結構](#目錄結構)
- [安裝與啟用方式](#安裝與啟用方式)
- [互動與視覺行為說明](#互動與視覺行為說明)
- [常見問題 (FAQ)](#常見問題-faq)
- [授權條款](#授權條款)

### 功能特色

- **圖影相簿與原生列表切換**：自動掃描目前資料夾中的圖片（`webp`、`jpg`/`jpeg`、`png`、`gif`、`avif`、`bmp`、`svg`、`jfif`、`ico`、`heic`、`heif`）與影片（`mp4`、`webm`、`mov`、`m4v`、`ogv`、`ogg`、`mkv`、`avi`、`wmv`、`3gp`、`mts`、`m2ts`）。點擊頂部切換按鈕或點擊媒體縮圖／預覽圖即可進入相簿檢視；點擊檔名文字則保留 HFS 3 原生互動。
- **混合媒體智慧篩選**：當資料夾同時包含圖片與影片時，狀態列旁會顯示 **圖影 / 圖片 / 影片**（英文為 **All / Photos / Videos**）篩選按鈕，切換後會同步更新卡片、燈箱與幻燈片清單；單一類型資料夾則會自動隱藏篩選按鈕。
- **瀑布流與等比方格雙版面**：支援 **瀑布流（Masonry）** 與 **等比方格（Square）** 兩種排列方式，並可透過 `imageBrightness` 設定調整圖片護眼亮度倍率。
- **多裝置響應式欄數與版面調整**：針對電腦、平板、大螢幕／電視與手機提供不同預設欄數；進入相簿模式（`html.pulo-album-mode`）時會隱藏頁面 `header` 與 `footer` / `[class*="bottom-bar"]` 區塊以擴大檢視空間，並在窄螢幕下精簡文字與間距。
- **燈箱縮放、平移、滑動切圖與幻燈片**：支援 `←` / `→` 方向鍵或左右滑動切換媒體、滑鼠滾輪與雙指捏合縮放（`1x` 可左右滑動切圖，放大後可拖曳平移或點選縮放徽章回到 `1x`）、一鍵下載檔案，以及可選 `2秒`、`3秒`、`5秒`、`8秒`、`10秒` 間隔的幻燈片播放（影片播放結束後會自動銜接下一則）。
- **漸進式載入與全螢幕配合**：透過批次載入、`IntersectionObserver` 延遲載入與鄰近媒體預載維持捲動流暢；進入相簿或燈箱時會嘗試請求全螢幕（`requestFullscreen`），並於按 `ESC` 關閉燈箱後視先前狀態嘗試回到相簿全螢幕。
- **下載擴充套件浮層防護**：內建 `hideDownloadExtensionOverlays()` 機制，在相簿或燈箱開啟時定期清理第三方下載擴充套件可能注入的浮層或徽章。

### 後台可調設定參數

在 HFS 3 後台啟用 `pulo-album` 後，可於插件設定中調整以下項目：

| 設定鍵名 | 說明 | 預設值 | 範圍 |
| :--- | :--- | :--- | :--- |
| `minImagesToShow` | 目前資料夾至少有幾個支援的媒體項目時，才顯示相簿切換鈕 | `1` | `1` ～ `100` |
| `desktopCols` | 電腦端相簿模式的預設每列欄數 | `4` | `2` ～ `8` |
| `tabletCols` | 平板端（寬度 `769px`～`1024px`）相簿模式的預設每列欄數 | `3` | `1` ～ `6` |
| `tvCols` | 大螢幕／電視端（寬度 `1600px` 以上）相簿模式的預設每列欄數 | `6` | `2` ～ `10` |
| `mobileCols` | 手機端（寬度 `<= 768px`）相簿模式的預設每列欄數 | `2` | `1` ～ `4` |
| `imageBrightness` | 相簿圖片與燈箱圖片的亮度倍率（`1` 為原亮度） | `0.9` | `0.5` ～ `1`（步進 `0.05`） |

### 目錄結構

將插件放入 HFS 3 的 `plugins/` 資料夾後，結構如下：

```text
hfs/
└── plugins/
    └── pulo-album/                # 深色畫廊・工具列一鍵相簿檢視引擎
        ├── plugin.js              # 後端插件中繼資料、設定定義與前台設定注入
        └── public/                # 前端靜態資源目錄
            ├── client.js          # 相簿渲染、媒體篩選、幻燈片、燈箱手勢與浮層清理
            └── style.css          # 深色護眼畫廊、瀑布流／方格、響應式與燈箱樣式
```

### 安裝與啟用方式

1. **放入插件目錄**：將 `pulo-album` 資料夾放入 HFS 3 的 `plugins/` 目錄下，確認包含 `plugin.js`、`public/client.js` 與 `public/style.css`。
2. **後台啟用與調參**：進入 HFS 3 後台管理介面（Admin Panel）→ **Plugins**，啟用 `pulo-album`，並依需求調整顯示門檻、各裝置欄數與圖片亮度。
3. **開始瀏覽**：重新整理 HFS 3 前台頁面並進入包含圖片或影片的資料夾，點擊相簿切換按鈕即可進入相簿檢視。

### 互動與視覺行為說明

- **切換按鈕（`圖影 (數量)` / `📋 列表` 或 `Media (count)` / `📋 List`）**：符合媒體數量門檻時顯示於上方導覽列附近；切換至相簿模式後，`style.css` 會隱藏 `header` 與底欄，可透過相簿工具列上的「返回列表 / 列表」（英文為 `Back to List` / `List`）或按 `ESC` 退出相簿模式。
- **相簿工具列控制項**：
  - **圖影 / 圖片 / 影片（`All / Photos / Videos`）**：僅在目前資料夾同時具備圖片與影片時顯示。
  - **瀑布流 / 等比方格（`Masonry / Square`）**：切換卡片排列版面。
  - **幻燈片 + 間隔選單（`2秒`、`3秒`、`5秒`、`8秒`、`10秒`）**：開啟幻燈片燈箱並可調整每張切換秒數；燈箱底部控制列亦支援播放／暫停與即時變更間隔秒數。
- **燈箱操作**：
  - 支援 `←` / `→` 方向鍵或左右滑動切換上下一則。
  - 支援滑鼠滾輪或雙指捏合縮放（`0.5x`～`4x`）；在 `1x` 狀態可左右滑動切圖，放大後可拖曳平移或點擊縮放狀態徽章回到 `1x`。
  - 寬度 `<= 768px` 時燈箱左右浮動箭頭會隱藏，改以左右滑動切圖；按 `ESC` 會先關閉燈箱並視全螢幕狀態嘗試回到相簿全螢幕。

### 常見問題 (FAQ)

**Q：為什麼進入資料夾後沒有看到「圖影 / Media」切換按鈕？**  
A：請確認資料夾內支援的圖片或影片數量已達 `minImagesToShow`（預設 `1`），且 `plugin.js`、`public/client.js` 與 `public/style.css` 已正確放置並在 HFS 3 後台啟用。

**Q：進入相簿模式後為什麼原本的上方導覽列不見了？**  
A：`style.css` 在 `html.pulo-album-mode` 下設定了 `header { display: none !important; }`（以及隱藏 `footer` 與底部列），以提供更純粹的相簿與燈箱檢視空間；退出相簿模式後會恢復顯示。

**Q：為什麼有些資料夾有 `圖影 / 圖片 / 影片` 篩選鈕，有些沒有？**  
A：篩選按鈕僅在資料夾**同時包含圖片與影片**時顯示；若只有圖片或只有影片，則會隱藏該組按鈕。

### 授權條款

本專案程式碼採用附帶署名要求的 **MIT License** 授權釋出，歡迎自由使用、複製或改作；惟在使用、複製、修改、散布或基於本專案開發（包含主要部分）時，**必須在明顯處（如說明文件、致謝名單或程式碼註解）清楚註明原始出處與原作者（`"pulo"`）**。

免責聲明：本專案按「現狀」提供，不附帶任何明示或暗示的擔保，使用者需自行承擔使用與修改之風險。

---

## English

A dark-mode photo and video album viewer plugin for **HFS 3 (HTTP File Server 3)** (`v1.0`, API `9.6+`) consisting of `plugin.js`, `style.css`, and `client.js`. When a folder contains at least the configured minimum number of supported images or videos, a toggle button (`Media (count)` / `📋 List` in English, or `圖影 (數量)` / `📋 列表` in Traditional Chinese) appears near the top navigation bar to switch the file list into a dark gallery view with media filtering, lightbox zoom/pan, swipe navigation, and configurable slideshow playback.

### Table of Contents

- [Features](#features)
- [Plugin Configuration Options](#plugin-configuration-options)
- [Directory Structure](#directory-structure)
- [Installation & Activation](#installation--activation)
- [Interaction & Visual Behavior](#interaction--visual-behavior)
- [FAQ](#faq)
- [License](#license)

### Features

- **Album View & Native List Switching**: Scans the current folder for supported images (`webp`, `jpg`/`jpeg`, `png`, `gif`, `avif`, `bmp`, `svg`, `jfif`, `ico`, `heic`, `heif`) and videos (`mp4`, `webm`, `mov`, `m4v`, `ogv`, `ogg`, `mkv`, `avi`, `wmv`, `3gp`, `mts`, `m2ts`). Clicking the toolbar toggle button or clicking a media thumbnail/preview opens the album view, while clicking file names preserves HFS 3's native actions.
- **Mixed-Media Filtering**: When a folder contains both images and videos, **All / Photos / Videos** filter buttons appear beside the status bar and update the rendered cards, lightbox navigation, and slideshow queue; folders with only one media type hide the filter group.
- **Masonry & Square Layouts**: Supports **Masonry** and **Square** layouts alongside a configurable eye-care brightness multiplier (`imageBrightness`).
- **Responsive Per-Device Columns & Layout Adjustments**: Uses separate default column counts for desktop, tablet, large/TV, and mobile viewports. In album mode (`html.pulo-album-mode`), `style.css` hides `header` and `footer` / `[class*="bottom-bar"]` elements to maximize gallery space and tightens spacing on narrow screens.
- **Lightbox Zoom, Pan, Swipe & Slideshow**: Supports `←` / `→` arrow keys and horizontal swipe navigation, mouse wheel and pinch-to-zoom (`0.5x`–`4x`, with swipe switching at `1x` and drag-to-pan or badge reset when zoomed), direct file download, and slideshow playback with selectable intervals (`2s`, `3s`, `5s`, `8s`, `10s`) that advances after a video ends.
- **Progressive Loading & Fullscreen Coordination**: Uses batched loading, `IntersectionObserver` lazy loading, and neighbor preloading for smooth scrolling, and requests fullscreen when entering album or lightbox view (attempting to re-enter album fullscreen after closing the lightbox with `ESC` when applicable).
- **Download Extension Overlay Guard**: Includes `hideDownloadExtensionOverlays()` to periodically suppress overlays or badges injected by third-party download browser extensions while the album or lightbox is active.

### Plugin Configuration Options

Once `pulo-album` is enabled in HFS 3's Admin Panel, you can configure the following options:

| Config Key | Description | Default | Range |
| :--- | :--- | :--- | :--- |
| `minImagesToShow` | Minimum number of supported media items in a folder to show the toggle button | `1` | `1` – `100` |
| `desktopCols` | Default column count in album view on desktop screens | `4` | `2` – `8` |
| `tabletCols` | Default column count on tablet screens (`769px`–`1024px`) | `3` | `1` – `6` |
| `tvCols` | Default column count on large/TV screens (`1600px` and above) | `6` | `2` – `10` |
| `mobileCols` | Default column count on mobile screens (`<= 768px`) | `2` | `1` – `4` |
| `imageBrightness` | Brightness multiplier for album and lightbox images (`1` = original brightness) | `0.9` | `0.5` – `1` (step `0.05`) |

### Directory Structure

After placing the plugin into HFS 3's `plugins/` folder:

```text
hfs/
└── plugins/
    └── pulo-album/                # One-click dark gallery album viewer plugin
        ├── plugin.js              # Backend plugin metadata, config schema & frontend config hook
        └── public/                # Frontend static assets directory
            ├── client.js          # Album rendering, media filter, slideshow, gestures & overlay guard
            └── style.css          # Dark gallery, masonry/square grid, responsive & lightbox styles
```

### Installation & Activation

1. **Place Plugin Files**: Copy the `pulo-album` folder into your HFS 3 `plugins/` directory with `plugin.js`, `public/client.js`, and `public/style.css` intact.
2. **Enable & Configure**: Open HFS 3 Admin Panel → **Plugins**, enable `pulo-album`, and adjust the media threshold, per-device column counts, and brightness setting.
3. **Start Browsing**: Reload the HFS 3 frontend, open a folder containing images or videos, and click the album toggle button to enter album mode.

### Interaction & Visual Behavior

- **Toggle Button (`Media (count)` / `📋 List`)**: Appears near the top navigation bar when a folder meets `minImagesToShow`. Once in album mode, `style.css` hides `header` and bottom bars; you can exit via **Back to List** / **List** in the album toolbar or by pressing `ESC`.
- **Album Toolbar Controls**:
  - **All / Photos / Videos**: Displayed only when the current folder contains both images and videos.
  - **Masonry / Square**: Switches between masonry and square card grids.
  - **Slideshow + Interval Selector (`2s`, `3s`, `5s`, `8s`, `10s`)**: Starts slideshow playback with a chosen interval, with play/pause and interval controls also available in the lightbox bar.
- **Lightbox Controls**:
  - Navigate with `←` / `→` keys or horizontal swipes.
  - Zoom with mouse wheel or pinch gestures (`0.5x`–`4x`); swipe at `1x` to switch items, or drag to pan / click the zoom badge to reset to `1x` when zoomed.
  - On viewports `<= 768px` wide, floating left/right navigation arrows are hidden in favor of swipe navigation; pressing `ESC` closes the lightbox and attempts to restore album fullscreen if previously active.

### FAQ

**Q: Why doesn't the album toggle button appear in a media folder?**  
A: Check that the folder contains at least `minImagesToShow` supported image or video files (default `1`) and that `plugin.js`, `public/client.js`, and `public/style.css` are properly installed and enabled in HFS 3.

**Q: Why does the top navigation bar disappear in album mode?**  
A: In `style.css`, `html.pulo-album-mode` sets `header { display: none !important; }` (and hides `footer` and bottom bars) to give the gallery more room; exiting album mode restores them.

**Q: Why do the `All / Photos / Videos` filter buttons only show up in some folders?**  
A: They appear only when a folder contains **both** images and videos, and stay hidden in image-only or video-only folders.

### License

Released under an attribution-required **MIT License**; you are free to use, copy, or modify the code, provided that any use, copying, modification, distribution, or derivative work (including substantial portions) clearly credits and attributes the original source and author (`"pulo"`) in a visible place such as documentation, credits, or source comments.

Disclaimer: Provided "as is" without warranty of any kind. Users assume all risks associated with using or modifying this Software.
