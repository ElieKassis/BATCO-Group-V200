(function () {
  var PAGE = 12;
  var DELAY = 700;
  var buttons = document.querySelectorAll('.filters button');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#grid .card'));
  var count = document.getElementById('count');
  var wrap = document.getElementById('more-wrap');
  var more = document.getElementById('more');
  var loading = document.getElementById('loading');
  var sentinel = document.getElementById('sentinel');
  var filter = 'all';
  var limit = PAGE;
  var ticking = false;
  var busy = false;
  var timer = null;

  function matches(c) {
    return filter === 'all' || c.getAttribute('data-region') === filter;
  }
  function render() {
    var total = 0, shown = 0;
    cards.forEach(function (c) {
      var ok = matches(c);
      if (ok) total++;
      var show = ok && total <= limit;
      c.hidden = !show;
      if (show) shown++;
    });
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
    wrap.hidden = shown >= total;
  }
  function finishLoad() {
    busy = false;
    timer = null;
    loading.hidden = true;
    render();
    onScroll();
  }
  function loadMore() {
    if (busy || wrap.hidden) return;
    busy = true;
    loading.hidden = false;
    limit += PAGE;
    timer = window.setTimeout(finishLoad, DELAY);
  }
  function check() {
    ticking = false;
    if (busy || wrap.hidden) return;
    if (sentinel.getBoundingClientRect().top < window.innerHeight + 400) loadMore();
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(check);
    }
  }
  function setFilter(f) {
    if (timer) { window.clearTimeout(timer); timer = null; }
    busy = false;
    loading.hidden = true;
    filter = f;
    limit = PAGE;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false');
    });
    render();
    onScroll();
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setFilter(b.getAttribute('data-filter')); });
  });
  more.addEventListener('click', loadMore);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  setFilter('all');
})();
