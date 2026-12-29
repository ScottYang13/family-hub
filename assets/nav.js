const NAV_ITEMS = [
  { href: "index.html",    icon: "🏠", label: "首頁" },
  { href: "medicine.html", icon: "💊", label: "藥品" },
  { href: "movies.html",   icon: "🎬", label: "電影" },
  { href: "luggage.html",  icon: "🧳", label: "行李" },
  { href: "shoppinglist.html", icon: "🛒", label: "採買" },
];

(function renderFamilyNav() {
  const current = location.pathname.split("/").pop() || "index.html";
  const nav = document.createElement("nav");
  nav.className = "family-nav";

  NAV_ITEMS.forEach(item => {
    const a = document.createElement("a");
    a.href = item.href;
    if (current === item.href) a.className = "active";
    a.innerHTML = `<span class="icon">${item.icon}</span><span>${item.label}</span>`;
    nav.appendChild(a);
  });

  document.body.appendChild(nav);
})();
