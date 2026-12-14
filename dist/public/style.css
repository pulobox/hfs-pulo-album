/* pulo-album — 透出背景的深色護眼相簿檢視與燈箱樣式 */
:root {
  --pulo-album-cols: 4;
  --pulo-album-brightness: 0.9;
}

.pulo-album-menubar-group {
  display: inline-flex !important;
  align-items: center !important;
  margin-right: 6px !important;
  flex-shrink: 0 !important;
  white-space: nowrap !important;
  vertical-align: middle;
}

.pulo-album-toggle-btn.is-active {
  color: #93c5fd !important;
  border-color: rgba(96, 165, 250, 0.55) !important;
  background-color: rgba(37, 99, 235, 0.22) !important;
}

html.pulo-album-mode .pulo-album-hidden-native {
  display: none !important;
}

.pulo-album-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1600px;
  margin: 12px auto 32px;
  padding: 16px;
  border-radius: 12px;
  background: rgba(16, 18, 22, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.24);
  color: #e5e7eb;
  font-family: system-ui, -apple-system, sans-serif;
}

.pulo-album-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 13px;
  color: #e5e7eb;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
}

.pulo-album-controls {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.pulo-album-chip-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(20, 22, 26, 0.65);
  color: #f3f4f6;
  font-size: 12px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.pulo-album-chip-btn:hover {
  background: rgba(35, 38, 46, 0.85);
}

.pulo-album-chip-btn.is-selected {
  background: rgba(59, 130, 246, 0.35);
  border-color: rgba(96, 165, 250, 0.65);
  color: #dbeafe;
}

.pulo-album-grid.layout-masonry {
  column-count: var(--pulo-album-cols);
  column-gap: 12px;
}

.pulo-album-grid.layout-masonry .pulo-album-card {
  break-inside: avoid;
  margin-bottom: 12px;
}

.pulo-album-grid.layout-square {
  display: grid;
  grid-template-columns: repeat(var(--pulo-album-cols), minmax(0, 1fr));
  gap: 12px;
}

.pulo-album-grid.layout-square .pulo-album-thumb-wrap {
  aspect-ratio: 1 / 1;
}

.pulo-album-grid.layout-square .pulo-album-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pulo-album-card {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  background: rgba(20, 22, 26, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.pulo-album-card:hover {
  transform: translateY(-2px);
  border-color: rgba(96, 165, 250, 0.55);
}

.pulo-album-thumb-wrap {
  width: 100%;
  background: rgba(17, 19, 23, 0.5);
  overflow: hidden;
}

.pulo-album-thumb {
  display: block;
  width: 100%;
  height: auto;
  filter: brightness(var(--pulo-album-brightness));
  transition: transform 0.3s ease, filter 0.2s ease;
}

.pulo-album-card:hover .pulo-album-thumb {
  transform: scale(1.02);
  filter: brightness(1);
}

.pulo-album-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 20px 10px 7px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.82), transparent);
  color: #f3f4f6;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.pulo-album-card:hover .pulo-album-caption {
  opacity: 1;
}

.pulo-lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(10, 12, 16, 0.88);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  user-select: none;
  touch-action: pan-y;
}

.pulo-lightbox-img {
  max-width: 92vw;
  max-height: 82vh;
  border-radius: 6px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.8);
  filter: brightness(var(--pulo-album-brightness));
  cursor: grab;
  user-select: none;
  -webkit-user-drag: none;
}

.pulo-lightbox-img:active {
  cursor: grabbing;
}

.pulo-lightbox-bar {
  position: fixed;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(24, 26, 31, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #f3f4f6;
  font-size: 13px;
  max-width: 92vw;
}

.pulo-lb-name {
  max-width: 45vw;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pulo-lightbox-nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(24, 26, 31, 0.8);
  color: #f3f4f6;
  font-size: 18px;
  z-index: 100002;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
  cursor: pointer;
}

.pulo-lightbox-nav:hover {
  background: rgba(59, 130, 246, 0.45);
}

.pulo-lightbox-prev { left: 14px !important; right: auto !important; }
.pulo-lightbox-next { right: 14px !important; left: auto !important; }

/* 窄面板（寬度 <= 768px）隱藏左右箭頭，專心使用左右滑動切圖 */
@media (max-width: 768px) {
  .pulo-lightbox-nav {
    display: none !important;
    opacity: 0 !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }
}

.pulo-lightbox-close {
  position: fixed;
  top: 16px;
  right: 18px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(24, 26, 31, 0.85);
  color: #f3f4f6;
  font-size: 16px;
  z-index: 100002;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  opacity: 1 !important;
  visibility: visible !important;
  cursor: pointer;
}

.pulo-album-container {
  position: relative;
  left: 0;
  transform: none;
  z-index: 2;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: clip;
  margin: 8px 0 24px;
  padding: 10px;
}

@media (min-width: 769px) {
  .pulo-album-container {
    max-width: 1600px;
    margin: 12px auto 32px;
    padding: 16px;
  }
}


@media (max-width: 768px) {
  .pulo-album-container {
    margin-top: 2px !important;
    margin-bottom: 16px !important;
    padding: 8px !important;
  }

  .pulo-album-toolbar {
    padding-bottom: 8px !important;
    margin-bottom: 8px !important;
  }
}


.pulo-album-container {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

@media (min-width: 1025px) {
  .pulo-album-container {
    margin: 10px 12px 28px !important;
    width: calc(100% - 24px) !important;
    max-width: none !important;
  }
}


/* 讓相簿瀏覽區緊貼上方功能列且上下空間對稱 */
html.pulo-album-mode .list-wrapper {
  padding-top: calc(var(--header-height, 36px) + 1px) !important;
}

html.pulo-album-mode #pulo-album-root.pulo-album-container {
  margin-top: 0 !important;
  padding-top: 8px !important;
  padding-bottom: 8px !important;
}

html.pulo-album-mode .pulo-album-container .pulo-album-grid,
html.pulo-album-mode .pulo-album-container [class*="grid"],
html.pulo-album-mode .pulo-album-container [class*="equal"] {
  padding-top: 4px !important;
}

@media (max-width: 768px) {
  html.pulo-album-mode .list-wrapper {
    margin-top: 0 !important;
    padding-top: calc(var(--header-height, 68px) + 2px) !important;
  }

  html.pulo-album-mode #pulo-album-root.pulo-album-container {
    margin-top: 0 !important;
    padding-top: 12px !important;
    padding-bottom: 12px !important;
  }
}

html.pulo-album-mode footer,
html.pulo-album-mode [class*="bottom-bar"],
html.pulo-album-mode [class*="footer"],
body.pulo-album-mode footer,
body.pulo-album-mode [class*="bottom-bar"],
body.pulo-album-mode [class*="footer"] {
  display: none !important;
}

html.pulo-album-mode #pulo-album-root,
body.pulo-album-mode #pulo-album-root {
  padding-bottom: 16px;
}




html.pulo-album-mode .list-wrapper {
  padding-top: 0 !important;
}

html.pulo-album-mode #pulo-album-root.pulo-album-container {
  padding-top: 0 !important;
  margin-top: 0 !important;
}

html.pulo-album-mode .pulo-album-toolbar,
html.pulo-album-mode .pulo-album-controls {
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  min-height: 0 !important;
}

html.pulo-album-mode .pulo-album-grid {
  padding-top: 0 !important;
  margin-top: 0 !important;
}


/* 相簿模式隱藏上方功能列並收緊頂部留白 */
html.pulo-album-mode header {
  display: none !important;
}

html.pulo-album-mode .list-wrapper {
  padding-top: 0 !important;
}
