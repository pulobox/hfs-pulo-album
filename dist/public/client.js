// =========================================================================
// 【pulo-album（深色畫廊・工具列一鍵相簿檢視引擎）】
// =========================================================================
(function () {
  if (window.__puloAlbumActive) return;
  window.__puloAlbumActive = true;

  let cachedIsEn = null;

  function detectIsEn() {
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (htmlLang.startsWith('en')) {
      cachedIsEn = true;
      return true;
    }
    if (htmlLang.startsWith('zh')) {
      cachedIsEn = false;
      return false;
    }

    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (/lang|locale|i18n/i.test(k)) {
          const v = String(localStorage.getItem(k) || '').toLowerCase();
          if (v.startsWith('en')) {
            cachedIsEn = true;
            return true;
          }
          if (v.startsWith('zh')) {
            cachedIsEn = false;
            return false;
          }
        }
      }
    } catch (e) {}

    const nativeEls = Array.from(document.querySelectorAll('button, a, span, div')).filter(el => {
      if (el.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox')) return false;
      if (el.children && el.children.length > 0) return false;
      const t = (el.textContent || '').trim();
      return t.length > 0 && t.length <= 24;
    });

    const hasEn = nativeEls.some(el => /^(Select|Upload|Search|Options|Login|Logout)$/i.test((el.textContent || '').trim()));
    if (hasEn) {
      cachedIsEn = true;
      return true;
    }

    const hasZh = nativeEls.some(el => /^(選取|上傳|搜尋|選項|登入|登出)$/.test((el.textContent || '').trim()));
    if (hasZh) {
      cachedIsEn = false;
      return false;
    }

    if (cachedIsEn !== null) return cachedIsEn;
    cachedIsEn = !(navigator.language || '').toLowerCase().startsWith('zh');
    return cachedIsEn;
  }

  function getAlbumDict() {
    if (detectIsEn()) {
      return {
        toggleBtn: (n) => `Media (${n})`,
        listBtn: '📋 List',
        toggleTitleOn: 'Switch back to native file list',
        toggleTitleOff: 'Switch to dark gallery album view',
        statusDesktop: (n) => `🖼️ ${n} item${n === 1 ? '' : 's'} (Eye-care)`,
        statusMobile: (n) => `🖼️ ${n} item${n === 1 ? '' : 's'}`,
        filterAll: 'All',
        filterImage: 'Photos',
        filterVideo: 'Videos',
        layoutMasonry: 'Masonry',
        layoutSquare: 'Square',
        slideshow: 'Slideshow',
        secUnit: (s) => `${s}s`,
        secTitle: 'Slideshow interval in seconds',
        exitDesktop: 'Back to List',
        exitMobile: 'List',
        videoBadge: '🎬 Video',
        closeTitle: 'Close (ESC)',
        prevTitle: 'Previous (←)',
        nextTitle: 'Next (→)',
        prevAria: 'Previous',
        nextAria: 'Next',
        zoomIdleText: '🔍 1x · Swipe to switch',
        zoomIdleTitle: '1x original fit; swipe left/right to switch items',
        zoomActiveText: (f) => `🔍 ${f} · Drag to pan (tap for 1x swipe)`,
        zoomActiveTitle: 'Zoomed in; drag to pan details or click to reset to 1x',
        ssPlaying: (s) => `⏸ Pause (${s}s)`,
        ssPaused: (s) => `▶ Play (${s}s)`,
        download: 'Download',
        showFilmstrip: 'Show thumbnails',
        hideFilmstrip: 'Hide thumbnails'
      };
    }

    return {
      toggleBtn: (n) => `圖影 (${n})`,
      listBtn: '📋 列表',
      toggleTitleOn: '切換回原生檔案列表',
      toggleTitleOff: '一鍵切換為深色瀑布流相簿檢視',
      statusDesktop: (n) => `🖼️ 共 ${n} 個圖影項目（護眼模式）`,
      statusMobile: (n) => `🖼️ 共 ${n} 項（護眼模式）`,
      filterAll: '圖影',
      filterImage: '圖片',
      filterVideo: '影片',
      layoutMasonry: '瀑布流',
      layoutSquare: '等比方格',
      slideshow: '幻燈片',
      secUnit: (s) => `${s}秒`,
      secTitle: '幻燈片播放間隔秒數',
      exitDesktop: '返回列表',
      exitMobile: '列表',
      videoBadge: '🎬 影片',
      closeTitle: '關閉 (ESC)',
      prevTitle: '上一張 (←)',
      nextTitle: '下一張 (→)',
      prevAria: '上一張',
      nextAria: '下一張',
      zoomIdleText: '🔍 1x · 左右滑動切圖',
      zoomIdleTitle: '目前為 1x 原圖比例，可左右滑動切換上下一張',
      zoomActiveText: (f) => `🔍 ${f} · 拖曳看細節（點此回 1x 切圖）`,
      zoomActiveTitle: '目前處於縮放狀態，拖曳可平移看細節；點擊回到 1x 後可左右切圖',
      ssPlaying: (s) => `⏸ 暫停 (${s}s)`,
      ssPaused: (s) => `▶ 播放 (${s}s)`,
      download: '下載原圖',
      showFilmstrip: '顯示預覽小圖列',
      hideFilmstrip: '隱藏預覽小圖列'
    };
  }

  const VID_EXT_REGEX = /\.(mp4|webm|mov|m4v|ogv|ogg|mkv|avi|wmv|3gp|mts|m2ts)(\?.*)?$/i;
  const MEDIA_EXT_REGEX = /\.(webp|jpe?g|png|gif|avif|bmp|svg|jfif|ico|heic|heif|mp4|webm|mov|m4v|ogv|ogg|mkv|avi|wmv|3gp|mts|m2ts)(\?.*)?$/i;
  const MEDIA_TEXT_REGEX = /\.(webp|jpe?g|png|gif|avif|bmp|svg|jfif|ico|heic|heif|mp4|webm|mov|m4v|ogv|ogg|mkv|avi|wmv|3gp|mts|m2ts)\b/i;

  function detectMediaType(nameOrPath) {
    return VID_EXT_REGEX.test(nameOrPath || '') ? 'video' : 'image';
  }

  function isNativeSelectionActive() {
    if (window.__puloManualSelectionMode) return true;

    if (
      document.querySelector(
        '.list-wrapper.selecting, .list-wrapper.selection-mode, ul.dir.selecting, ul.dir.selection-mode, .pulo-selection-mode, #filter-bar.pulo-selection-filter-active'
      )
    ) {
      return true;
    }

    const selectBtn = document.getElementById('select-button');
    if (
      selectBtn &&
      (selectBtn.getAttribute('aria-pressed') === 'true' ||
        selectBtn.classList.contains('toggled') ||
        selectBtn.classList.contains('active') ||
        selectBtn.classList.contains('selected'))
    ) {
      return true;
    }

    const checkboxes = Array.from(document.querySelectorAll('ul.dir > li input[type="checkbox"]'));
    if (checkboxes.some(cb => cb && cb.checked)) return true;

    return checkboxes.some(cb => {
      if (!cb || !cb.isConnected) return false;
      const rect = cb.getBoundingClientRect();
      const style = window.getComputedStyle(cb);
      return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity || '1') > 0;
    });
  }

  let autoFullscreenByAlbum = false;

  function getFullscreenElement() {
    return document.fullscreenElement
      || document.webkitFullscreenElement
      || document.mozFullScreenElement
      || document.msFullscreenElement
      || null;
  }

  function enterAlbumFullscreen() {
    try {
      if (getFullscreenElement()) return;
      if (navigator.userActivation && navigator.userActivation.isActive === false) return;
      const el = document.documentElement;
      const req = el.requestFullscreen
        || el.webkitRequestFullscreen
        || el.mozRequestFullScreen
        || el.msRequestFullscreen;
      if (typeof req !== 'function') return;

      autoFullscreenByAlbum = true;
      const res = req.call(el);
      if (res && typeof res.then === 'function') {
        res.then(
          () => { autoFullscreenByAlbum = Boolean(getFullscreenElement()); },
          () => { autoFullscreenByAlbum = false; }
        );
      }
    } catch (e) {
      autoFullscreenByAlbum = false;
    }
  }

  function exitAlbumFullscreenIfAuto() {
    try {
      const fsEl = getFullscreenElement();
      if (fsEl) {
        const ext = document.exitFullscreen
          || document.webkitExitFullscreen
          || document.mozCancelFullScreen
          || document.msExitFullscreen;
        if (typeof ext === 'function') {
          const res = ext.call(document);
          if (res && typeof res.catch === 'function') {
            res.catch(() => {});
          }
        }
      }
    } catch (e) {}
    autoFullscreenByAlbum = false;
  }

  function onFullscreenChange() {
    const fsNow = getFullscreenElement();
    if (!fsNow) {
      const wasAutoAlbumFs = autoFullscreenByAlbum;
      autoFullscreenByAlbum = false;
      const lbOpen = (lightboxIndex !== -1) || Boolean(document.getElementById('pulo-lightbox'));
      if (lbOpen) {
        closeLightbox();
        if (isAlbumMode && currentImages.length > 0) {
          renderAlbumView();
          syncMenuButton();
        }
        return;
      }
      if (wasAutoAlbumFs && isAlbumMode && !lbOpen) {
        exitAlbumImmediately();
        syncMenuButton();
      }
    }
  }
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);

  let puloHistoryDepth = 0;
  let ignoreNextPopstate = false;

  function getCurRouteKey() {
    return location.pathname + location.search;
  }

  function pushAlbumLayerState() {
    puloHistoryDepth = 0;
  }

  function pushLightboxLayerState() {
    puloHistoryDepth = 0;
  }

  function popHistorySilently() {
    puloHistoryDepth = 0;
  }

  let filmstripCollapsed = false;

  function hideLightboxDomOnly() {
    stopSlideshowTimer();
    isSlideshowMode = false;
    slideshowPlaying = false;
    filmstripCollapsed = false;
    lightboxIndex = -1;
    lbScale = 1;
    lbPanX = 0;
    lbPanY = 0;
    lbSyncTransform = null;
    unlockBackgroundScroll();
    const lb = document.getElementById('pulo-lightbox');
    if (lb) {
      const v = lb.querySelector('.pulo-lightbox-video');
      if (v) {
        try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
      }
      lb.remove();
    }
  }

  let isAlbumMode = false;
  let openedDirectFromNative = false;
  let layoutStyle = 'masonry';
  let mediaFilter = 'all';
  let currentImages = [];

  function getFilteredMediaList() {
    if (!Array.isArray(currentImages)) return [];
    if (mediaFilter === 'image') return currentImages.filter(item => item && item.type !== 'video');
    if (mediaFilter === 'video') return currentImages.filter(item => item && item.type === 'video');
    return currentImages;
  }
  let lightboxIndex = -1;
  let lastPath = location.pathname + location.search;
  let cachedFolderPath = location.pathname + location.search;
  let cachedFolderImages = [];
  let activeObserver = null;
  let loadQueue = [];
  let inFlightCount = 0;

  let lbScale = 1;
  let lbPanX = 0;
  let lbPanY = 0;
  let lbSyncTransform = null;
  const SS_SEC_STORAGE_KEY = 'pulo_album_ss_sec';
  function loadSavedSlideshowSec() {
    try {
      const v = Number(localStorage.getItem(SS_SEC_STORAGE_KEY));
      if ([2, 3, 5, 8, 10].includes(v)) return v;
    } catch (e) {}
    return 3;
  }
  function saveSlideshowSec(sec) {
    try {
      localStorage.setItem(SS_SEC_STORAGE_KEY, String(sec));
    } catch (e) {}
  }

  let isSlideshowMode = false;
  let slideshowPlaying = false;
  let slideshowIntervalSec = loadSavedSlideshowSec();
  let slideshowTimer = null;

  function isNarrowDevice() {
    return (window.innerWidth || 1280) <= 768;
  }

  function getMaxConcurrent() {
    return isNarrowDevice() ? 2 : 6;
  }

  function resetLoadPipeline() {
    if (activeObserver) {
      activeObserver.disconnect();
      activeObserver = null;
    }
    loadQueue = [];
    inFlightCount = 0;
  }

  function pumpLoadQueue() {
    const limit = getMaxConcurrent();
    while (inFlightCount < limit && loadQueue.length > 0) {
      const img = loadQueue.shift();
      if (!img || !img.isConnected || img.dataset.loaded === '1') continue;
      const realSrc = img.dataset.src;
      if (!realSrc) continue;

      img.dataset.loaded = '1';
      inFlightCount++;

      const done = () => {
        inFlightCount = Math.max(0, inFlightCount - 1);
        img.classList.add('is-ready');
        pumpLoadQueue();
      };

      img.onload = done;
      img.onerror = done;
      img.src = realSrc;
    }
  }

  function enqueueImageLoad(img, highPriority) {
    if (!img || img.dataset.queued === '1' || img.dataset.loaded === '1') return;
    img.dataset.queued = '1';
    if (highPriority) {
      loadQueue.unshift(img);
    } else {
      loadQueue.push(img);
    }
    pumpLoadQueue();
  }

  function setupProgressiveImages(containerEl) {
    resetLoadPipeline();
    const imgs = Array.from(containerEl.querySelectorAll('img.pulo-album-thumb[data-src]'));
    if (imgs.length === 0) return;

    const initialBatch = isNarrowDevice() ? 4 : 12;
    imgs.slice(0, initialBatch).forEach((img, idx) => {
      img.setAttribute('fetchpriority', idx < 2 ? 'high' : 'auto');
      enqueueImageLoad(img, true);
    });

    const rest = imgs.slice(initialBatch);
    if (rest.length === 0) return;

    if ('IntersectionObserver' in window) {
      activeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const targetImg = entry.target;
            activeObserver.unobserve(targetImg);
            enqueueImageLoad(targetImg, false);
          }
        });
      }, {
        rootMargin: isNarrowDevice() ? '280px 0px' : '600px 0px',
        threshold: 0.01
      });

      rest.forEach(img => activeObserver.observe(img));
    } else {
      rest.forEach(img => enqueueImageLoad(img, false));
    }
  }

  function getCfg() {
    const base = (window.HFS && typeof window.HFS.getPluginConfig === 'function')
      ? (window.HFS.getPluginConfig() || {})
      : {};
    return {
      minImagesToShow: Number(base.minImagesToShow) || 1,
      desktopCols: Number(base.desktopCols) || 4,
      tabletCols: Number(base.tabletCols) || 3,
      tvCols: Number(base.tvCols) || 6,
      mobileCols: Number(base.mobileCols) || 2,
      imageBrightness: Number(base.imageBrightness) || 0.9
    };
  }

  function resolveCols() {
    const cfg = getCfg();
    const w = window.innerWidth || 1280;
    if (w <= 768) return Math.max(1, cfg.mobileCols);
    if (w <= 1024) return Math.max(1, cfg.tabletCols);
    if (w >= 1600) return Math.max(4, cfg.tvCols);
    return Math.max(3, cfg.desktopCols);
  }

  function applyVisualVars() {
    const cfg = getCfg();
    document.documentElement.style.setProperty('--pulo-album-cols', String(resolveCols()));
    document.documentElement.style.setProperty('--pulo-album-brightness', String(cfg.imageBrightness));
  }

  function buildFileUrl(fileName) {
    const baseDir = location.pathname.endsWith('/') ? location.pathname : (location.pathname + '/');
    return new URL(encodeURIComponent(fileName), location.origin + baseDir).href;
  }

  function exitAlbumImmediately() {
    puloHistoryDepth = 0;
    isAlbumMode = false;
    layoutStyle = 'masonry';
    mediaFilter = 'all';
    resetLoadPipeline();
    closeLightbox();
    exitAlbumFullscreenIfAuto();
    document.documentElement.classList.remove('pulo-album-mode');
    document.querySelectorAll('.pulo-album-hidden-native').forEach(el => {
      el.classList.remove('pulo-album-hidden-native');
      el.style.removeProperty('display');
    });
    const albumRoot = document.getElementById('pulo-album-root');
    if (albumRoot) albumRoot.remove();
  }

  function onRouteChanged() {
    const cur = location.pathname + location.search;
    if (cur === lastPath && cur === cachedFolderPath) return;
    lastPath = cur;
    cachedFolderPath = cur;
    cachedFolderImages = [];
    currentImages = [];
    exitAlbumImmediately();
    syncMenuButton();
    setTimeout(syncMenuButton, 200);
    setTimeout(syncMenuButton, 600);
  }

  function collectCurrentFolderImages() {
    const root = document.querySelector('#root, main, .app') || document.body;
    const seen = new Set();
    const list = [];

    const anchors = Array.from(root.querySelectorAll('a[href]'));
    for (const a of anchors) {
      if (a.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox, header, nav')) continue;
      const href = a.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('javascript:')) continue;

      let absUrl = '';
      try {
        absUrl = new URL(href, location.origin).href;
      } catch (e) {
        continue;
      }

      const cleanPath = decodeURIComponent(absUrl.split('?')[0]);
      if (!MEDIA_EXT_REGEX.test(cleanPath)) continue;
      if (seen.has(absUrl)) continue;
      seen.add(absUrl);

      const rawName = cleanPath.split('/').pop() || 'media';
      list.push({ url: absUrl, name: rawName, type: detectMediaType(cleanPath) });
    }

    if (list.length === 0) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const parentEl = node.parentElement;
        if (!parentEl || parentEl.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox, header, nav')) continue;
        const txt = (node.nodeValue || '').trim();
        if (!txt || txt.length > 260) continue;
        const match = txt.match(/([^\s/\\:*?"<>|]+\.(?:webp|jpe?g|png|gif|avif|bmp|svg|jfif|ico|heic|heif|mp4|webm|mov|m4v|ogv|ogg|mkv|avi|wmv|3gp|mts|m2ts))/i);
        if (match) {
          const fileName = match[1];
          const url = buildFileUrl(fileName);
          if (!seen.has(url)) {
            seen.add(url);
            list.push({ url, name: fileName, type: detectMediaType(fileName) });
          }
        }
      }
    }

    return list;
  }

  function getImagesForCurrentFolder() {
    const curPath = location.pathname + location.search;
    if (curPath !== cachedFolderPath) {
      cachedFolderPath = curPath;
      cachedFolderImages = [];
      exitAlbumImmediately();
    }
    const fresh = collectCurrentFolderImages();
    if (fresh.length > 0) {
      cachedFolderImages = fresh;
    } else if (!isAlbumMode) {
      cachedFolderImages = [];
    }
    return cachedFolderImages;
  }

  function findNativeListContainer() {
    const root = document.querySelector('#root, main, .app') || document.body;
    const group = document.getElementById('pulo-album-menubar-group');
    const albumRoot = document.getElementById('pulo-album-root');

    const dirUl = Array.from(root.querySelectorAll('ul.dir')).find(ul => {
      if (ul.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox')) return false;
      if ((group && ul.contains(group)) || (albumRoot && ul.contains(albumRoot))) return false;
      return true;
    });
    if (dirUl) return dirUl;

    const firstImgLink = Array.from(root.querySelectorAll('a[href]')).find(a => {
      if (a.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox, header, nav')) return false;
      const href = a.getAttribute('href') || '';
      return MEDIA_EXT_REGEX.test(decodeURIComponent(href.split('?')[0]));
    });

    let startEl = firstImgLink;
    if (!startEl) {
      startEl = Array.from(root.querySelectorAll('*')).find(el => {
        if (el.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox, header, nav')) return false;
        const t = (el.textContent || '').trim();
        return t.length > 0 && t.length < 180 && MEDIA_TEXT_REGEX.test(t);
      });
    }
    if (!startEl) return null;

    let curr = startEl.parentElement;
    while (curr && curr !== root && curr !== document.body) {
      if ((group && curr.contains(group)) || (albumRoot && curr.contains(albumRoot))) {
        curr = curr.parentElement;
        continue;
      }
      if (curr.children && curr.children.length >= 3) {
        return curr;
      }
      curr = curr.parentElement;
    }
    return null;
  }

  function preloadNeighbors(idx) {
    const viewList = getFilteredMediaList();
    if (!Array.isArray(viewList) || viewList.length <= 1) return;
    const n = viewList.length;
    const targets = isNarrowDevice()
      ? [(idx + 1) % n]
      : [(idx - 1 + n) % n, (idx + 1) % n];

    targets.forEach(targetIdx => {
      const entry = viewList[targetIdx];
      if (!entry || !entry.url || entry.type === 'video') return;
      const img = new Image();
      img.decoding = 'async';
      img.src = entry.url;
    });
  }

  function unlockBackgroundScroll() {
    document.documentElement.classList.remove('pulo-lightbox-open');
    document.body.classList.remove('pulo-lightbox-open');
    document.documentElement.style.removeProperty('overflow');
    document.body.style.removeProperty('overflow');
  }

  function lockBackgroundScroll() {
    document.documentElement.classList.add('pulo-lightbox-open');
    document.body.classList.add('pulo-lightbox-open');
    document.documentElement.style.setProperty('overflow', 'hidden', 'important');
    document.body.style.setProperty('overflow', 'hidden', 'important');
  }

  function stopSlideshowTimer() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
  }

  function updateSlideshowControlUI() {
    const dict = getAlbumDict();
    const lb = document.getElementById('pulo-lightbox');
    if (!lb) return;
    const playBtn = lb.querySelector('.pulo-lb-ss-toggle');
    if (playBtn) {
      playBtn.textContent = slideshowPlaying
        ? dict.ssPlaying(slideshowIntervalSec)
        : dict.ssPaused(slideshowIntervalSec);
    }
  }

  function startSlideshowTimer() {
    stopSlideshowTimer();
    const viewList = getFilteredMediaList();
    if (!isSlideshowMode || !slideshowPlaying || viewList.length <= 1) return;
    const curItem = viewList[lightboxIndex];
    if (curItem && curItem.type === 'video') {
      return;
    }
    slideshowTimer = setInterval(() => {
      const liveList = getFilteredMediaList();
      if (!isSlideshowMode || !slideshowPlaying || lightboxIndex === -1 || liveList.length <= 1) {
        stopSlideshowTimer();
        return;
      }
      const nextIdx = (lightboxIndex + 1) % liveList.length;
      openLightbox(nextIdx, true);
      startSlideshowTimer();
    }, slideshowIntervalSec * 1000);
  }

  function closeLightbox() {
    hideLightboxDomOnly();
    openedDirectFromNative = false;
    if (isAlbumMode && currentImages.length > 0 && !document.getElementById('pulo-album-root')) {
      renderAlbumView();
    }
  }

  function ensureZoomBadgeStyle() {
    if (document.getElementById('pulo-lb-badge-style')) return;
    const style = document.createElement('style');
    style.id = 'pulo-lb-badge-style';
    style.textContent = `
      #pulo-lightbox .pulo-lightbox-nav {
        position: fixed !important;
        top: 50% !important;
        transform: translateY(-50%) !important;
      }
      #pulo-lightbox .pulo-lightbox-close {
        position: fixed !important;
        top: 16px !important;
        right: 18px !important;
      }
      #pulo-album-root .pulo-album-chip-btn,
      #pulo-album-root .pulo-album-chip-btn:link,
      #pulo-album-root .pulo-album-chip-btn:visited,
      #pulo-lightbox .pulo-album-chip-btn,
      #pulo-lightbox .pulo-album-chip-btn:link,
      #pulo-lightbox .pulo-album-chip-btn:visited {
        color: #f8fafc !important;
        -webkit-text-fill-color: #f8fafc !important;
      }
      #pulo-lightbox .pulo-lb-zoom-badge,
      #pulo-lightbox .pulo-lb-zoom-badge:link,
      #pulo-lightbox .pulo-lb-zoom-badge:visited {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        background-color: rgba(30, 34, 42, 0.88) !important;
        border-color: rgba(255, 255, 255, 0.24) !important;
        white-space: nowrap !important;
        flex-shrink: 0 !important;
      }
      #pulo-lightbox .pulo-lb-zoom-badge.is-zoomed {
        color: #fff3d6 !important;
        -webkit-text-fill-color: #fff3d6 !important;
        background-color: rgba(180, 83, 9, 0.92) !important;
        border-color: rgba(251, 191, 36, 0.65) !important;
      }
      @media (max-width: 768px) {
        #pulo-lightbox .pulo-lightbox-bar {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          width: min(94vw, 520px) !important;
          max-width: 94vw !important;
          gap: 10px !important;
          padding: 8px 12px !important;
          border-radius: 14px !important;
        }
        #pulo-lightbox .pulo-lb-meta {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          justify-content: center !important;
          gap: 3px !important;
          flex: 1 1 auto !important;
          min-width: 0 !important;
        }
        #pulo-lightbox .pulo-lb-counter {
          display: inline-block !important;
          line-height: 1.15 !important;
          font-size: 10px !important;
          font-weight: 600 !important;
          letter-spacing: 0.03em !important;
          color: #93c5fd !important;
        }
        #pulo-lightbox .pulo-lb-name {
          display: block !important;
          width: 100% !important;
          max-width: 46vw !important;
          line-height: 1.25 !important;
          font-size: 11px !important;
          font-weight: 500 !important;
          color: #f8fafc !important;
          white-space: nowrap !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
        }
        #pulo-lightbox .pulo-lb-actions {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: flex-end !important;
          gap: 6px !important;
          flex: 0 0 auto !important;
        }
        #pulo-lightbox .pulo-lb-zoom-badge,
        #pulo-lightbox .pulo-lb-zoom-badge.is-zoomed {
          font-size: 10px !important;
          padding: 4px 8px !important;
          line-height: 1.2 !important;
          max-width: 42vw !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
        }
      }
      #pulo-lightbox .pulo-lb-zoom-badge:hover,
      #pulo-lightbox .pulo-lb-zoom-badge:focus,
      #pulo-lightbox .pulo-lb-zoom-badge:active {
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        background-color: rgba(217, 119, 6, 0.96) !important;
        border-color: rgba(255, 255, 255, 0.45) !important;
      }
      #pulo-album-root select.pulo-album-ss-sec,
      #pulo-lightbox select.pulo-lb-ss-sec {
        width: auto !important;
        min-width: unset !important;
        flex: 0 0 auto !important;
        padding-left: 10px !important;
        padding-right: 24px !important;
        white-space: nowrap !important;
        cursor: pointer !important;
        color: #f8fafc !important;
        -webkit-text-fill-color: #f8fafc !important;
      }
      #pulo-lightbox .pulo-lightbox-img.is-hidden-media {
        display: none !important;
      }
      #pulo-lightbox .pulo-lightbox-video {
        display: none !important;
        max-width: 92vw !important;
        max-height: calc(100dvh - 140px) !important;
        border-radius: 10px !important;
      }
      #pulo-lightbox .pulo-lightbox-video.is-active-media {
        display: block !important;
      }
    `;
    document.head.appendChild(style);
  }

  function syncLightboxZoomLayer(imgEl, scaleVal) {
    const lb = document.getElementById('pulo-lightbox');
    if (!lb) return;
    const isZoomed = (Number(scaleVal) || 1) > 1.001;
    lb.classList.toggle('is-zoomed', isZoomed);
    if (imgEl) {
      imgEl.style.zIndex = '2';
    }
  }

  function updateZoomIndicator(scaleVal) {
    const dict = getAlbumDict();
    const lb = document.getElementById('pulo-lightbox');
    if (!lb) return;
    const badge = lb.querySelector('.pulo-lb-zoom-badge');
    if (!badge) return;

    const s = Number(scaleVal) || 1;
    const isZoomed = Math.abs(s - 1) > 0.001;
    const formatted = `${s.toFixed(2).replace(/\.?0+$/, '')}x`;

    if (isZoomed) {
      badge.textContent = dict.zoomActiveText(formatted);
      badge.title = dict.zoomActiveTitle;
      badge.classList.add('is-zoomed');
      badge.style.cursor = 'pointer';
    } else {
      badge.textContent = dict.zoomIdleText;
      badge.title = dict.zoomIdleTitle;
      badge.classList.remove('is-zoomed');
      badge.style.cursor = 'default';
    }
  }

  function resetLightboxZoom(imgEl) {
    lbScale = 1;
    lbPanX = 0;
    lbPanY = 0;
    if (imgEl) {
      imgEl.dataset.lbScale = '1';
      imgEl.dataset.lbPanX = '0';
      imgEl.dataset.lbPanY = '0';
      imgEl.dataset.lbHasZoomed = '0';
      imgEl.style.transition = '';
      imgEl.style.transform = '';
      imgEl.style.opacity = '';
      imgEl.style.cursor = 'grab';
    }
    syncLightboxZoomLayer(imgEl, 1);
    updateZoomIndicator(1);
  }

  function clampPanBounds(imgEl) {
    if (!imgEl || lbScale <= 1) {
      lbPanX = 0;
      lbPanY = 0;
      return;
    }
    const rect = imgEl.getBoundingClientRect();
    const baseW = rect.width / lbScale;
    const baseH = rect.height / lbScale;
    const maxPanX = Math.max(80, (baseW * lbScale - window.innerWidth) * 0.5 + 80);
    const maxPanY = Math.max(80, (baseH * lbScale - window.innerHeight) * 0.5 + 80);
    lbPanX = Math.max(-maxPanX, Math.min(maxPanX, lbPanX));
    lbPanY = Math.max(-maxPanY, Math.min(maxPanY, lbPanY));
  }

  function applyZoomTransformToElement(imgEl, withTransition) {
    if (!imgEl) return;
    const scaleVal = Number(imgEl.dataset.lbScale) || 1;
    const panXVal = Number(imgEl.dataset.lbPanX) || 0;
    const panYVal = Number(imgEl.dataset.lbPanY) || 0;

    imgEl.style.transition = withTransition ? 'transform 0.14s ease-out, opacity 0.15s ease' : 'none';
    if (Math.abs(scaleVal - 1) <= 0.001) {
      imgEl.dataset.lbScale = '1';
      imgEl.dataset.lbPanX = '0';
      imgEl.dataset.lbPanY = '0';
      lbScale = 1;
      lbPanX = 0;
      lbPanY = 0;
      imgEl.style.transform = '';
      imgEl.style.cursor = 'grab';
      syncLightboxZoomLayer(imgEl, 1);
      updateZoomIndicator(1);
    } else {
      lbScale = scaleVal;
      lbPanX = panXVal;
      lbPanY = panYVal;
      clampPanBounds(imgEl);
      imgEl.dataset.lbPanX = String(lbPanX);
      imgEl.dataset.lbPanY = String(lbPanY);
      imgEl.style.transform = `translate3d(${lbPanX}px, ${lbPanY}px, 0) scale(${lbScale})`;
      imgEl.style.cursor = 'grab';
      syncLightboxZoomLayer(imgEl, lbScale);
      updateZoomIndicator(lbScale);
    }
  }

  function getTouchDistance(t1, t2) {
    const dx = t2.clientX - t1.clientX;
    const dy = t2.clientY - t1.clientY;
    return Math.hypot(dx, dy);
  }

  function getTouchMidpoint(t1, t2) {
    return {
      x: (t1.clientX + t2.clientX) * 0.5,
      y: (t1.clientY + t2.clientY) * 0.5
    };
  }

  function bindLightboxGestures(lb, imgEl) {
    const SWIPE_THRESHOLD = 45;
    const MIN_SCALE = 0.5;
    const MAX_SCALE = 4;

    lb.style.touchAction = 'none';
    imgEl.style.touchAction = 'none';

    let isDragging = false;
    let isPinching = false;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchStartPanX = 0;
    let pinchStartPanY = 0;
    let pinchStartMid = { x: 0, y: 0 };

    let startX = 0;
    let startY = 0;
    let startPanX = 0;
    let startPanY = 0;
    let deltaX = 0;
    let deltaY = 0;
    let suppressNextClick = false;

    imgEl.dataset.lbScale = '1';
    imgEl.dataset.lbPanX = '0';
    imgEl.dataset.lbPanY = '0';
    imgEl.dataset.lbHasZoomed = '0';

    lbSyncTransform = (withTransition) => applyZoomTransformToElement(imgEl, withTransition);

    function resetSwipePreview() {
      imgEl.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
      imgEl.style.transform = '';
      imgEl.style.opacity = '';
      setTimeout(() => {
        if (!isDragging && !isPinching && (Number(imgEl.dataset.lbScale) || 1) <= 1) {
          imgEl.style.transition = '';
        }
      }, 210);
    }

    function beginSingleGesture(clientX, clientY) {
      isDragging = true;
      isPinching = false;
      startX = clientX;
      startY = clientY;
      startPanX = Number(imgEl.dataset.lbPanX) || 0;
      startPanY = Number(imgEl.dataset.lbPanY) || 0;
      deltaX = 0;
      deltaY = 0;
      imgEl.style.transition = 'none';
      if ((Number(imgEl.dataset.lbScale) || 1) > 1) imgEl.style.cursor = 'grabbing';
    }

    function beginPinchGesture(t1, t2) {
      isDragging = false;
      isPinching = true;
      pinchStartDist = Math.max(10, getTouchDistance(t1, t2));
      pinchStartScale = Number(imgEl.dataset.lbScale) || 1;
      pinchStartPanX = Number(imgEl.dataset.lbPanX) || 0;
      pinchStartPanY = Number(imgEl.dataset.lbPanY) || 0;
      pinchStartMid = getTouchMidpoint(t1, t2);
      imgEl.style.transition = 'none';
    }

    function moveSingleGesture(clientX, clientY) {
      if (!isDragging || isPinching) return;
      deltaX = clientX - startX;
      deltaY = clientY - startY;

      const curScale = Number(imgEl.dataset.lbScale) || 1;
      if (Math.abs(curScale - 1) > 0.001) {
        imgEl.dataset.lbPanX = String(startPanX + deltaX);
        imgEl.dataset.lbPanY = String(startPanY + deltaY);
        applyZoomTransformToElement(imgEl, false);
        imgEl.style.cursor = 'grabbing';
        return;
      }

      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 4) {
        const clampedX = Math.max(-150, Math.min(150, deltaX * 0.45));
        const rotateDeg = clampedX * 0.03;
        imgEl.style.transform = `translate3d(${clampedX}px, 0, 0) rotate(${rotateDeg}deg)`;
      }
    }

    function movePinchGesture(t1, t2) {
      if (!isPinching) return;
      const dist = Math.max(10, getTouchDistance(t1, t2));
      const mid = getTouchMidpoint(t1, t2);
      const rawFactor = dist / pinchStartDist;

      let nextScale = Number((pinchStartScale * rawFactor).toFixed(3));
      nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, nextScale));

      if (Math.abs(nextScale - 1) > 0.001) {
        imgEl.dataset.lbHasZoomed = '1';
      }

      if (Math.abs(nextScale - 1) <= 0.001) {
        imgEl.dataset.lbScale = '1';
        imgEl.dataset.lbPanX = '0';
        imgEl.dataset.lbPanY = '0';
      } else {
        const scaleRatio = pinchStartScale > 0 ? (nextScale / pinchStartScale) : 1;
        const midDeltaX = mid.x - pinchStartMid.x;
        const midDeltaY = mid.y - pinchStartMid.y;
        imgEl.dataset.lbScale = String(nextScale);
        imgEl.dataset.lbPanX = String(pinchStartPanX * scaleRatio + midDeltaX);
        imgEl.dataset.lbPanY = String(pinchStartPanY * scaleRatio + midDeltaY);
      }

      applyZoomTransformToElement(imgEl, false);
      suppressNextClick = true;
    }

    function endSingleGesture() {
      if (!isDragging) return;
      isDragging = false;

      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);
      const curScale = Number(imgEl.dataset.lbScale) || 1;

      if (Math.abs(curScale - 1) > 0.001) {
        if (absX > 6 || absY > 6) {
          suppressNextClick = true;
          setTimeout(() => { suppressNextClick = false; }, 150);
        }
        applyZoomTransformToElement(imgEl, true);
        return;
      }

      resetSwipePreview();

      const swipeList = getFilteredMediaList();
      if (absX >= SWIPE_THRESHOLD && absX > absY * 1.1 && swipeList.length > 1) {
        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 150);
        if (deltaX < 0) {
          openLightbox((lightboxIndex + 1) % swipeList.length);
        } else {
          openLightbox((lightboxIndex - 1 + swipeList.length) % swipeList.length);
        }
      }
    }

    lb.addEventListener('mousedown', (e) => {
      if (isSlideshowMode) return;
      if (e.button !== 0) return;
      if (e.target.closest('.pulo-lightbox-nav, .pulo-lightbox-close, .pulo-lightbox-bar, .pulo-lightbox-filmstrip, .pulo-filmstrip-toggle-btn')) return;
      e.preventDefault();
      beginSingleGesture(e.clientX, e.clientY);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSingleGesture(e.clientX, e.clientY);
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      endSingleGesture();
    });

    lb.addEventListener('touchstart', (e) => {
      if (isSlideshowMode) return;
      if (e.target.closest('.pulo-lightbox-nav, .pulo-lightbox-close, .pulo-lightbox-bar, .pulo-lightbox-filmstrip, .pulo-filmstrip-toggle-btn')) return;
      if (!e.touches) return;

      if (e.touches.length >= 2) {
        e.preventDefault();
        beginPinchGesture(e.touches[0], e.touches[1]);
      } else if (e.touches.length === 1) {
        const touch = e.touches[0];
        beginSingleGesture(touch.clientX, touch.clientY);
      }
    }, { passive: false });

    lb.addEventListener('touchmove', (e) => {
      if (e.target.closest('.pulo-lightbox-nav, .pulo-lightbox-close, .pulo-lightbox-bar, .pulo-lightbox-filmstrip, .pulo-filmstrip-toggle-btn')) return;
      if (!e.touches) return;

      if (e.touches.length >= 2) {
        e.preventDefault();
        if (!isPinching) {
          beginPinchGesture(e.touches[0], e.touches[1]);
        }
        movePinchGesture(e.touches[0], e.touches[1]);
      } else if (e.touches.length === 1 && !isPinching && isDragging) {
        const touch = e.touches[0];
        moveSingleGesture(touch.clientX, touch.clientY);
      }
    }, { passive: false });

    lb.addEventListener('touchend', (e) => {
      if (!e.touches) return;

      if (isPinching) {
        if (e.touches.length >= 2) {
          beginPinchGesture(e.touches[0], e.touches[1]);
        } else if (e.touches.length === 1) {
          isPinching = false;
          applyZoomTransformToElement(imgEl, true);
          const touch = e.touches[0];
          beginSingleGesture(touch.clientX, touch.clientY);
          suppressNextClick = true;
          setTimeout(() => { suppressNextClick = false; }, 180);
        } else {
          isPinching = false;
          applyZoomTransformToElement(imgEl, true);
          suppressNextClick = true;
          setTimeout(() => { suppressNextClick = false; }, 180);
        }
        return;
      }

      if (isDragging && e.touches.length === 0) {
        endSingleGesture();
      }
    }, { passive: true });

    lb.addEventListener('touchcancel', () => {
      isDragging = false;
      isPinching = false;
      if ((Number(imgEl.dataset.lbScale) || 1) > 1) {
        applyZoomTransformToElement(imgEl, true);
      } else {
        resetSwipePreview();
      }
    }, { passive: true });

    lb.addEventListener('click', (e) => {
      if (suppressNextClick) {
        suppressNextClick = false;
        return;
      }
      if (e.target === lb) closeLightbox();
    });
  }

  window.addEventListener('wheel', (e) => {
    const lb = document.getElementById('pulo-lightbox');
    if (!lb || !lb.isConnected || isSlideshowMode) return;
    if (e.target && e.target.closest && e.target.closest('.pulo-lightbox-filmstrip, .pulo-filmstrip-toggle-btn')) return;
    const curItem = getFilteredMediaList()[lightboxIndex];
    if (!curItem || curItem.type === 'video') return;
    const imgEl = lb.querySelector('.pulo-lightbox-img');
    if (!imgEl || imgEl.style.display === 'none') return;

    e.preventDefault();
    e.stopPropagation();

    const dy = e.deltaY || (e.wheelDelta ? -e.wheelDelta : 0) || 0;
    if (dy === 0) return;

    const MIN_SCALE = 0.5;
    const MAX_SCALE = 4;
    let curScale = Number(imgEl.dataset.lbScale) || 1;
    let curPanX = Number(imgEl.dataset.lbPanX) || 0;
    let curPanY = Number(imgEl.dataset.lbPanY) || 0;

    if (dy < 0) {
      const nextScale = Math.min(MAX_SCALE, Number((curScale + 0.25).toFixed(2)));
      if (nextScale > curScale) {
        const ratio = nextScale / curScale;
        curScale = nextScale;
        curPanX *= ratio;
        curPanY *= ratio;
        if (curScale > 1.001) {
          imgEl.dataset.lbHasZoomed = '1';
        }
        imgEl.dataset.lbScale = String(curScale);
        imgEl.dataset.lbPanX = String(curPanX);
        imgEl.dataset.lbPanY = String(curPanY);
        applyZoomTransformToElement(imgEl, true);
      }
    } else if (dy > 0 && curScale > MIN_SCALE + 0.001) {
      const nextScale = Math.max(MIN_SCALE, Number((curScale - 0.25).toFixed(2)));
      if (Math.abs(nextScale - 1) <= 0.001) {
        imgEl.dataset.lbScale = '1';
        imgEl.dataset.lbPanX = '0';
        imgEl.dataset.lbPanY = '0';
      } else {
        const ratio = nextScale / curScale;
        imgEl.dataset.lbScale = String(nextScale);
        imgEl.dataset.lbPanX = String(curPanX * ratio);
        imgEl.dataset.lbPanY = String(curPanY * ratio);
      }
      applyZoomTransformToElement(imgEl, true);
    }
  }, { passive: false, capture: true });

  function renderSecOptionsHtml(dict, selectedSec) {
    return [2, 3, 5, 8, 10]
      .map(s => `<option value="${s}" ${selectedSec === s ? 'selected' : ''}>${dict.secUnit(s)}</option>`)
      .join('');
  }

  function bindLightboxSecSelect(lb, secEl) {
    if (!lb || !secEl) return;
    secEl.value = String(slideshowIntervalSec);
    secEl.onclick = (e) => e.stopPropagation();
    secEl.onchange = (e) => {
      e.stopPropagation();
      slideshowIntervalSec = Number(secEl.value) || 3;
      saveSlideshowSec(slideshowIntervalSec);
      const toolbarSec = document.querySelector('#pulo-album-root .pulo-album-ss-sec');
      if (toolbarSec) toolbarSec.value = String(slideshowIntervalSec);
      updateSlideshowControlUI();
      if (slideshowPlaying) startSlideshowTimer();
    };
  }

  function syncLightboxSecControl(lb, enableSec) {
    if (!lb) return;
    const dict = getAlbumDict();
    const actionsEl = lb.querySelector('.pulo-lb-actions');
    if (!actionsEl) return;
    let ssSec = actionsEl.querySelector('.pulo-lb-ss-sec');
    if (enableSec) {
      if (!ssSec) {
        ssSec = document.createElement('select');
        ssSec.className = 'pulo-album-chip-btn pulo-lb-ss-sec';
        const dlBtn = actionsEl.querySelector('.pulo-lb-download');
        if (dlBtn) {
          actionsEl.insertBefore(ssSec, dlBtn);
        } else {
          actionsEl.appendChild(ssSec);
        }
        bindLightboxSecSelect(lb, ssSec);
      }
      ssSec.title = dict.secTitle;
      ssSec.setAttribute('aria-label', dict.secTitle);
      ssSec.innerHTML = renderSecOptionsHtml(dict, slideshowIntervalSec);
      ssSec.value = String(slideshowIntervalSec);
      ssSec.style.display = '';
    } else if (ssSec) {
      ssSec.remove();
    }
  }

  // 底片條影片縮圖快取與擷取
  const filmstripVideoThumbCache = new Map();
  const filmstripVideoThumbPending = new Set();

  function captureVideoFrameThumb(videoUrl, callback) {
    if (!videoUrl) return callback(null);
    if (filmstripVideoThumbCache.has(videoUrl)) {
      return callback(filmstripVideoThumbCache.get(videoUrl));
    }
    if (filmstripVideoThumbPending.has(videoUrl)) return;
    filmstripVideoThumbPending.add(videoUrl);

    const v = document.createElement('video');
    v.muted = true;
    v.playsInline = true;
    v.preload = 'metadata';
    v.crossOrigin = 'anonymous';

    let finished = false;
    const finish = (dataUrl) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      filmstripVideoThumbPending.delete(videoUrl);
      try {
        v.onloadeddata = null;
        v.onseeked = null;
        v.onerror = null;
        v.pause();
        v.removeAttribute('src');
        v.load();
      } catch (e) {}
      if (dataUrl) filmstripVideoThumbCache.set(videoUrl, dataUrl);
      callback(dataUrl || null);
    };

    const timer = setTimeout(() => finish(null), 4500);

    const grab = () => {
      try {
        if (!v.videoWidth || !v.videoHeight) return finish(null);
        const canvas = document.createElement('canvas');
        const targetW = 160;
        const targetH = Math.max(90, Math.round((v.videoHeight / v.videoWidth) * targetW));
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) return finish(null);
        ctx.drawImage(v, 0, 0, targetW, targetH);
        finish(canvas.toDataURL('image/jpeg', 0.72));
      } catch (e) {
        finish(null);
      }
    };

    v.onloadeddata = () => {
      const seekTo = (v.duration && Number.isFinite(v.duration) && v.duration > 1) ? 0.5 : 0;
      if (seekTo > 0) {
        v.currentTime = seekTo;
      } else {
        grab();
      }
    };
    v.onseeked = grab;
    v.onerror = () => finish(null);
    v.src = videoUrl;
  }

  function getFilmstripVisibleRange(stripEl, viewList, centerIdx) {
    const cards = Array.from(stripEl.querySelectorAll('.pulo-filmstrip-item'));
    const total = cards.length;
    if (total === 0) return { start: 0, end: -1 };

    const pad = isNarrowDevice() ? 5 : 10;
    const viewLeft = stripEl.scrollLeft;
    const viewRight = viewLeft + stripEl.clientWidth;

    let firstVis = -1;
    let lastVis = -1;
    for (let i = 0; i < total; i++) {
      const el = cards[i];
      const left = el.offsetLeft;
      const right = left + el.offsetWidth;
      if (right >= viewLeft - 120 && left <= viewRight + 120) {
        if (firstVis === -1) firstVis = i;
        lastVis = i;
      }
    }

    if (firstVis === -1) {
      return {
        start: Math.max(0, centerIdx - pad),
        end: Math.min(total - 1, centerIdx + pad)
      };
    }

    return {
      start: Math.max(0, firstVis - pad),
      end: Math.min(total - 1, lastVis + pad)
    };
  }

  function loadFilmstripRange(stripEl, viewList, centerIdx) {
    if (!stripEl || !Array.isArray(viewList)) return;
    const { start, end } = getFilmstripVisibleRange(stripEl, viewList, centerIdx);
    const items = stripEl.querySelectorAll('.pulo-filmstrip-item');

    for (let i = start; i <= end; i++) {
      const el = items[i];
      const item = viewList[i];
      if (!el || !item) continue;

      if (item.type === 'video') {
        if (el.dataset.vthumbLoaded === '1') continue;
        const cached = filmstripVideoThumbCache.get(item.url);
        const applyThumb = (dataUrl) => {
          if (!dataUrl || !el.isConnected) return;
          el.dataset.vthumbLoaded = '1';
          let img = el.querySelector('img.pulo-filmstrip-thumb');
          if (!img) {
            img = document.createElement('img');
            img.className = 'pulo-filmstrip-thumb';
            img.draggable = false;
            img.alt = item.name || '';
            const badge = el.querySelector('.pulo-filmstrip-video-badge');
            if (badge) badge.style.display = 'none';
            el.insertBefore(img, el.firstChild);
          }
          img.src = dataUrl;
        };
        if (cached) {
          applyThumb(cached);
        } else {
          captureVideoFrameThumb(item.url, applyThumb);
        }
        continue;
      }

      const img = el.querySelector('img.pulo-filmstrip-thumb[data-src]');
      if (!img || img.dataset.loaded === '1') continue;

      img.dataset.loaded = '1';
      img.decoding = 'async';
      img.onload = () => img.classList.add('is-ready');
      img.onerror = () => {
        img.dataset.loaded = '0';
      };
      img.src = img.dataset.src;
    }
  }

  function syncFilmstripToggle(lb) {
    if (!lb) return;
    const dict = getAlbumDict();
    const strip = lb.querySelector('.pulo-lightbox-filmstrip');
    if (!strip) return;

    let btn = lb.querySelector('.pulo-filmstrip-toggle-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pulo-filmstrip-toggle-btn';
      btn.addEventListener('mousedown', (e) => e.stopPropagation());
      btn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        filmstripCollapsed = !filmstripCollapsed;
        syncFilmstripToggle(lb);
        if (!filmstripCollapsed) {
          loadFilmstripRange(strip, getFilteredMediaList(), lightboxIndex);
        }
      };
      lb.appendChild(btn);
    }

    lb.classList.toggle('is-filmstrip-collapsed', filmstripCollapsed);
    btn.innerHTML = filmstripCollapsed
      ? '<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><polygon points="6,2.2 10.4,9.2 1.6,9.2" fill="currentColor"/></svg>'
      : '<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><polygon points="1.6,2.8 10.4,2.8 6,9.8" fill="currentColor"/></svg>';
    const label = filmstripCollapsed ? dict.showFilmstrip : dict.hideFilmstrip;
    btn.title = label;
    btn.setAttribute('aria-label', label);

    const rect = strip.getBoundingClientRect();
    const hasRect = rect.width > 0 && rect.height > 0;
    const fallbackLeft = isNarrowDevice()
      ? 10
      : Math.round(Math.max(12, (window.innerWidth - Math.min(window.innerWidth * 0.96, 1440)) / 2 + 10));

    if (!filmstripCollapsed && hasRect) {
      const anchorLeft = Math.max(10, Math.round(rect.left));
      const anchorBottom = Math.max(10, Math.round(window.innerHeight - rect.top + 2));
      btn.dataset.anchorLeft = String(anchorLeft);
      btn.dataset.anchorBottom = String(anchorBottom);
      btn.style.left = `${anchorLeft}px`;
      btn.style.bottom = `${anchorBottom}px`;
      btn.style.top = 'auto';
      btn.style.transform = 'translateY(0px)';
    } else {
      const anchorLeft = Number(btn.dataset.anchorLeft) || fallbackLeft;
      const anchorBottom = Number(btn.dataset.anchorBottom) || 76;
      const dropPx = Math.max(0, anchorBottom - 10);
      btn.style.left = `${anchorLeft}px`;
      btn.style.bottom = `${anchorBottom}px`;
      btn.style.top = 'auto';
      btn.style.transform = `translateY(${dropPx}px)`;
    }
  }
  function syncLightboxFilmstrip(lb, viewList, activeIdx) {
    if (!lb) return;
    let strip = lb.querySelector('.pulo-lightbox-filmstrip');
    if (!strip) {
      strip = document.createElement('div');
      strip.className = 'pulo-lightbox-filmstrip';
      strip.setAttribute('role', 'tablist');
      strip.addEventListener('mousedown', (e) => e.stopPropagation());
      strip.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      strip.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
      strip.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          strip.scrollLeft += e.deltaY;
          e.preventDefault();
        }
        e.stopPropagation();
      }, { passive: false });

      let scrollRaf = null;
      strip.addEventListener('scroll', () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          scrollRaf = null;
          const liveList = getFilteredMediaList();
          loadFilmstripRange(strip, liveList, lightboxIndex);
        });
      }, { passive: true });

      lb.appendChild(strip);
    }

    const expectedLen = viewList.length;
    if (Number(strip.dataset.count || '-1') !== expectedLen) {
      strip.dataset.count = String(expectedLen);
      strip.innerHTML = '';

      const frag = document.createDocumentFragment();
      viewList.forEach((item, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pulo-filmstrip-item';
        btn.dataset.index = String(i);
        btn.title = item.name || '';

        if (item.type === 'video') {
          btn.innerHTML = `
            <span class="pulo-filmstrip-video-badge">🎬</span>
            <span class="pulo-filmstrip-label">${item.name || ''}</span>
          `;
        } else {
          btn.innerHTML = `
            <img class="pulo-filmstrip-thumb" data-src="${item.url}" alt="${item.name || ''}" draggable="false" />
            <span class="pulo-filmstrip-label">${item.name || ''}</span>
          `;
        }

        btn.onclick = (e) => {
          e.stopPropagation();
          const targetIdx = Number(btn.dataset.index);
          if (Number.isNaN(targetIdx)) return;
          openLightbox(targetIdx, isSlideshowMode);
          if (isSlideshowMode && slideshowPlaying) startSlideshowTimer();
        };

        frag.appendChild(btn);
      });
      strip.appendChild(frag);
    }

    const cards = Array.from(strip.querySelectorAll('.pulo-filmstrip-item'));
    cards.forEach((card, i) => {
      card.classList.toggle('is-active', i === activeIdx);
    });

    const activeCard = cards[activeIdx];
    if (activeCard && !filmstripCollapsed) {
      const targetLeft = activeCard.offsetLeft - (strip.clientWidth - activeCard.offsetWidth) / 2;
      strip.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: lb.dataset.stripInitialized === '1' ? 'smooth' : 'auto'
      });
      lb.dataset.stripInitialized = '1';
    }

    syncFilmstripToggle(lb);
    if (!filmstripCollapsed) {
      loadFilmstripRange(strip, viewList, activeIdx);
      setTimeout(() => {
        loadFilmstripRange(strip, getFilteredMediaList(), lightboxIndex);
        syncFilmstripToggle(lb);
      }, 80);
    }
  }

  function openLightbox(idx, keepSlideshow, fromSlideshowEntry) {
    const dict = getAlbumDict();
    const viewList = getFilteredMediaList();
    if (idx < 0 || idx >= viewList.length) return;
    dismissConflictingOverlays();
    const wasLightboxAlreadyOpen = (lightboxIndex !== -1) || Boolean(document.getElementById('pulo-lightbox'));
    if (!keepSlideshow) {
      stopSlideshowTimer();
      isSlideshowMode = false;
      slideshowPlaying = false;
    }
    const shouldShowSec = Boolean(isSlideshowMode || fromSlideshowEntry);
    lightboxIndex = idx;
    const item = viewList[idx];
    const isVid = item.type === 'video';
    lockBackgroundScroll();

    ensureZoomBadgeStyle();
    let lb = document.getElementById('pulo-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'pulo-lightbox';
      lb.className = 'pulo-lightbox-backdrop';
      lb.innerHTML = `
        <button type="button" class="pulo-lightbox-close">✕</button>
        <button type="button" class="pulo-lightbox-nav pulo-lightbox-prev">‹</button>
        <img class="pulo-lightbox-img" alt="" decoding="async" draggable="false" />
        <video class="pulo-lightbox-video" controls playsinline preload="metadata" style="display:none;"></video>
        <button type="button" class="pulo-lightbox-nav pulo-lightbox-next">›</button>
        <div class="pulo-lightbox-bar">
          <div class="pulo-lb-meta">
            <span class="pulo-lb-counter"></span>
            <span class="pulo-lb-name"></span>
          </div>
          <div class="pulo-lb-actions">
            <button type="button" class="pulo-album-chip-btn pulo-lb-zoom-badge"></button>
            <button type="button" class="pulo-album-chip-btn pulo-lb-ss-toggle" style="display:none;"></button>
            <a class="pulo-album-chip-btn pulo-lb-download" download></a>
          </div>
        </div>
      `;
      lb.querySelector('.pulo-lightbox-close').onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox();
      };
      lb.querySelector('.pulo-lightbox-prev').onclick = (e) => {
        e.stopPropagation();
        const listNow = getFilteredMediaList();
        if (!listNow.length) return;
        const prevIdx = (lightboxIndex - 1 + listNow.length) % listNow.length;
        openLightbox(prevIdx, isSlideshowMode);
        if (isSlideshowMode && slideshowPlaying) startSlideshowTimer();
      };
      lb.querySelector('.pulo-lightbox-next').onclick = (e) => {
        e.stopPropagation();
        const listNow = getFilteredMediaList();
        if (!listNow.length) return;
        const nextIdx = (lightboxIndex + 1) % listNow.length;
        openLightbox(nextIdx, isSlideshowMode);
        if (isSlideshowMode && slideshowPlaying) startSlideshowTimer();
      };
      const imgEl = lb.querySelector('.pulo-lightbox-img');
      const zoomBadge = lb.querySelector('.pulo-lb-zoom-badge');
      if (zoomBadge) {
        zoomBadge.onclick = (e) => {
          e.stopPropagation();
          if (Math.abs(Number(imgEl.dataset.lbScale) || 1) > 0.001) {
            resetLightboxZoom(imgEl);
          }
        };
      }
      const ssToggle = lb.querySelector('.pulo-lb-ss-toggle');
      if (ssToggle) {
        ssToggle.onclick = (e) => {
          e.stopPropagation();
          slideshowPlaying = !slideshowPlaying;
          updateSlideshowControlUI();
          const curVid = lb.querySelector('.pulo-lightbox-video');
          if (slideshowPlaying) {
            if (curVid && curVid.style.display !== 'none') {
              curVid.play().catch(() => {});
            }
            startSlideshowTimer();
          } else {
            if (curVid && curVid.style.display !== 'none') {
              curVid.pause();
            }
            stopSlideshowTimer();
          }
        };
      }

      bindLightboxGestures(lb, imgEl);
      document.body.appendChild(lb);
    }
    if (!wasLightboxAlreadyOpen) {
      pushLightboxLayerState();
    }

    lb.querySelector('.pulo-lightbox-close').title = dict.closeTitle;
    const prevBtn = lb.querySelector('.pulo-lightbox-prev');
    const nextBtn = lb.querySelector('.pulo-lightbox-next');
    prevBtn.title = dict.prevTitle;
    prevBtn.setAttribute('aria-label', dict.prevAria);
    nextBtn.title = dict.nextTitle;
    nextBtn.setAttribute('aria-label', dict.nextAria);

    const imgEl = lb.querySelector('.pulo-lightbox-img');
    const vidEl = lb.querySelector('.pulo-lightbox-video');
    resetLightboxZoom(imgEl);

    const zoomBadge = lb.querySelector('.pulo-lb-zoom-badge');
    const ssToggle = lb.querySelector('.pulo-lb-ss-toggle');
    if (zoomBadge) zoomBadge.style.display = (isSlideshowMode || isVid) ? 'none' : '';
    if (ssToggle) ssToggle.style.display = isSlideshowMode ? '' : 'none';
    syncLightboxSecControl(lb, shouldShowSec);
    updateSlideshowControlUI();

    if (isVid) {
      imgEl.classList.add('is-hidden-media');
      imgEl.style.display = 'none';
      imgEl.removeAttribute('src');
      vidEl.classList.add('is-active-media');
      vidEl.style.display = 'block';
      vidEl.loop = false;
      vidEl.onended = null;
      vidEl.ontimeupdate = null;
      let advanceTriggered = false;
      const advanceFromVideo = () => {
        if (advanceTriggered) return;
        const listNow = getFilteredMediaList();
        if (isSlideshowMode && slideshowPlaying && lightboxIndex === idx && listNow.length > 1) {
          advanceTriggered = true;
          vidEl.onended = null;
          vidEl.ontimeupdate = null;
          const nextIdx = (lightboxIndex + 1) % listNow.length;
          openLightbox(nextIdx, true);
          startSlideshowTimer();
        }
      };
      vidEl.src = item.url;
      vidEl.currentTime = 0;
      vidEl.muted = false;
      vidEl.onended = advanceFromVideo;
      vidEl.ontimeupdate = () => {
        if (vidEl.duration && Number.isFinite(vidEl.duration) && vidEl.duration > 0.3) {
          if (vidEl.currentTime >= vidEl.duration - 0.12) {
            advanceFromVideo();
          }
        }
      };
      const shouldPlay = !isSlideshowMode || slideshowPlaying;
      if (shouldPlay) {
        const p = vidEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            vidEl.muted = true;
            vidEl.play().catch(() => {});
          });
        }
      }
      if (isSlideshowMode && slideshowPlaying) {
        startSlideshowTimer();
      }
    } else {
      if (vidEl) {
        vidEl.pause();
        vidEl.onended = null;
        vidEl.removeAttribute('src');
        vidEl.load();
        vidEl.classList.remove('is-active-media');
        vidEl.style.display = 'none';
      }
      imgEl.classList.remove('is-hidden-media');
      imgEl.style.display = 'block';
      imgEl.style.cursor = isSlideshowMode ? 'default' : 'grab';
      imgEl.src = item.url;
      if (isSlideshowMode && slideshowPlaying) {
        startSlideshowTimer();
      }
    }
    lb.querySelector('.pulo-lb-counter').textContent = `${idx + 1} / ${viewList.length}`;
    lb.querySelector('.pulo-lb-name').textContent = item.name;
    const dl = lb.querySelector('.pulo-lb-download');
    dl.textContent = dict.download;
    dl.href = item.url;
    dl.setAttribute('download', item.name);

    preloadNeighbors(idx);
    syncLightboxFilmstrip(lb, viewList, idx);
  }

  function startSlideshow(startIdx) {
    const viewList = getFilteredMediaList();
    if (!Array.isArray(viewList) || viewList.length === 0) return;
    isSlideshowMode = true;
    slideshowPlaying = true;
    filmstripCollapsed = true;
    openLightbox(typeof startIdx === 'number' ? startIdx : 0, true, true);
    startSlideshowTimer();
    enterAlbumFullscreen();
  }

  function createCardElement(item, index) {
    const dict = getAlbumDict();
    const card = document.createElement('div');
    card.className = 'pulo-album-card';
    if (item.type === 'video') {
      card.innerHTML = `
        <div class="pulo-album-thumb-wrap" style="min-height: 140px; position: relative; display:flex; align-items:center; justify-content:center; background:#14171d;">
          <video class="pulo-album-thumb is-ready" src="${item.url}#t=0.5" preload="metadata" muted playsinline style="width:100%; height:100%; object-fit:cover; display:block;"></video>
          <span style="position:absolute; right:8px; bottom:8px; padding:2px 8px; border-radius:999px; font-size:12px; background:rgba(15,23,42,0.85); color:#fff; border:1px solid rgba(255,255,255,0.2);">${dict.videoBadge}</span>
        </div>
        <div class="pulo-album-caption">${dict.videoBadge} ${item.name}</div>
      `;
    } else {
      card.innerHTML = `
        <div class="pulo-album-thumb-wrap" style="min-height: 120px;">
          <img class="pulo-album-thumb" data-src="${item.url}" alt="${item.name}" decoding="async" />
        </div>
        <div class="pulo-album-caption">${item.name}</div>
      `;
    }
    card.onclick = () => {
      openLightbox(index, false, false);
      enterAlbumFullscreen();
    };
    return card;
  }

  function dismissConflictingOverlays() {
    const selectors = [
      '[class*="automatic-tiles" i]',
      '[id*="automatic-tiles" i]',
      '[class*="lightbox" i]:not(#pulo-lightbox)',
      '[id*="lightbox" i]:not(#pulo-lightbox)',
      '[class*="modal" i]:not(#pulo-lightbox):not(#pulo-album-root)',
      '[role="dialog"]:not(#pulo-lightbox)'
    ];
    selectors.forEach(sel => {
      try {
        document.querySelectorAll(sel).forEach(el => {
          if (el.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox')) return;
          if (el.id === 'root' || el.tagName === 'BODY' || el.tagName === 'HTML') return;
          const style = window.getComputedStyle(el);
          const pos = style.position;
          const z = Number(style.zIndex) || 0;
          if (pos === 'fixed' || pos === 'sticky' || z >= 50 || /tiles|slideshow|carousel|gallery/i.test(el.className || '')) {
            el.style.setProperty('display', 'none', 'important');
            el.setAttribute('aria-hidden', 'true');
          }
        });
      } catch (e) {}
    });
  }

  function renderAlbumView() {
    const dict = getAlbumDict();
    dismissConflictingOverlays();
    ensureZoomBadgeStyle();
    applyVisualVars();
    const nativeList = findNativeListContainer();
    let albumRoot = document.getElementById('pulo-album-root');

    if (!isAlbumMode || currentImages.length === 0) {
      exitAlbumImmediately();
      return;
    }

    document.documentElement.classList.add('pulo-album-mode');
    document.querySelectorAll('.pulo-album-hidden-native').forEach(el => {
      if (el !== nativeList) {
        el.classList.remove('pulo-album-hidden-native');
        el.style.removeProperty('display');
      }
    });

    if (nativeList) {
      nativeList.classList.add('pulo-album-hidden-native');
      nativeList.style.setProperty('display', 'none', 'important');
    }
    if (puloHistoryDepth < 1) {
      pushAlbumLayerState();
    }

    if (!albumRoot) {
      albumRoot = document.createElement('div');
      albumRoot.id = 'pulo-album-root';
      albumRoot.className = 'pulo-album-container';
      if (nativeList && nativeList.parentElement) {
        nativeList.parentElement.insertBefore(albumRoot, nativeList.nextSibling);
      } else {
        (document.querySelector('main, #root') || document.body).appendChild(albumRoot);
      }
    }

    const imgCount = currentImages.filter(it => it && it.type !== 'video').length;
    const vidCount = currentImages.filter(it => it && it.type === 'video').length;
    const hasMixedTypes = imgCount > 0 && vidCount > 0;
    if (!hasMixedTypes) {
      mediaFilter = 'all';
    }
    const displayList = getFilteredMediaList();
    const filterSwitchHtml = hasMixedTypes ? `
      <span class="pulo-album-filter-group" style="display:inline-flex;align-items:center;gap:4px;margin-left:6px;">
        <button type="button" class="pulo-album-chip-btn ${mediaFilter === 'all' ? 'is-selected' : ''}" data-filter="all" style="padding:3px 8px;font-size:12px;">${dict.filterAll}</button>
        <button type="button" class="pulo-album-chip-btn ${mediaFilter === 'image' ? 'is-selected' : ''}" data-filter="image" style="padding:3px 8px;font-size:12px;">${dict.filterImage}</button>
        <button type="button" class="pulo-album-chip-btn ${mediaFilter === 'video' ? 'is-selected' : ''}" data-filter="video" style="padding:3px 8px;font-size:12px;">${dict.filterVideo}</button>
      </span>
    ` : '';

    const isMobileToolbar = isNarrowDevice();
    const statusText = isMobileToolbar
      ? dict.statusMobile(displayList.length)
      : dict.statusDesktop(displayList.length);
    const exitLabel = isMobileToolbar ? dict.exitMobile : dict.exitDesktop;

    albumRoot.innerHTML = `
      <div class="pulo-album-toolbar">
        <div class="pulo-album-status-row" style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;">
          <span>${statusText}</span>
          ${filterSwitchHtml}
        </div>
        <div class="pulo-album-controls" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <button type="button" class="pulo-album-chip-btn ${layoutStyle === 'masonry' ? 'is-selected' : ''}" data-layout="masonry">${dict.layoutMasonry}</button>
          <button type="button" class="pulo-album-chip-btn ${layoutStyle === 'square' ? 'is-selected' : ''}" data-layout="square">${dict.layoutSquare}</button>
          <button type="button" class="pulo-album-chip-btn" data-action="slideshow">${dict.slideshow}</button>
          <select class="pulo-album-chip-btn pulo-album-ss-sec" aria-label="${dict.secTitle}" title="${dict.secTitle}">
            ${renderSecOptionsHtml(dict, slideshowIntervalSec)}
          </select>
          <button type="button" class="pulo-album-chip-btn" data-action="exit">${exitLabel}</button>
        </div>
      </div>
      <div class="pulo-album-grid layout-${layoutStyle}"></div>
    `;

    albumRoot.querySelectorAll('[data-filter]').forEach(btn => {
      btn.onclick = () => {
        mediaFilter = btn.getAttribute('data-filter') || 'all';
        renderAlbumView();
      };
    });

    albumRoot.querySelectorAll('[data-layout]').forEach(btn => {
      btn.onclick = () => {
        layoutStyle = btn.getAttribute('data-layout');
        renderAlbumView();
      };
    });

    const ssSecSelect = albumRoot.querySelector('.pulo-album-ss-sec');
    if (ssSecSelect) {
      ssSecSelect.onchange = () => {
        slideshowIntervalSec = Number(ssSecSelect.value) || 3;
        saveSlideshowSec(slideshowIntervalSec);
      };
    }

    albumRoot.querySelector('[data-action="slideshow"]').onclick = () => {
      startSlideshow(0);
    };

    albumRoot.querySelector('[data-action="exit"]').onclick = () => {
      const shouldPop = puloHistoryDepth >= 1;
      exitAlbumImmediately();
      syncMenuButton();
      if (shouldPop) {
        popHistorySilently(0);
      }
    };

    const grid = albumRoot.querySelector('.pulo-album-grid');
    const cols = resolveCols();

    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    grid.style.gap = '12px';

    if (layoutStyle === 'masonry') {
      grid.style.alignItems = 'start';
      const colEls = Array.from({ length: cols }, () => {
        const col = document.createElement('div');
        col.className = 'pulo-masonry-col';
        col.style.display = 'flex';
        col.style.flexDirection = 'column';
        col.style.gap = '12px';
        grid.appendChild(col);
        return col;
      });

      displayList.forEach((item, index) => {
        colEls[index % cols].appendChild(createCardElement(item, index));
      });
    } else {
      grid.style.alignItems = '';
      displayList.forEach((item, index) => {
        grid.appendChild(createCardElement(item, index));
      });
    }

    setupProgressiveImages(albumRoot);

    window.scrollTo({ top: window.scrollY, left: 0, behavior: 'instant' });
    if (albumRoot && albumRoot.parentElement) {
      albumRoot.parentElement.scrollLeft = 0;
    }
  }

  function findNavTarget() {
    const candidates = Array.from(document.querySelectorAll('button, a')).filter(el => {
      if (el.closest('#pulo-album-menubar-group, #pulo-menubar-group, #pulo-album-root, #pulo-lightbox')) return false;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.top >= 0 && rect.top <= 140;
    });

    if (candidates.length > 0) {
      candidates.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        if (Math.abs(ra.top - rb.top) > 15) return ra.top - rb.top;
        return ra.left - rb.left;
      });

      const backBtn = candidates.find(el => {
        const txt = (el.textContent || '').trim();
        const title = (el.getAttribute('title') || el.getAttribute('aria-label') || '').trim();
        const href = el.getAttribute('href') || '';
        return (
          txt === '←' ||
          txt === '..' ||
          /上一層|返回|回上一層|parent|back/i.test(txt + ' ' + title) ||
          href === '../' ||
          href === '..'
        );
      });

      if (backBtn) {
        return { mode: 'before', el: backBtn };
      }

      return { mode: 'after', el: candidates[0] };
    }

    const fallbackBar = Array.from(document.querySelectorAll('#root > div, main > div, header, nav')).find(el => {
      if (el.closest('#pulo-album-root, #pulo-lightbox')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 180 && r.height > 16 && r.height <= 140 && r.top >= 0 && r.top <= 140;
    });

    if (fallbackBar) {
      return { mode: 'prepend', el: fallbackBar };
    }
    return null;
  }

  function ensureButtonVisible(btnText, titleText, active) {
    let group = document.getElementById('pulo-album-menubar-group');
    const target = findNavTarget();

    if (!group) {
      group = document.createElement('div');
      group.id = 'pulo-album-menubar-group';
      group.className = 'pulo-album-menubar-group';

      const btn = document.createElement('button');
      btn.id = 'pulo-album-toggle-btn';
      btn.type = 'button';
      btn.className = ((target && target.el && target.el.className) ? target.el.className + ' ' : '') + 'pulo-album-toggle-btn';
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextMode = !isAlbumMode;
        if (!nextMode) {
          const shouldPop = puloHistoryDepth >= 1;
          exitAlbumImmediately();
          syncMenuButton();
          if (shouldPop) {
            popHistorySilently(0);
          }
          return;
        }
        dismissConflictingOverlays();
        isAlbumMode = true;
        if (!layoutStyle) layoutStyle = 'masonry';
        syncMenuButton();
        renderAlbumView();
        enterAlbumFullscreen();
      };
      group.appendChild(btn);
    }

    if (target && target.el) {
      group.style.position = '';
      group.style.top = '';
      group.style.right = '';
      group.style.zIndex = '';
      if (!group.isConnected) {
        if (target.mode === 'before' && target.el.parentElement) {
          target.el.insertAdjacentElement('beforebegin', group);
        } else if (target.mode === 'after' && target.el.parentElement) {
          target.el.insertAdjacentElement('afterend', group);
        } else {
          target.el.prepend(group);
        }
      }
    } else if (!group.isConnected) {
      group.style.position = 'fixed';
      group.style.top = '12px';
      group.style.right = '16px';
      group.style.zIndex = '9999';
      document.body.appendChild(group);
    }

    const btn = group.querySelector('#pulo-album-toggle-btn');
    if (btn) {
      if (btn.textContent !== btnText) btn.textContent = btnText;
      btn.title = titleText;
      btn.classList.toggle('is-active', active);
    }
  }

  function syncMenuButton() {
    const dict = getAlbumDict();
    const cfg = getCfg();
    const freshList = getImagesForCurrentFolder();
    if (freshList.length > 0 || !isAlbumMode) {
      currentImages = freshList;
    }
    const effectiveList = (isAlbumMode && currentImages.length > 0) ? currentImages : freshList;
    const shouldShow = effectiveList.length >= cfg.minImagesToShow;

    const group = document.getElementById('pulo-album-menubar-group');
    if (!shouldShow) {
      if (group) group.remove();
      if (!isAlbumMode) {
        exitAlbumImmediately();
      }
      return;
    }

    const btnText = isAlbumMode ? dict.listBtn : dict.toggleBtn(effectiveList.length);
    const titleText = isAlbumMode ? dict.toggleTitleOn : dict.toggleTitleOff;
    ensureButtonVisible(btnText, titleText, isAlbumMode);
  }

  const origPushState = history.pushState;
  history.pushState = function () {
    const ret = origPushState.apply(this, arguments);
    onRouteChanged();
    return ret;
  };
  const origReplaceState = history.replaceState;
  history.replaceState = function () {
    const ret = origReplaceState.apply(this, arguments);
    onRouteChanged();
    return ret;
  };
  function handleBackNavigationPopstate() {
    if (ignoreNextPopstate) {
      ignoreNextPopstate = false;
      return;
    }

    const curKey = getCurRouteKey();
    const lbOpen = (lightboxIndex !== -1) || Boolean(document.getElementById('pulo-lightbox'));

    if (lbOpen) {
      closeLightbox();
      lastPath = curKey;
      cachedFolderPath = curKey;
      if (!Array.isArray(currentImages) || currentImages.length === 0) {
        currentImages = getImagesForCurrentFolder();
      }
      if (currentImages.length > 0) {
        isAlbumMode = true;
        if (!layoutStyle) layoutStyle = 'masonry';
        renderAlbumView();
        syncMenuButton();
      }
      return;
    }

    if (isAlbumMode && curKey === lastPath) {
      exitAlbumImmediately();
      syncMenuButton();
      return;
    }

    puloHistoryDepth = 0;
    onRouteChanged();
  }

  window.addEventListener('popstate', handleBackNavigationPopstate);
  window.addEventListener('hashchange', onRouteChanged);

  function isMediaPreviewClickTarget(clickedEl) {
    if (!clickedEl || clickedEl.nodeType !== 1) return false;
    if (isNativeSelectionActive()) return false;
    if (clickedEl.closest('button, input, select, textarea, label, [role="button"], .selected, [aria-selected="true"]')) return false;

    const mediaEl = clickedEl.closest(
      'img, video, canvas, picture, svg, [role="img"], .icon, .font-icon, .thumb, .thumbnail, .preview, [class*="thumb" i], [class*="preview" i], [class*="icon" i]'
    );
    if (mediaEl) return true;

    const anchor = clickedEl.closest('a[href]');
    if (anchor) {
      const hasVisualMedia = Boolean(
        anchor.querySelector('img, video, canvas, picture, svg, [role="img"], .icon, .font-icon, .thumb, .thumbnail, .preview, [class*="thumb" i], [class*="preview" i], [class*="icon" i]')
      );
      const pureText = (clickedEl.textContent || '').trim();
      if (hasVisualMedia && !pureText) return true;
    }

    const row = clickedEl.closest('li, tr, .item, .entry, [role="listitem"]');
    if (row && row.querySelector('img, video, canvas, picture, svg, [role="img"], .icon, .font-icon, .thumb, .thumbnail, .preview, [class*="thumb" i], [class*="preview" i], [class*="icon" i]')) {
      const pureText = (clickedEl.textContent || '').trim();
      if (!pureText) return true;
    }

    return false;
  }

  function resolveClickedMediaIndex(clickedEl, list) {
    if (!clickedEl || !Array.isArray(list) || list.length === 0) return -1;
    if (!isMediaPreviewClickTarget(clickedEl)) return -1;

    const anchor = clickedEl.closest('a[href]');
    if (anchor) {
      const href = anchor.getAttribute('href') || '';
      if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
        try {
          const absUrl = new URL(href, location.origin).href;
          const idxByUrl = list.findIndex(item => item.url === absUrl);
          if (idxByUrl !== -1) return idxByUrl;
          const clean = decodeURIComponent(absUrl.split('?')[0]).split('/').pop() || '';
          if (clean) {
            const idxByClean = list.findIndex(item => item.name === clean);
            if (idxByClean !== -1) return idxByClean;
          }
        } catch (err) {}
      }
    }

    const row = clickedEl.closest('li, tr, .item, .entry, [role="listitem"]') || anchor || clickedEl;
    const rowText = (row && row.textContent) ? row.textContent : '';
    const match = rowText.match(/([^\s/\\:*?"<>|]+\.(?:webp|jpe?g|png|gif|avif|bmp|svg|jfif|ico|heic|heif|mp4|webm|mov|m4v|ogv|ogg|mkv|avi|wmv|3gp|mts|m2ts))/i);
    if (match) {
      const targetName = match[1];
      const idxByName = list.findIndex(item => item.name === targetName);
      if (idxByName !== -1) return idxByName;
      const targetUrl = buildFileUrl(targetName);
      const idxByBuilt = list.findIndex(item => item.url === targetUrl);
      if (idxByBuilt !== -1) return idxByBuilt;
    }

    return -1;
  }

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (isNativeSelectionActive()) return;
    const t = e.target;
    if (!t || t.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox')) return;

    const navEl = t.closest('a, button');
    if (navEl) {
      const rect = navEl.getBoundingClientRect();
      if (isAlbumMode && rect.top >= 0 && rect.top <= 140) {
        exitAlbumImmediately();
        return;
      }
    }

    const list = getImagesForCurrentFolder();
    const cfg = getCfg();
    if (!list || list.length < cfg.minImagesToShow) return;

    const hitIdx = resolveClickedMediaIndex(t, list);
    if (hitIdx !== -1) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
      dismissConflictingOverlays();
      currentImages = list;
      isAlbumMode = true;
      openedDirectFromNative = true;
      if (!layoutStyle) layoutStyle = 'masonry';
      renderAlbumView();
      const clickedItem = list[hitIdx];
      if (clickedItem && clickedItem.type === 'video') {
        openLightbox(hitIdx, false);
      }
      enterAlbumFullscreen();
    }
  }, true);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxIndex !== -1 || Boolean(document.getElementById('pulo-lightbox'))) {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox();
        if (isAlbumMode && currentImages.length > 0) {
          renderAlbumView();
          syncMenuButton();
        }
        return;
      }
      if (isAlbumMode) {
        const activeTag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (activeTag === 'select' || activeTag === 'input' || activeTag === 'textarea') return;
        e.preventDefault();
        exitAlbumImmediately();
        syncMenuButton();
        return;
      }
    }

    if (lightboxIndex === -1) return;
    const keyList = getFilteredMediaList();
    if (!keyList.length) return;
    if (e.key === 'ArrowLeft') {
      openLightbox((lightboxIndex - 1 + keyList.length) % keyList.length, isSlideshowMode);
      if (isSlideshowMode && slideshowPlaying) startSlideshowTimer();
    } else if (e.key === 'ArrowRight') {
      openLightbox((lightboxIndex + 1) % keyList.length, isSlideshowMode);
      if (isSlideshowMode && slideshowPlaying) startSlideshowTimer();
    }
  });

  window.addEventListener('resize', () => {
    applyVisualVars();
    syncMenuButton();
    if (isAlbumMode) renderAlbumView();
    if (lightboxIndex !== -1 && typeof lbSyncTransform === 'function') {
      lbSyncTransform(false);
    }
    const lb = document.getElementById('pulo-lightbox');
    if (lb) syncFilmstripToggle(lb);
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncMenuButton();
  });

  let scanTimer = null;
  const observer = new MutationObserver((mutations) => {
    const isSelf = mutations.every(m => {
      const el = m.target && m.target.nodeType === 1 ? m.target : m.target && m.target.parentElement;
      return el && el.closest('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox');
    });
    if (isSelf) return;

    const currentPath = location.pathname + location.search;
    if (currentPath !== lastPath) {
      onRouteChanged();
      return;
    }

    clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
      syncMenuButton();
      if (isAlbumMode) {
        renderAlbumView();
      }
    }, 150);
  });

  function boot() {
    applyVisualVars();
    const target = document.getElementById('root') || document.body;
    if (target) {
      observer.observe(target, { childList: true, subtree: true });
    }
    syncMenuButton();
    setTimeout(syncMenuButton, 400);
    setTimeout(syncMenuButton, 1200);
    setInterval(() => {
      if (document.hidden) return;
      if (location.pathname + location.search !== lastPath) {
        onRouteChanged();
        return;
      }
      if (currentImages.length >= getCfg().minImagesToShow && !document.getElementById('pulo-album-menubar-group')) {
        syncMenuButton();
      }
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

function hideDownloadExtensionOverlays() {
  const isProtectedCore = (node) => {
    if (!node || node.nodeType !== 1) return true;
    const id = node.id || '';
    const tag = node.tagName || '';
    if (['HTML', 'BODY', 'MAIN', 'HEADER', 'NAV', 'SCRIPT', 'STYLE', 'LINK', 'META', 'NOSCRIPT'].includes(tag)) return true;
    if (['root', 'app', 'pulo-album-root', 'pulo-album-menubar-group', 'pulo-lightbox', 'pulo-lb-badge-style'].includes(id)) return true;
    if (node.closest('#pulo-album-menubar-group')) return true;
    if (node.querySelector('#pulo-album-root, #pulo-album-menubar-group, #pulo-lightbox')) return true;
    if (node.classList && (
      node.classList.contains('pulo-album-card') ||
      node.classList.contains('pulo-album-thumb-wrap') ||
      node.classList.contains('pulo-album-thumb') ||
      node.classList.contains('pulo-album-caption') ||
      node.classList.contains('pulo-album-toolbar') ||
      node.classList.contains('pulo-album-grid') ||
      node.classList.contains('pulo-masonry-col') ||
      node.classList.contains('pulo-lightbox-img') ||
      node.classList.contains('pulo-lightbox-video') ||
      node.classList.contains('pulo-lightbox-bar') ||
      node.classList.contains('pulo-lightbox-nav') ||
      node.classList.contains('pulo-lightbox-close') ||
      node.classList.contains('pulo-lightbox-filmstrip') ||
      node.classList.contains('pulo-filmstrip-toggle-btn') ||
      node.classList.contains('pulo-filmstrip-item') ||
      node.classList.contains('pulo-filmstrip-thumb') ||
      node.classList.contains('pulo-filmstrip-video-badge') ||
      node.classList.contains('pulo-filmstrip-label')
    )) return true;
    return false;
  };

  const nukeElement = (el) => {
    if (!el || isProtectedCore(el)) return;
    try {
      if (typeof el.hidePopover === 'function' && el.matches && el.matches(':popover-open')) {
        el.hidePopover();
      }
    } catch (e) {}

    el.style.setProperty('display', 'none', 'important');
    el.style.setProperty('visibility', 'hidden', 'important');
    el.style.setProperty('opacity', '0', 'important');
    el.style.setProperty('pointer-events', 'none', 'important');
    el.style.setProperty('width', '0px', 'important');
    el.style.setProperty('height', '0px', 'important');
    el.style.setProperty('min-width', '0px', 'important');
    el.style.setProperty('min-height', '0px', 'important');
    el.style.setProperty('max-width', '0px', 'important');
    el.style.setProperty('max-height', '0px', 'important');
    el.style.setProperty('overflow', 'hidden', 'important');
    el.style.setProperty('transform', 'scale(0)', 'important');
    el.style.setProperty('clip-path', 'inset(100%)', 'important');
    el.setAttribute('aria-hidden', 'true');
  };

  const directSelectors = '[id^="neatDiv" i], [class*="neatDiv" i], [id*="neat-download" i], [class*="neat-download" i], [id*="mister" i][id*="download" i], [class*="mister" i][class*="download" i]';
  document.querySelectorAll(directSelectors).forEach(nukeElement);

  const keywords = /mister\s*download(?:\s*manager)?|neat\s*download|mp4\s*file|下載 .*mp4|下載原圖.*mp4|下載影片|拖曳圖示可將其移至其他角落|移至影片外側/i;
  const allEls = Array.from(document.querySelectorAll('body *'));
  for (const el of allEls) {
    if (isProtectedCore(el)) continue;
    const txt = (el.innerText || el.textContent || '').trim();
    const shadowTxt = el.shadowRoot ? (el.shadowRoot.textContent || '') : '';
    if (keywords.test(txt) || keywords.test(shadowTxt)) {
      let target = el;
      while (
        target.parentElement &&
        !isProtectedCore(target.parentElement) &&
        (target.parentElement.innerText || target.parentElement.textContent || '').trim().length <= txt.length + 50
      ) {
        target = target.parentElement;
      }
      nukeElement(target);
    }
  }

  const mediaAnchors = Array.from(document.querySelectorAll(
    '#pulo-album-root .pulo-album-card, #pulo-lightbox .pulo-lightbox-video.is-active-media, #pulo-lightbox .pulo-lightbox-img:not(.is-hidden-media)'
  ));
  const anchorRects = mediaAnchors
    .map(a => a.getBoundingClientRect())
    .filter(r => r.width > 0 && r.height > 0);

  const floatCandidates = Array.from(document.querySelectorAll('body > div, body > span, body > a, body > button, #pulo-album-root > div, #pulo-album-root .pulo-album-card > *, [popover], dialog'));
  for (const el of floatCandidates) {
    if (isProtectedCore(el)) continue;
    const isPopover = el.matches ? el.matches(':popover-open') : false;
    const cs = window.getComputedStyle(el);
    const isFloating = isPopover || cs.position === 'fixed' || cs.position === 'absolute';
    if (!isFloating) continue;

    const r = el.getBoundingClientRect();
    const isBadgeSize = (r.width > 0 && r.height > 0 && r.width <= 320 && r.height <= 120);
    const nearAnyMedia = anchorRects.some(vr => (
      r.left >= vr.left - 80 &&
      r.right <= vr.right + 80 &&
      r.top >= vr.top - 80 &&
      r.bottom <= vr.bottom + 80
    ));

    if (isPopover || el.shadowRoot || (isBadgeSize && nearAnyMedia)) {
      nukeElement(el);
    }
  }
}

let extSweepRaf = null;
const scheduleExtSweep = () => {
  if (extSweepRaf) return;
  extSweepRaf = requestAnimationFrame(() => {
    extSweepRaf = null;
    if (!document.hidden) {
      hideDownloadExtensionOverlays();
    }
  });
};

const extGuardObserver = new MutationObserver(() => {
  if (document.getElementById('pulo-lightbox') || document.getElementById('pulo-album-root')) {
    scheduleExtSweep();
  }
});

if (document.body) {
  extGuardObserver.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class', 'open', 'popover']
  });
}

setInterval(() => {
  if (document.hidden) return;
  if (document.getElementById('pulo-lightbox') || document.getElementById('pulo-album-root')) {
    hideDownloadExtensionOverlays();
  }
}, 250);
