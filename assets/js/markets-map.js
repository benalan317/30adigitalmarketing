// Markets hub map (_includes/coast-map.html). Hovering or focusing a market shows its one-line summary
// under the map. The markers are ordinary links, so a click or tap opens the market page.
(function () {
  var map = document.querySelector('[data-coast-map]');
  if (!map) return;
  var markers = Array.prototype.slice.call(map.querySelectorAll('.cm-marker'));
  var def = map.querySelector('.coast-info-default');
  var act = map.querySelector('.coast-info-active');
  var title = map.querySelector('[data-cm-title]');
  var text = map.querySelector('[data-cm-text]');
  var link = map.querySelector('[data-cm-link]');
  function show(m) {
    markers.forEach(function (x) { x.classList.toggle('is-active', x === m); });
    var name = (m.querySelector('title') || {}).textContent || '';
    title.textContent = name + '.';
    text.textContent = m.getAttribute('data-cm-blurb') || '';
    link.setAttribute('href', m.getAttribute('href'));
    link.textContent = 'Read about ' + name;
    def.hidden = true;
    act.hidden = false;
  }
  markers.forEach(function (m) {
    m.addEventListener('mouseenter', function () { show(m); });
    m.addEventListener('focus', function () { show(m); });
  });
  map.classList.add('is-enhanced');
})();
