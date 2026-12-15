(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('#grid .card'));
  var buttons = document.querySelectorAll('.filters button');
  var count = document.getElementById('count');
  var canReveal = 'IntersectionObserver' in window;
  var io = null;

  if (canReveal) {
    document.documentElement.classList.add('js-reveal');
    // Keep image addresses out of the page until a project is on screen.
    cards.forEach(function (c) {
      var img = c.querySelector('img');
      if (img) {
        img.setAttribute('data-src', img.getAttribute('src'));
        img.removeAttribute('src');
      }
    });
    io = new IntersectionObserver(function (entries) {
      var seen = entries.filter(function (e) { return e.isIntersecting; });
      seen.sort(function (a, b) { return cards.indexOf(a.target) - cards.indexOf(b.target); });
      seen.forEach(function (e, k) {
        var c = e.target;
        var img = c.querySelector('img');
        if (img && !img.getAttribute('src')) img.setAttribute('src', img.getAttribute('data-src'));
        c.style.transitionDelay = (k * 0.08) + 's';
        c.classList.add('in');
        io.unobserve(c);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    cards.forEach(function (c) {
      c.classList.add('reveal');
      io.observe(c);
    });
  }

  function apply(f) {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = f === 'all' || c.getAttribute('data-region') === f;
      c.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false');
    });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
  });
  apply('all');
})();
