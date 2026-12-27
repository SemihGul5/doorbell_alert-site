// Dil: ?lang=en|tr > kayıtlı seçim > tarayıcı dili. Varsayılan Türkçe.
(function () {
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('siteLanguage'); } catch (e) {}
  var nav = (navigator.language || 'tr').toLowerCase();
  var lang = q === 'en' || q === 'tr' ? q : saved || (nav.indexOf('tr') === 0 ? 'tr' : 'en');
  function apply(l) {
    var h = document.documentElement;
    h.classList.remove('lang-tr', 'lang-en');
    h.classList.add('lang-' + l);
    h.lang = l;
    var t = document.querySelector('meta[name="su-title-' + l + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === l));
    });
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.getAttribute('data-set-lang');
        try { localStorage.setItem('siteLanguage', lang); } catch (e) {}
        apply(lang);
      });
    });
  });
})();
