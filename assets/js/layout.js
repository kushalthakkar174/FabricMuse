/* Shared header, footer, bag, search and menu. Loaded first inside <body> on every page,
   so there is one copy to edit instead of seven. */
(function () {
  const root = document.documentElement;
  let theme = 'light';
  try { theme = localStorage.getItem('theme') || 'light'; } catch {}
  root.classList.toggle('dark', theme === 'dark');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('motion');

  const I = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bag: '<path d="M5 8h14l1 13H4z"/><path d="M9 11V7a3 3 0 0 1 6 0v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
    menu: '<path d="M3 8h18M3 16h18"/>',
    x: '<path d="m5 5 14 14M19 5 5 19"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
    left: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
    right: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    filter: '<path d="M3 7h18M6 12h12M10 17h4"/>'
  };
  const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const mark = (c) => `<svg class="${c}" viewBox="0 4 112 88" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="butt"><path d="M44 14H40Q26 14 26 28V35.5M26 54.5V88"/><path d="M8 45H44Q56 45 56 57V88M56 57Q56 45 68 45Q80 45 80 57V88M80 57Q80 45 92 45Q104 45 104 57V88"/></g></svg>`;
  const word = (c) => `<svg class="${c}" viewBox="0 0 506 84" aria-hidden="true"><path fill="currentColor" d="M19.7 80H5.4V13H19.7ZM48.2 55H10.4V42.3H48.2ZM53.9 25.7H10.4V13H53.9ZM103.8 80H95.4Q92.8 80 90.5 79.1Q88.2 78.2 86.7 76.2Q85.3 74.1 85.3 70.6V53.7L85.7 51.7Q85.7 47.2 84.2 44.7Q82.7 42.2 77.7 42.2Q73 42.2 69 44.6Q65 46.9 62.4 50.6L55.2 40.2Q57.6 37.5 61.1 35.2Q64.6 32.9 69 31.5Q73.5 30 78.7 30Q88 30 93.1 34.8Q98.3 39.7 98.3 48.9V65.7Q98.3 67.3 98.9 67.9Q99.6 68.6 100.9 68.6H103.8ZM69.4 81.1Q63.7 81.1 60.1 78Q56.5 75 56.5 69.1Q56.5 63.5 60 60.1Q63.6 56.6 70.5 54.2L86.8 48.1L88.1 56.6L74.9 62.1Q72 63.3 70.8 64.4Q69.7 65.6 69.7 67Q69.7 68.7 70.9 69.7Q72.2 70.6 74.7 70.6Q77.2 70.6 79.2 70Q81.2 69.3 82.5 68.1Q83.9 66.9 84.6 65.2Q85.3 63.5 85.3 61.2L85.6 66Q84.9 69.3 83.1 72.8Q81.4 76.2 78.1 78.7Q74.7 81.1 69.4 81.1ZM137.7 81.1Q132 81.1 128.8 78.5Q125.6 75.9 124.2 71.8Q122.8 67.8 122.3 63.3L122.7 58.2Q122.7 62.2 123.8 64.8Q124.8 67.4 126.9 68.7Q129 69.9 132 69.9Q136.9 69.9 139.8 66.2Q142.6 62.5 142.6 55.5Q142.6 48.5 139.8 44.8Q136.9 41.1 132 41.1Q129 41.1 126.9 42.4Q124.8 43.7 123.8 46.3Q122.7 48.9 122.7 52.9L122.3 47.8Q122.8 43.3 124.3 39.2Q125.9 35.1 129.3 32.6Q132.6 30 138.3 30Q144 30 148.3 33Q152.5 36 154.8 41.7Q157.2 47.4 157.2 55.5Q157.2 63.6 154.8 69.3Q152.4 75.1 148.1 78.1Q143.7 81.1 137.7 81.1ZM122.7 80H108.4V13H122.7ZM177 80H162.7V31H177ZM177 54.1 176.6 49Q177 45.6 178.1 42.2Q179.2 38.9 181.2 36.1Q183.1 33.3 186 31.6Q188.9 30 192.8 30Q198.3 30 201.1 33.2Q204 36.5 204 42.3Q204 46.2 203 49.2Q202.1 52.3 201.2 53.7H187.4Q188.8 52.3 189.8 50Q190.9 47.7 190.9 45.6Q190.9 43.5 189.9 42.1Q188.9 40.7 186.5 40.7Q184.1 40.7 181.9 42.4Q179.7 44 178.4 47Q177 50 177 54.1ZM222 25.2H207.7V13H222ZM222 80H207.7V31H222ZM252.2 81Q244.7 81 239.2 77.8Q233.7 74.5 230.6 68.7Q227.6 62.9 227.6 55.5Q227.6 48 230.6 42.2Q233.7 36.5 239.2 33.3Q244.7 30 252.2 30Q261 30 266.9 34.2Q272.8 38.5 275 44.8L263.1 51.7Q262.3 47.2 259.8 44.5Q257.3 41.9 252.7 41.9Q249.6 41.9 247.2 43.4Q244.8 45 243.5 48Q242.2 51 242.2 55.5Q242.2 60 243.5 63Q244.8 66.1 247.2 67.6Q249.6 69.1 252.7 69.1Q257.3 69.1 259.8 66.5Q262.3 63.9 263.1 59.3L275 66.2Q272.8 72.5 266.9 76.8Q261 81 252.2 81ZM294.2 80H279.9V13H298.8L309.7 37.9L316 57.8L322.3 37.9L333.2 13H352.1V80H337.8V54.9L339.8 27.9L331.8 50.2L323.5 68.4H308.5L300.2 50.2L292.1 27.9L294.2 54.9ZM375.1 81Q370.4 81 367 79.2Q363.7 77.3 361.8 73.8Q360 70.2 360 65.2V31H374.3V60.2Q374.3 64.7 376 67.3Q377.6 69.9 382.5 69.9Q385.9 69.9 387.8 68.6Q389.8 67.3 390.6 64.7Q391.4 62.1 391.4 58.1L391.9 63.2Q391.4 67.7 389.6 71.8Q387.7 75.8 384.2 78.4Q380.7 81 375.1 81ZM405.7 80H391.4V31H405.7ZM435.4 81Q430 81 425.1 79.7Q420.2 78.5 416.5 76.3Q412.8 74 410.6 71.1L417.2 61.4Q419.3 63.5 422.2 65.6Q425.2 67.6 428.6 68.9Q432.1 70.1 435.8 70.1Q438.7 70.1 440.4 69.1Q442 68.2 442 66.3Q442 64.4 440 63.4Q437.9 62.4 434 61.4L427.4 59.8Q423 58.6 419.5 56.9Q416.1 55.2 414.1 52.4Q412.2 49.7 412.2 45.4Q412.2 38.1 417.6 34.1Q423 30.1 432 30.1Q440 30.1 445.6 32.9Q451.1 35.8 453.7 39L447.3 48.6Q443.7 44.9 439.4 42.9Q435.1 40.9 430.8 40.9Q428.2 40.9 426.7 41.9Q425.2 42.8 425.2 44.6Q425.2 46.5 427.1 47.6Q428.9 48.7 433.8 50L439.3 51.5Q447.4 53.7 451.1 57.1Q454.8 60.5 454.8 66.1Q454.8 70.8 452.3 74.1Q449.8 77.5 445.5 79.2Q441.2 81 435.4 81ZM482.8 81Q475 81 469.4 77.8Q463.7 74.6 460.7 68.8Q457.7 63 457.7 55.5Q457.7 47.9 460.7 42.2Q463.7 36.4 469.1 33.2Q474.5 30 481.6 30Q489.4 30 494.6 33.1Q499.8 36.2 502.4 41.5Q505 46.8 505 53.2Q505 54.8 504.8 56.6Q504.7 58.3 504.5 59.2H467.9V51H494.5L492.2 52.9Q492.2 47.1 489.6 44Q487 41 481.7 41Q476.7 41 473.8 44.1Q471 47.1 471 53.2V56.9Q471 61.2 472.5 63.9Q474 66.7 476.7 68.1Q479.5 69.4 483 69.4Q486.5 69.4 488.9 68.5Q491.3 67.6 492.9 65.9Q494.5 64.3 495.4 62.2L504.1 70.9Q501.4 74.8 496.2 77.9Q491.1 81 482.8 81Z"/></svg>`;

  const page = location.pathname.split('/').pop() || 'index.html';
  const nav = [['products.html', 'Shop'], ['products.html?gender=men', 'Men'], ['products.html?gender=women', 'Women'], ['about.html', 'About'], ['services.html', 'Help'], ['contact.html', 'Contact']];
  const a = ([h, t], c = '') => `<a href="${h}" class="${c}"${h === page + location.search ? ' aria-current="page"' : ''}>${t}</a>`;

  document.currentScript.insertAdjacentHTML('afterend', `
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-ink focus:text-paper focus:p-3">Skip to content</a>
  <header class="head" id="head">
    <div class="gut h-full flex items-center justify-between gap-4">
      <div class="flex items-center flex-1">
        <button class="icobtn lg:hidden -ml-3" data-open="menu" aria-label="Open menu">${icon('menu')}</button>
        <nav class="hidden lg:flex items-center gap-7 font-medium" aria-label="Main">${nav.map((n) => a(n, 'py-1')).join('')}</nav>
      </div>
      <a href="index.html" aria-label="FabricMuse home" class="flex items-center gap-3">${mark('h-7 w-auto')}${word('h-5 w-auto hidden sm:block')}</a>
      <div class="flex items-center justify-end flex-1 -mr-3">
        <button class="icobtn" data-open="search" aria-label="Search">${icon('search')}</button>
        <button class="icobtn hidden lg:inline-grid" data-theme aria-label="Switch between light and dark">${icon(theme === 'dark' ? 'sun' : 'moon')}</button>
        <a class="icobtn hidden lg:inline-grid" href="auth.html" aria-label="Account">${icon('user')}</a>
        <button class="icobtn" data-open="bag" aria-label="Open bag">${icon('bag')}<span class="count" id="bagCount"></span></button>
      </div>
    </div>
  </header>

  <dialog class="sheet full" id="menu" aria-label="Menu">
    <div class="gut h-full flex flex-col">
      <div class="flex items-center justify-between shrink-0" style="height:var(--head-h)">${mark('h-7 w-auto')}<button class="icobtn -mr-3" data-close aria-label="Close menu">${icon('x')}</button></div>
      <nav class="flex flex-col items-start gap-3 my-auto" aria-label="Mobile">${[['index.html', 'Home'], ...nav].map((n) => a(n, 'h-lg')).join('')}</nav>
      <div class="flex gap-3 pb-8"><a class="btn flex-1" href="auth.html">Account</a><button class="btn ghost flex-1" data-theme-text>Light / Dark</button></div>
    </div>
  </dialog>

  <dialog class="sheet full" id="search" aria-label="Search" style="height:auto">
    <div class="gut pb-10 scrolly" style="max-height:100dvh" data-lenis-prevent>
      <form id="searchForm" class="flex items-center gap-3 pt-4">
        ${icon('search')}
        <label for="searchInput" class="sr-only">Search the shop</label>
        <input id="searchInput" class="field h-md" type="search" placeholder="Linen, boots, olive" autocomplete="off" />
        <button type="button" class="icobtn -mr-3" data-close aria-label="Close search">${icon('x')}</button>
      </form>
      <div id="searchOut" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8"></div>
    </div>
  </dialog>

  <dialog class="sheet" id="bag" aria-label="Your bag">
    <div class="h-full flex flex-col">
      <div class="px-6 flex items-center justify-between shrink-0" style="height:var(--head-h)"><h2 class="h-md">Your bag</h2><button class="icobtn -mr-3" data-close aria-label="Close bag">${icon('x')}</button></div>
      <div id="bagItems" class="scrolly flex-1 px-6" data-lenis-prevent></div>
      <div id="bagFoot" class="px-6 pb-6 pt-4 border-t rule shrink-0"></div>
    </div>
  </dialog>
  <div class="toast" id="toast" role="status"></div>`);

  const col = (t, links) => `<nav class="md:col-span-2 flex flex-col items-start gap-2" aria-label="${t} links"><p class="font-semibold mb-1">${t}</p>${links.map(([h, l]) => `<a class="soft hover:text-ink" href="${h}">${l}</a>`).join('')}</nav>`;
  const footer = `
  <footer class="border-t rule">
    <div class="gut pt-16 pb-8">
      <div class="grid gap-12 md:grid-cols-12">
        <form id="newsForm" class="md:col-span-5" novalidate>
          <h2 class="h-md">New cloth, once a month.</h2>
          <div class="flex items-end gap-4 mt-5 max-w-md">
            <div class="flex-1 min-w-0"><label class="lab" for="newsEmail">Email</label><input class="field" id="newsEmail" type="email" autocomplete="email" placeholder="you@example.com" aria-describedby="newsErr"/></div>
            <button class="btn">Sign up</button>
          </div>
          <p class="err mt-1" id="newsErr" role="alert"></p>
        </form>
        <span class="hidden md:block md:col-span-1"></span>
        ${col('Shop', [['products.html', 'Everything'], ['products.html?gender=men', 'Men'], ['products.html?gender=women', 'Women'], ['products.html?offer=1', 'Reduced']])}
        ${col('Help', [['services.html#delivery', 'Delivery'], ['services.html#returns', 'Returns'], ['services.html#sizes', 'Size guide'], ['auth.html', 'Orders']])}
        <address class="md:col-span-2 not-italic flex flex-col items-start gap-2"><p class="font-semibold mb-1">Find us</p>
          <span class="soft">Ahmedabad, Gujarat 382481</span><a class="soft hover:text-ink" href="tel:+911122334455">+91 1122334455</a><a class="soft hover:text-ink" href="contact.html">Write to us</a></address>
      </div>
      ${word('w-full h-auto mt-16')}
      <div class="flex flex-wrap justify-between gap-x-8 gap-y-2 mt-8 text-sm soft"><p>&copy; ${new Date().getFullYear()} FabricMuse. A demo store by Kushal Thakkar. No real orders are taken.</p><a class="hover:text-ink" href="https://unsplash.com/license" rel="noopener">Photos from Unsplash</a></div>
    </div>
  </footer>`;

  window.FM_UI = { icon, mark, word, footer };
})();
