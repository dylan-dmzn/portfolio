(function () {
  var buttons = document.querySelectorAll('.lang button');
  var texts = document.querySelectorAll('[data-fr]');
  var meta = {
    fr: { title: 'Dylan Meziane — Portfolio', desc: 'Portfolio de Dylan Meziane, étudiant en BUT Réseaux & Télécommunications à l’IUT de Béziers, orienté cybersécurité.', label: 'Schéma réseau : Dylan est le nœud central relié à ses trois axes' },
    en: { title: 'Dylan Meziane — Portfolio', desc: 'Portfolio of Dylan Meziane, first-year BUT Networks & Telecommunications student at IUT de Béziers, aiming for cybersecurity.', label: 'Network diagram: Dylan is the central node linked to his focus areas' }
  };

  function setLang(lang) {
    document.documentElement.lang = lang;
    texts.forEach(function (el) { el.textContent = el.getAttribute('data-' + lang); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]').setAttribute('content', meta[lang].desc);
    document.querySelector('.topo').setAttribute('aria-label', meta[lang].label);
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var initial = saved || ((navigator.language || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en');

  buttons.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  setLang(initial === 'en' ? 'en' : 'fr');
})();
