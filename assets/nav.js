/**
 * family-hub 共用導覽列 (無印風極簡配色)
 * 自動注入頂部導覽列並判斷目前頁面高亮狀態
 */
(function initFamilyHubNav() {
  // 防止重複注入
  if (document.getElementById('fh-global-nav')) return;

  const NAV_ITEMS = [
    { label: '首頁', href: 'index.html' },
    { label: '電影', href: 'movies.html' },
    { label: '藥箱', href: 'medicine.html' },
    { label: '採購', href: 'shoppinglist.html' },
    { label: '行李', href: 'luggage.html' },
    { label: '轉文字', href: 'TextTranscript.html' },
  ];

  // 取得目前檔名（相容根目錄 "/" 與 GitHub Pages 子路徑 "/family-hub/"）
  const rawPath = window.location.pathname.split('/').pop() || 'index.html';
  const currentPage = rawPath.toLowerCase();

  // 注入專屬無印風樣式（不依賴 Tailwind，避免與各頁面 CSS 衝突）
  const styleId = 'fh-global-nav-style';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .fh-nav {
        background-color: rgba(255, 255, 255, 0.92);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border-bottom: 1px solid rgba(229, 224, 216, 0.85);
        font-family: "Noto Sans TC", system-ui, -apple-system, sans-serif;
        position: relative;
        z-index: 40;
      }
      .fh-nav-inner {
        max-width: 48rem; /* 對應 Tailwind max-w-3xl */
        margin: 0 auto;
        padding: 0 1rem;
        height: 2.75rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        overflow-x: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }
      .fh-nav-inner::-webkit-scrollbar {
        display: none;
      }
      .fh-brand {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.75rem;
        font-weight: 500;
        color: #7B7469;
        text-decoration: none;
        white-space: nowrap;
        transition: color 0.15s ease;
      }
      .fh-brand:hover {
        color: #33302B;
      }
      .fh-links {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        flex-shrink: 0;
      }
      .fh-link {
        padding: 0.25rem 0.625rem;
        border-radius: 0.5rem;
        font-size: 0.75rem;
        color: #7B7469;
        text-decoration: none;
        white-space: nowrap;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .fh-link:hover {
        color: #33302B;
        background-color: #EFECE6;
      }
      .fh-link.is-active {
        font-weight: 500;
        color: #677863;
        background-color: #EDF1EC;
      }
      .fh-dot {
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 9999px;
        background-color: #7C8F78;
        display: inline-block;
      }
    `;
    document.head.appendChild(style);
  }

  // 建立導覽列元素
  const nav = document.createElement('nav');
  nav.id = 'fh-global-nav';
  nav.className = 'fh-nav';
  nav.setAttribute('aria-label', 'Family Hub 導覽');

  const isHome = currentPage === 'index.html' || currentPage === '';

  const linksHtml = NAV_ITEMS.map((item) => {
    const isActive = currentPage === item.href.toLowerCase() || (isHome && item.href === 'index.html');
    return `
      <a href="${item.href}"
         class="fh-link ${isActive ? 'is-active' : ''}"
         ${isActive ? 'aria-current="page"' : ''}>
        ${item.label}
      </a>
    `;
  }).join('');

  nav.innerHTML = `
    <div class="fh-nav-inner">
      <a href="index.html" class="fh-brand">
        ${isHome
          ? '<span class="fh-dot"></span>'
          : `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
               <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
             </svg>`
        }
        <span>Family Hub</span>
      </a>
      <div class="fh-links">
        ${linksHtml}
      </div>
    </div>
  `;

  // 插入到 body 最上方
  function mount() {
    if (!document.getElementById('fh-global-nav')) {
      document.body.prepend(nav);
    }
  }

  if (document.body) {
    mount();
  } else {
    document.addEventListener('DOMContentLoaded', mount);
  }
})();
