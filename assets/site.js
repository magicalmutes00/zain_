(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sticky nav: transparent at top, white after scroll */
  var nav = document.querySelector('.nav');
  function syncNav() {
    if (!nav) return;
    var scrolled = window.scrollY > 10;
    nav.classList.toggle('is-scrolled', scrolled);
    updateActiveLinkColor(scrolled);
  }
  if (nav) {
    syncNav();
    window.addEventListener('scroll', syncNav, { passive: true });
  }

  function updateActiveLinkColor(scrolled) {
    var activeLink = document.querySelector('.nav__links a[aria-current="page"]');
    if (!activeLink) return;
    if (scrolled) {
      activeLink.style.setProperty('color', '#DB7418', 'important');
    } else {
      activeLink.style.removeProperty('color');
    }
  }

  /* Skeleton loading effect for internal page navigation */
  var body = document.body;
  var overlay = null;

  function buildOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'page-skeleton';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
      '<div class="page-skeleton__nav">' +
        '<div class="page-skeleton__brand">' +
          '<span class="sk sk--mark"></span>' +
          '<span class="page-skeleton__brand-lines"><span class="sk sk--brand"></span><span class="sk sk--tag"></span></span>' +
        '</div>' +
        '<div class="page-skeleton__links">' +
          '<span class="sk sk--pill"></span><span class="sk sk--pill"></span><span class="sk sk--pill"></span><span class="sk sk--pill"></span><span class="sk sk--pill"></span>' +
        '</div>' +
        '<span class="sk sk--cta"></span>' +
      '</div>' +
      '<div class="page-skeleton__hero">' +
        '<div class="page-skeleton__hero-inner">' +
          '<span class="sk sk--kicker"></span>' +
          '<span class="sk sk--h1"></span>' +
          '<span class="sk sk--h1 sk--h1-short"></span>' +
          '<span class="sk sk--line"></span>' +
          '<span class="sk sk--line sk--line-short"></span>' +
          '<div class="page-skeleton__actions"><span class="sk sk--btn"></span><span class="sk sk--btn sk--btn-outline"></span></div>' +
        '</div>' +
      '</div>' +
      '<div class="page-skeleton__body">' +
        '<div class="page-skeleton__grid">' +
          '<div class="page-skeleton__card"><span class="sk sk--card-title"></span><span class="sk sk--line"></span><span class="sk sk--line sk--line-short"></span></div>' +
          '<div class="page-skeleton__card"><span class="sk sk--card-title"></span><span class="sk sk--line"></span><span class="sk sk--line sk--line-short"></span></div>' +
          '<div class="page-skeleton__card"><span class="sk sk--card-title"></span><span class="sk sk--line"></span><span class="sk sk--line sk--line-short"></span></div>' +
        '</div>' +
      '</div>';
    body.appendChild(overlay);
    return overlay;
  }

  function showOverlay() {
    buildOverlay();
    overlay.classList.add('is-active');
    body.classList.add('is-page-loading');
  }

  function hideOverlay() {
    body.classList.remove('is-page-loading');
    if (overlay) overlay.classList.remove('is-active');
  }

  if (!reduce) {
    buildOverlay();

    window.addEventListener('pageshow', function () {
      hideOverlay();
    });

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var link = e.target.closest ? e.target.closest('a[href]') : null;
      if (!link) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      if (/^(mailto:|tel:|javascript:)/i.test(href)) return;
      var url;
      try { url = new URL(link.href, window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) return;
      // same-page hash
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
      // same-page no-op
      if (url.pathname === window.location.pathname && url.search === window.location.search && !url.hash) return;
      e.preventDefault();
      showOverlay();
      // Allow the skeleton to paint before navigating.
      window.setTimeout(function () { window.location.href = url.href; }, 120);
    });
  } else {
    window.addEventListener('pageshow', function () { hideOverlay(); });
  }
})();
