(function () {
  var KEY = 'fundwell-thumbnail-picks';
  var bar = document.querySelector('.topbar');
  function setTop() { document.documentElement.style.setProperty('--topbar-h', bar.offsetHeight + 'px'); }
  setTop(); window.addEventListener('resize', setTop);
  var sets = Array.prototype.slice.call(document.querySelectorAll('.pick'));
  var count = document.getElementById('pick-count');
  var copyBtn = document.getElementById('pick-copy');
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

  sets.forEach(function (set) {
    var name = set.querySelector('input').name;
    if (saved[name]) {
      var input = set.querySelector('input[value="' + saved[name] + '"]');
      if (input) input.checked = true;
    }
  });

  function update() {
    var picked = 0;
    sets.forEach(function (set) {
      var c = set.querySelector('input:checked');
      var name = set.querySelector('input').name;
      if (c) { picked++; saved[name] = c.value; } else { delete saved[name]; }
    });
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    count.textContent = picked + ' of ' + sets.length + ' posts picked';
  }

  document.addEventListener('change', function (e) {
    if (e.target.matches('.pick input')) update();
  });

  copyBtn.addEventListener('click', function () {
    var lines = sets.map(function (set, i) {
      var c = set.querySelector('input:checked');
      return (i + 1) + '. ' + set.dataset.title + ': ' + (c ? c.value : 'not picked yet');
    });
    var text = 'Fundwell blog thumbnail picks\n\n' + lines.join('\n');
    var done = function () { copyBtn.textContent = 'Copied'; setTimeout(function () { copyBtn.textContent = 'Copy my picks'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy your picks:', text); });
    } else { window.prompt('Copy your picks:', text); }
  });

  // Clicking a design that is already ticked clears it.
  document.addEventListener("pointerdown", function (e) {
    var opt = e.target.closest(".opt");
    if (opt) opt.dataset.was = opt.querySelector("input").checked ? "1" : "";
  });
  document.addEventListener("click", function (e) {
    var opt = e.target.closest(".opt");
    if (!opt || opt.dataset.was !== "1") return;
    e.preventDefault();
    opt.dataset.was = "";
    opt.querySelector("input").checked = false;
    update();
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === " " || e.key === "Enter") && e.target.matches(".pick input:checked")) {
      e.preventDefault();
      e.target.checked = false;
      update();
    }
  });

  update();
})();
