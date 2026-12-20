(function () {
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var $ = function (s) { return document.querySelectorAll(s); };

  /* Langue FR / EN (anglais britannique) */
  var buttons = $('.lang button'), texts = $('[data-fr]');
  var desc = {
    fr: 'Portfolio de Dylan Meziane, étudiant en BUT Réseaux & Télécommunications à l’IUT de Béziers.',
    en: 'Portfolio of Dylan Meziane, first-year BUT Networks & Telecommunications student at IUT de Béziers.'
  };
  function setLang(l) {
    root.lang = l;
    texts.forEach(function (el) { el.textContent = el.getAttribute('data-' + l); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    document.querySelector('meta[name="description"]').setAttribute('content', desc[l]);
    store.set('lang', l);
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  var saved = store.get('lang');
  setLang(saved === 'en' || (!saved && (navigator.language || '').slice(0, 2) !== 'fr') ? 'en' : 'fr');

  /* Animations : actives par défaut, bouton pour les couper */
  var fx = document.querySelector('.fx');
  function setFx(on) { root.classList.toggle('noanim', !on); fx.setAttribute('aria-pressed', String(on)); store.set('fx', on ? '1' : '0'); }
  fx.addEventListener('click', function () { setFx(fx.getAttribute('aria-pressed') !== 'true'); });
  setFx(store.get('fx') !== '0');

  /* Copier l'adresse */
  var copy = document.querySelector('.copy');
  copy.addEventListener('click', function () {
    var done = function () {
      copy.textContent = root.lang === 'en' ? 'Copied ✓' : 'Copié ✓';
      setTimeout(function () { copy.textContent = copy.getAttribute('data-' + root.lang); }, 1800);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(copy.dataset.copy).then(done, function () {});
  });

  /* Menu actif */
  var links = $('.top nav a');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $('main section[id]').forEach(function (s) { spy.observe(s); });

  /* Apparition au fil du scroll */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  $('.rv').forEach(function (el) {
    var i = Array.prototype.indexOf.call(el.parentElement.children, el);
    el.style.setProperty('--d', Math.min(i, 4)); io.observe(el);
  });
  $('.sec').forEach(function (s) { io.observe(s); });

  /* Barre de progression */
  var bar = document.querySelector('.progress'), ticking = false;
  function prog() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var m = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (m > 0 ? scrollY / m : 0) + ')'; ticking = false;
    });
  }
  addEventListener('scroll', prog, { passive: true }); prog();
})();
