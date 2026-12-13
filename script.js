// ハンバーガーメニュー(PC・スマホ共通。右から開く)
(function () {
  var body = document.body;
  var btn = document.querySelector('.hamburger');
  var drawer = document.getElementById('drawer');

  function setOpen(open) {
    body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    drawer.setAttribute('aria-hidden', String(!open));
  }

  btn.addEventListener('click', function () {
    setOpen(!body.classList.contains('menu-open'));
  });

  // 「×」・黒い背景・メニュー内のリンクを押したら閉じる
  document.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', function () { setOpen(false); });
  });

  // Escキーでも閉じる
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// 施工事例の手動切り替え
(function () {
  var carousel = document.querySelector('.works-carousel');
  if (!carousel) return;
  var slides = Array.from(carousel.querySelectorAll('.work'));
  var controls = carousel.querySelector('.works-controls');
  var dots = Array.from(carousel.querySelectorAll('.works-dots button'));
  var current = 0;
  var busy = false;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) { slide.hidden = i !== current; });
    dots.forEach(function (dot, i) { dot.setAttribute('aria-pressed', String(i === current)); });
  }
  function move(index, direction) {
    var next = (index + slides.length) % slides.length;
    if (busy || next === current) return;
    if (reducedMotion.matches) { show(next); return; }
    busy = true;
    var outgoing = slides[current];
    var exitClass = direction > 0 ? 'works-exit-next' : 'works-exit-prev';
    var enterClass = direction > 0 ? 'works-enter-next' : 'works-enter-prev';
    outgoing.classList.add(exitClass);
    window.setTimeout(function () {
      outgoing.classList.remove(exitClass);
      show(next);
      var incoming = slides[current];
      incoming.classList.add(enterClass);
      window.setTimeout(function () {
        incoming.classList.remove(enterClass);
        busy = false;
      }, 350);
    }, 250);
  }
  carousel.querySelector('.works-prev').addEventListener('click', function () { move(current - 1, -1); });
  carousel.querySelector('.works-next').addEventListener('click', function () { move(current + 1, 1); });
  dots.forEach(function (dot, i) { dot.addEventListener('click', function () { move(i, i > current ? 1 : -1); }); });
  show(0);
  controls.hidden = false;
})();

// ファーストビューを過ぎたら先頭へ戻るボタンを表示
(function () {
  var button = document.querySelector('.back-to-top');
  var firstView = document.querySelector('.fv');
  if (!button || !firstView) return;
  function updateButton() {
    button.hidden = firstView.getBoundingClientRect().bottom > 0;
  }
  window.addEventListener('scroll', updateButton, { passive: true });
  window.addEventListener('resize', updateButton);
  button.addEventListener('click', function () {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });
  updateButton();
})();

// スクロールアニメーション(AOS)
if (window.AOS) {
  AOS.init({ duration: 800, once: true, offset: 80 });
}
