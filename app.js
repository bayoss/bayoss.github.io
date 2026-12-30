(function () {
  'use strict';

  var root = document.documentElement;
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0e1714' : '#f6f4ed');
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('bayoss-theme', next); } catch (e) {}
    });
  }

  var menuToggle = document.getElementById('menu-toggle');
  var navLinks = document.getElementById('nav-links');
  function closeMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '打开菜单');
  }
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Project filter & search
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var search = document.getElementById('project-search');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.repo-card'));
  var count = document.getElementById('result-count');
  var empty = document.getElementById('empty-state');
  var activeCategory = 'all';

  function updateProjects() {
    var q = search ? search.value.trim().toLowerCase() : '';
    var visible = 0;
    cards.forEach(function (card) {
      var catOk = activeCategory === 'all' || card.getAttribute('data-category') === activeCategory;
      var haystack = (card.getAttribute('data-search') + ' ' + card.textContent).toLowerCase();
      var qOk = !q || haystack.indexOf(q) !== -1;
      var show = catOk && qOk;
      card.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = '显示 ' + visible + ' / ' + cards.length + ' 个仓库';
    if (empty) empty.hidden = visible !== 0;
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCategory = btn.getAttribute('data-filter') || 'all';
      filters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      updateProjects();
    });
  });
  if (search) search.addEventListener('input', updateProjects);
  updateProjects();

  // Toast + copy WeChat ID
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
  }

  var copyBtn = document.getElementById('copy-wechat');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = 'nodexy';
      function done() { showToast('已复制微信号 nodexy，添加时记得备注组织 / 项目'); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { showToast('微信号：nodexy'); }
    document.body.removeChild(ta);
  }

  // Scroll reveal
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
