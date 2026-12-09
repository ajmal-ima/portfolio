// Hides time-limited blocks (data-until="ISO date") once that moment has passed.
(function () {
  var now = Date.now();
  document.querySelectorAll('[data-until]').forEach(function (el) {
    var t = Date.parse(el.getAttribute('data-until'));
    if (!isNaN(t) && now > t) el.hidden = true;
  });
})();
