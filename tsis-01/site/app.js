(function () {
    'use strict';
  
    var STORAGE_KEY = 'portfolio-language';
    var DEFAULT_LANGUAGE = 'en';
    var translations = window.TRANSLATIONS || {};
    var currentLanguage = DEFAULT_LANGUAGE;
  
    function isSupported(lang) {
      return typeof lang === 'string' &&
        Object.prototype.hasOwnProperty.call(translations, lang);
    }
  
    function readStoredLanguage() {
      try {
        var value = window.sessionStorage.getItem(STORAGE_KEY);
        return isSupported(value) ? value : null;
      } catch (error) {
        return null;
      }
    }
  
    function storeLanguage(lang) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, lang);
      } catch (error) {
        /* Storage unavailable: the choice still works until the page closes. */
      }
    }
  
    function lookup(lang, key) {
      var primary = translations[lang];
      if (primary && typeof primary[key] === 'string') {
        return primary[key];
      }
      var fallback = translations[DEFAULT_LANGUAGE];
      if (fallback && typeof fallback[key] === 'string') {
        return fallback[key];
      }
      return null;
    }
  
    function applyLanguage(lang, announce) {
      if (!isSupported(lang)) {
        lang = DEFAULT_LANGUAGE;
      }
      currentLanguage = lang;
  
      document.documentElement.setAttribute('lang', lang);
  
      var title = lookup(lang, 'meta.title');
      if (title) {
        document.title = title;
      }
  
      var textNodes = document.querySelectorAll('[data-i18n]');
      for (var i = 0; i < textNodes.length; i++) {
        var value = lookup(lang, textNodes[i].getAttribute('data-i18n'));
        if (value !== null) {
          textNodes[i].textContent = value;
        }
      }
  
      var labelNodes = document.querySelectorAll('[data-i18n-aria-label]');
      for (var j = 0; j < labelNodes.length; j++) {
        var label = lookup(lang, labelNodes[j].getAttribute('data-i18n-aria-label'));
        if (label !== null) {
          labelNodes[j].setAttribute('aria-label', label);
        }
      }
  
      var contentNodes = document.querySelectorAll('[data-i18n-content]');
      for (var k = 0; k < contentNodes.length; k++) {
        var content = lookup(lang, contentNodes[k].getAttribute('data-i18n-content'));
        if (content !== null) {
          contentNodes[k].setAttribute('content', content);
        }
      }
  
      var buttons = document.querySelectorAll('.lang-btn[data-lang]');
      for (var b = 0; b < buttons.length; b++) {
        var isActive = buttons[b].getAttribute('data-lang') === lang;
        buttons[b].setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }
  
      if (announce) {
        var status = document.getElementById('lang-status');
        var message = lookup(lang, 'lang.status');
        if (status && message) {
          status.textContent = message;
        }
      }
  
      storeLanguage(lang);
    }
  
    function init() {
      var switcher = document.querySelector('.lang-switch');
      if (switcher) {
        switcher.addEventListener('click', function (event) {
          var target = event.target;
          var button = target && target.closest ? target.closest('[data-lang]') : null;
          if (!button) {
            return;
          }
          var lang = button.getAttribute('data-lang');
          if (lang !== currentLanguage) {
            applyLanguage(lang, true);
          }
        });
      }
  
      applyLanguage(readStoredLanguage() || DEFAULT_LANGUAGE, false);
    }
  
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();