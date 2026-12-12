// スライドを1枚ずつめくる
document.querySelectorAll('.carousel').forEach(function (c) {
  var track = c.querySelector('.track');
  var prev = c.querySelector('.prev');
  var next = c.querySelector('.next');
  var num = c.querySelector('.count span');
  var total = track.children.length;
  function index() { return Math.round(track.scrollLeft / track.clientWidth); }
  function update() {
    var i = index();
    num.textContent = i + 1;
    prev.disabled = i === 0;
    next.disabled = i === total - 1;
  }
  function go(d) { track.scrollTo({ left: (index() + d) * track.clientWidth, behavior: 'smooth' }); }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  track.addEventListener('scroll', function () { window.requestAnimationFrame(update); });
  c.tabIndex = 0;
  c.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
  update();
});
