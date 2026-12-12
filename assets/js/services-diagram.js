// Services hub diagram (_includes/visibility-system.html). Turns the numbered list into a route with one
// open step at a time. Hover, focus, or a tap opens a step. Without this script the list shows in full.
(function () {
  var fig = document.querySelector('[data-vs]');
  if (!fig) return;
  var stops = Array.prototype.slice.call(fig.querySelectorAll('.vs-stop'));
  var items = stops.map(function (b) { return b.closest('li'); });
  function open(i) {
    fig.setAttribute('data-active', String(i + 1));
    stops.forEach(function (b, n) {
      var on = n === i;
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
      items[n].classList.toggle('is-active', on);
    });
  }
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  stops.forEach(function (b, i) {
    b.addEventListener('click', function () { open(i); });
    b.addEventListener('focus', function () { open(i); });
    if (fine) b.addEventListener('mouseenter', function () { open(i); });
    b.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % stops.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + stops.length) % stops.length;
      if (n !== null) { e.preventDefault(); stops[n].focus(); }
    });
  });
  fig.classList.add('is-enhanced');
  open(0);
})();
