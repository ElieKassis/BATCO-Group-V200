(function () {
  if (!('IntersectionObserver' in window)) return;
  var sel = '.svc, .office, .news-item, .lib-item, .gal, .mv-card, .member, .cert-row, .stat, .profile-box, .logo-box';
  var items = Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function (el) {
    return !el.closest('#grid');
  });
  if (!items.length) return;
  document.documentElement.classList.add('js-reveal');
  var io = new IntersectionObserver(function (entries) {
    var seen = entries.filter(function (e) { return e.isIntersecting; });
    seen.sort(function (a, b) { return items.indexOf(a.target) - items.indexOf(b.target); });
    seen.forEach(function (e, k) {
      var el = e.target;
      el.style.transitionDelay = (k * 0.22) + 's';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
  items.forEach(function (el) {
    el.classList.add('reveal');
    io.observe(el);
  });
})();
