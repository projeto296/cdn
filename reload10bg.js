(function () {
  if (window.top !== window || sessionStorage.getItem('agt_bg10_done')) return;
  sessionStorage.setItem('agt_bg10_done', '1');

  var base = location.href.split('#')[0];
  var sep = base.indexOf('?') < 0 ? '?' : '&';
  var i = 0;

  var timer = setInterval(function () {
    var f = document.createElement('iframe');
    f.style.display = 'none';
    f.src = base + sep + 'bg10=' + (++i) + '&t=' + Date.now();
    document.documentElement.appendChild(f);
    setTimeout(function () { f.remove(); }, 3000);
    if (i >= 10) clearInterval(timer);
  }, 300);
})();
