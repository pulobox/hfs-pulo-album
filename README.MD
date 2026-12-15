# exports.description = "pulo-album — HFS 3 圖庫・工具列一鍵相簿檢視引擎 v2.0 / One-Click Dark Gallery Album Viewer for HFS 3 v2.0

![預覽圖 1](screenshots/1.png)
![預覽圖 2](screenshots/2.png)
![預覽圖 3](screenshots/3.png)

[![HFS Version](https://img.shields.io/badge/HFS-3.0%2B%20(API%209.6)-blue.svg)](https://github.com/rejetto/hfs)
[![Version](https://img.shields.io/badge/version-1.0-green.svg)]()
[![License](https://img.shields.io/badge/license-MIT%20with%20Attribution-lightgrey.svg)]()

[繁體中文](#繁體中文) | [English](#english)

---

## 繁體中文

專為 **HFS 3 (HTTP File Server 3)** 打造的深色護眼圖影相簿檢視插件（`v1.0`，API `9.6+`）。只要進入包含圖片或影片的資料夾，頂部工具列就會自動出現相簿切換按鈕，一鍵將傳統檔案列表轉為深色瀑布流或等比方格畫廊，並提供圖影／圖片／影片篩選、燈箱縮放平移、滑動切圖、自訂秒數幻燈片以及多裝置響應式版面。

### 目錄

- [功能特色](#功能特色)
- [後台可調設定參數](#後台可調設定參數)
- [目錄結構](#目錄結構)
- [安裝與啟用方式](#安裝與啟用方式)
- [工具列與燈箱操作說明](#工具列與燈箱操作說明)
- [常見問題 (FAQ)](#常見問題-faq)
- [授權條款](#授權條款)

### 功能特色

- **一鍵切換圖影相簿與原生列表共存**：自動掃描目前資料夾中的圖片（`webp`、`jpg`/`jpeg`、`png`、`gif`、`avif`、`bmp`、`svg`、`jfif`、`ico`、`heic`、`heif`）與影片（`mp4`、`webm`、`mov`、`m4v`、`ogv`、`ogg`、`mkv`、`avi`、`wmv`、`3gp`、`mts`、`m2ts`）。點擊縮圖、影片預覽或工具列按鈕即可進入相簿；點擊檔名仍可保留 HFS 3 原生互動行為。
- **圖影／圖片／影片智慧篩選**：當目前資料夾同時包含圖片與影片時，狀態列後方會顯示 **圖影**、**圖片**、**影片** 切換按鈕；切換後會同步更新卡片列表、燈箱切圖順序與幻燈片輪播範圍，並於切換資料夾或返回列表時自動重設。
- **瀑布流與等比方格雙版面**：支援 **瀑布流（Masonry）** 與 **等比方格（Square）** 兩種檢視模式，並搭配深色護眼亮度調整（`imageBrightness`），減輕過亮照片的刺眼感。
- **多裝置欄數與手機窄螢幕防跑版**：針對電腦、平板、電視與手機分別提供獨立預設欄數；在手機直式窄螢幕下會精簡狀態文字與控制列間距，避免按鈕擠壓或折行。
- **燈箱縮放、平移、滑動切圖與幻燈片**：支援滑鼠滾輪縮放、雙指捏合縮放、縮放後拖曳平移看細節、左右滑動或 `←` / `→` 方向鍵切圖、一鍵下載原檔，以及 `2秒`～`10秒` 幻燈片播放（影片播放完畢後自動接續下一則）。
- **漸進式載入與分層返回導覽**：結合批次載入、可視範圍觀察器（`IntersectionObserver`）與鄰近媒體預載提升載入流暢度；同時整合瀏覽器歷史紀錄層級，按返回鍵可依序從燈箱／幻燈片回到相簿，再回到原生列表。

### 後台可調設定參數

在 HFS 3 後台啟用 `pulo-album` 後，可於插件設定中調整以下項目（皆同步至前台）：

| 設定鍵名 | 說明 | 預設值 | 範圍 |
| :--- | :--- | :--- | :--- |
| `minImagesToShow` | 目前資料夾至少有幾張／幾個媒體項目時，才在工具列顯示切換鈕 | `1` | `1` ～ `100` |
| `desktopCols` | 電腦端相簿模式的預設每列欄數 | `4` | `2` ～ `8` |
| `tabletCols` | 平板端（約 `769px`～`1024px`）相簿模式的預設每列欄數 | `3` | `1` ～ `6` |
| `tvCols` | 大螢幕／電視端（`1920px` 以上）相簿模式的預設每列欄數 | `6` | `2` ～ `10` |
| `mobileCols` | 手機端相簿模式的預設每列欄數 | `2` | `1` ～ `4` |
| `imageBrightness` | 相簿圖片護眼亮度倍率（`1` 為原圖亮度） | `0.9` | `0.5` ～ `1`（步進 `0.05`） |

### 目錄結構

將插件放入 HFS 3 的 `plugins/` 資料夾後，結構如下：

```text
hfs/
└── plugins/
    └── pulo-album/                # 深色畫廊・工具列一鍵相簿檢視引擎
        ├── plugin.js              # 後端插件中繼資料、設定定義與前台設定注入
        └── public/                # 前端靜態資源目錄
            ├── client.js          # 相簿渲染、媒體篩選、幻燈片、燈箱手勢與歷史紀錄同步
            └── style.css          # 深色護眼畫廊、瀑布流／方格、響應式與燈箱樣式
```

### 安裝與啟用方式

1. **放入插件目錄**：將 `pulo-album` 資料夾放入 HFS 3 的 `plugins/` 目錄下（確保包含 `plugin.js`、`public/client.js` 與 `public/style.css`）。
2. **後台啟用與調參**：進入 HFS 3 後台管理介面（Admin Panel）→ **Plugins**，啟用 `pulo-album`，並依需求調整欄數、顯示門檻或護眼亮度。
3. **開始瀏覽**：重新整理 HFS 3 前台頁面並進入包含圖片或影片的資料夾，點擊頂部工具列的 **圖影 (數量)** 按鈕即可切換至相簿檢視。

### 工具列與燈箱操作說明

- **頂部工具列 `圖影 (數量)` / `📋 列表`**：於有支援媒體的資料夾自動出現，可一鍵在原生檔案列表與圖影相簿之間切換。
- **相簿工具列**：
  - **圖影 / 圖片 / 影片**：當目前資料夾同時包含圖片與影片時顯示，可快速過濾檢視全部、僅圖片或僅影片。
  - **瀑布流 / 等比方格**：切換相簿版面排列方式。
  - **幻燈片 + 秒數選單（`2秒`、`3秒`、`5秒`、`8秒`、`10秒`）**：啟動自動輪播並可隨時調整間隔；燈箱模式中亦可播放／暫停與調整秒數。
  - **返回列表 / 列表**：退出相簿檢視並還原原生檔案列表（手機窄螢幕下精簡為 `列表`）。
- **燈箱檢視**：
  - 支援 `←` / `→` 方向鍵或左右滑動切換上下一則媒體。
  - 支援滑鼠滾輪或雙指捏合縮放（`1x` 時可左右滑動切圖；放大後可拖曳平移檢視細節，或點擊縮放狀態徽章回到 `1x`）。
  - 支援一鍵下載目前檔案，以及按 `ESC` 或瀏覽器返回鍵逐層關閉。

### 常見問題 (FAQ)

**Q：為什麼進入資料夾後沒有看到「圖影」按鈕？**  
A：請確認資料夾內支援的圖片或影片數量已達 `minImagesToShow` 設定（預設 `1`），並確認 `plugin.js`、`public/client.js` 與 `public/style.css` 皆已正確放置並在 HFS 3 後台啟用。

**Q：為什麼有些資料夾有 `圖影 / 圖片 / 影片` 三顆篩選鈕，有些沒有？**  
A：這組篩選按鈕僅在資料夾**同時包含圖片與影片**時顯示；若資料夾內全都是圖片或全都是影片，會自動隱藏這組按鈕以保持工具列簡潔。

**Q：點擊檔案時，什麼情況會進相簿，什麼情況會開原生子視窗？**  
A：點擊縮圖、預覽圖、影片預覽或媒體圖示區域會進入相簿檢視；若直接點擊檔名文字或原生操作按鈕，則會保留 HFS 3 原生互動行為。

### 授權條款

本專案程式碼採用附帶署名要求的 **MIT License** 授權釋出，歡迎自由使用、複製或改作；惟在使用、複製、修改、散布或基於本專案開發（包含主要部分）時，**必須在明顯處（如說明文件、致謝名單或程式碼註解）清楚註明原始出處與原作者（`"pulo"`）**。

免責聲明：本專案按「現狀」提供，不附帶任何明示或暗示的擔保，使用者需自行承擔使用與修改之風險。

---

## English

A dark-mode photo and video album viewer plugin for **HFS 3 (HTTP File Server 3)** (`v1.0`, API `9.6+`) consisting of `plugin.js`, `style.css`, and `client.js`. Whenever you open a folder containing supported images or videos, a toggle button appears in the top toolbar to switch the standard file list into a dark masonry or square grid gallery with media filtering, lightbox zoom/pan, swipe navigation, and configurable slideshow playback.

### Table of Contents

- [Features](#features)
- [Plugin Configuration Options](#plugin-configuration-options)
- [Directory Structure](#directory-structure)
- [Installation & Activation](#installation--activation)
- [Toolbar & Lightbox Controls](#toolbar--lightbox-controls)
- [FAQ](#faq)
- [License](#license)

### Features

- **One-Click Album Mode with Native List Coexistence**: Automatically scans the current folder for images (`webp`, `jpg`/`jpeg`, `png`, `gif`, `avif`, `bmp`, `svg`, `jfif`, `ico`, `heic`, `heif`) and videos (`mp4`, `webm`, `mov`, `m4v`, `ogv`, `ogg`, `mkv`, `avi`, `wmv`, `3gp`, `mts`, `m2ts`). Clicking thumbnails, video previews, or the toolbar button opens the album view, while clicking file names preserves HFS 3's native behavior.
- **Smart All / Photos / Videos Filtering**: When a folder contains both images and videos, **圖影 / 圖片 / 影片** filter buttons appear next to the status text to filter the gallery, lightbox navigation, and slideshow queue, automatically resetting when leaving the folder or returning to the list.
- **Masonry & Square Layouts**: Supports **Masonry** and **Square** grid layouts paired with configurable eye-care image brightness (`imageBrightness`) to reduce glare from overly bright photos.
- **Per-Device Columns & Mobile Layout Protection**: Provides independent column defaults for desktop, tablet, TV, and mobile viewports, while tightening status text and control spacing on narrow mobile screens to prevent wrapping or crowding.
- **Lightbox Zoom, Pan, Swipe & Slideshow**: Supports mouse wheel zoom, pinch-to-zoom, dragging to pan while zoomed in, swipe or `←` / `→` arrow-key navigation, one-click file download, and slideshow playback (`2s`–`10s`) that advances to the next item once a video finishes.
- **Progressive Loading & Layered History Back Navigation**: Combines batched loading, `IntersectionObserver` lazy loading, and neighbor preloading for smoother performance, while managing history states so browser back navigation steps cleanly from lightbox/slideshow back to album and then to the native list.

### Plugin Configuration Options

Once `pulo-album` is enabled in HFS 3's Admin Panel, you can configure the following options (passed to the frontend):

| Config Key | Description | Default | Range |
| :--- | :--- | :--- | :--- |
| `minImagesToShow` | Minimum number of supported media items in a folder to show the toolbar button | `1` | `1` – `100` |
| `desktopCols` | Default column count in album view on desktop screens | `4` | `2` – `8` |
| `tabletCols` | Default column count on tablet screens (approx. `769px`–`1024px`) | `3` | `1` – `6` |
| `tvCols` | Default column count on large/TV screens (`1920px` and up) | `6` | `2` – `10` |
| `mobileCols` | Default column count on mobile screens | `2` | `1` – `4` |
| `imageBrightness` | Eye-care brightness multiplier for album images (`1` = original brightness) | `0.9` | `0.5` – `1` (step `0.05`) |

### Directory Structure

After placing the plugin into HFS 3's `plugins/` folder:

```text
hfs/
└── plugins/
    └── pulo-album/                # One-click dark gallery album viewer plugin
        ├── plugin.js              # Backend plugin metadata, config schema & frontend config hook
        └── public/                # Frontend static assets directory
            ├── client.js          # Album rendering, media filter, slideshow, gestures & history sync
            └── style.css          # Dark gallery, masonry/square grid, responsive & lightbox styles
```

### Installation & Activation

1. **Place Plugin Files**: Copy the `pulo-album` folder into your HFS 3 `plugins/` directory (ensuring `plugin.js`, `public/client.js`, and `public/style.css` are present).
2. **Enable & Configure**: Open HFS 3 Admin Panel → **Plugins**, enable `pulo-album`, and adjust column counts, minimum media threshold, or brightness as needed.
3. **Start Browsing**: Refresh your HFS 3 frontend page, open a folder with images or videos, and click **圖影 (count)** in the top toolbar to enter album mode.

### Toolbar & Lightbox Controls

- **Top Toolbar `圖影 (count)` / `📋 列表`**: Appears automatically in folders with supported media to toggle between the native file list and the album view.
- **Album Toolbar**:
  - **圖影 / 圖片 / 影片**: Shown when a folder contains both images and videos so you can switch between all media, photos only, or videos only.
  - **瀑布流 / 等比方格**: Switches between masonry and square layouts.
  - **幻燈片 + Interval Selector (`2秒`, `3秒`, `5秒`, `8秒`, `10秒`)**: Starts automatic slideshow playback with adjustable intervals, also available inside the lightbox.
  - **返回列表 / 列表**: Exits album view and restores the native file list (compacted to `列表` on narrow mobile screens).
- **Lightbox View**:
  - Use `←` / `→` arrow keys or horizontal swipes to move between items.
  - Use mouse wheel or pinch gestures to zoom (swipe to switch items at `1x`; drag to pan when zoomed in, or click the zoom badge to return to `1x`).
  - Download the current file directly, or press `ESC` / use the browser back button to close layers step by step.

### FAQ

**Q: Why doesn't the album button appear in a media folder?**  
A: Verify that the folder has at least `minImagesToShow` supported image or video items (default `1`) and that `plugin.js`, `public/client.js`, and `public/style.css` are properly placed and enabled in HFS 3.

**Q: Why do the filter buttons only appear in certain folders?**  
A: The filter buttons are shown only when a folder contains **both** images and videos; image-only or video-only folders hide them to keep the toolbar clean.

**Q: When does clicking an item open the album versus HFS 3's native sub-window?**  
A: Clicking thumbnails, previews, video previews, or media icon areas opens the album view, while clicking file names or native action controls preserves HFS 3's native behavior.

### License

Released under an attribution-required **MIT License**; you are free to use, copy, or modify the code, provided that any use, copying, modification, distribution, or derivative work (including substantial portions) clearly credits and attributes the original source and author (`"pulo"`) in a visible place such as documentation, credits, or source comments.

Disclaimer: Provided "as is" without warranty of any kind. Users assume all risks associated with using or modifying this Software.
