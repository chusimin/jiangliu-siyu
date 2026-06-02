/* ===== 可点击原型 · 路由 + 外壳注入 + 过场 ===== */
(function () {
  var TABS = { home: 0, pattern: 1, shop: 2, profile: 3 };

  function navTo(target, dir) {
    try { sessionStorage.setItem('pf_dir', dir || 'fwd'); } catch (e) {}
    if (dir === 'back') { history.back(); return; }
    // 轻微延时让按下反馈可见
    setTimeout(function () { location.href = target + '-preview.html'; }, 90);
  }

  function toast(msg) {
    var screen = document.querySelector('.pf-screen') || document.body;
    var t = screen.querySelector('.pf-toast');
    if (!t) { t = document.createElement('div'); t.className = 'pf-toast'; screen.appendChild(t); }
    t.textContent = msg || '该功能正式版上线后开放，敬请期待 ❖';
    t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 1700);
  }

  // 点击路由：data-nav="home" 跳转 / "back" 返回 / "tab:shop" 切Tab / "toast:消息" 提示
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-nav]');
    if (!el) return;
    var v = el.getAttribute('data-nav');
    if (!v) return;
    if (v === 'back') return navTo(null, 'back');
    if (v.indexOf('toast:') === 0) return toast(v.slice(6));
    if (v.indexOf('tab:') === 0) return navTo(v.slice(4), 'tab');
    navTo(v, 'fwd');
  });

  // 注入状态栏内容 + home 指示条 + 进场过场
  document.addEventListener('DOMContentLoaded', function () {
    var sb = document.querySelector('.pf-statusbar');
    if (sb && !sb.dataset.filled) {
      sb.dataset.filled = '1';
      sb.innerHTML =
        '<span>9:41</span>' +
        '<span class="r"><span class="pf-sig"><i></i><i></i><i></i><i></i></span>' +
        '<span style="font-size:12px;font-weight:700">5G</span>' +
        '<span class="pf-bat"><i></i></span></span>';
    }
    var screen = document.querySelector('.pf-screen');
    if (screen && !screen.querySelector('.pf-home-ind')) {
      var hi = document.createElement('div'); hi.className = 'pf-home-ind'; screen.appendChild(hi);
    }
    var dir = 'fwd';
    try { dir = sessionStorage.getItem('pf_dir') || 'fwd'; } catch (e) {}
    if (screen) screen.classList.add(dir === 'back' ? 'enter-back' : (dir === 'tab' ? 'enter-tab' : 'enter-fwd'));
  });
})();
