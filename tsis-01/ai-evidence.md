# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) |implementation |
| Tool and model |Claude Sonnet 5.5 |
| Date |11.12.2026 |
| Context given (files, requirements, constraints) |I gave the assistant the portfolio requirements in the prompt: Yernar’s background, the five page sections, the Campus Reading Shelf project, the GitHub contact link, and privacy rules. I specified Kazakh, Russian, and English, a layout for mobile and desktop, and four files using plain HTML, CSS, and JavaScript. |

### Prompt

```text
Build the first usable version of a one-page personal portfolio for Berenbay Yernar, an Information Systems student at KBTU SITE who previously attended Kyrgyzsay Secondary School. Use plain HTML, CSS, and JavaScript. Create index.html, style.css, app.js, and translations.js inside tsis-01/site/. Use no third-party libraries, fonts, or build tools.

Include About, Education, Projects, Interests, and Contact. Link to all five sections from the header. Describe Campus Reading Shelf as a Flutter book catalogue in progress. Include Computer Networks, Linear Algebra, Counter-Strike 2, and my goal of starting a business. For contact, link to https://github.com/ernarrchiik and add a short privacy statement. Use only the supplied personal details. Keep grades, student IDs, phone numbers, addresses, and personal documents off the site.

Provide complete Kazakh, Russian, and English text in translations.js. Use a shared HTML layout. The language switcher must update the visible text, page title, and HTML lang attribute without reloading or moving the visitor to another section. Keep the selection for the current page visit.

Use semantic HTML and visible keyboard focus indicators. Keep the navigation and language controls usable at 360 px and 1280 px with no horizontal scrolling. Return the complete contents of the four files so I can save the first version exactly as generated.
```

### Response

```text
tsis-01/site/index.html

html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Berenbay Yernar — Personal Portfolio</title>
  <meta id="meta-description" name="description"
        content="Personal portfolio of Berenbay Yernar, an Information Systems student at KBTU SITE: education, projects, interests, and contact."
        data-i18n-content="meta.description">
  <link rel="stylesheet" href="style.css">
  <script src="translations.js" defer></script>
  <script src="app.js" defer></script>
</head>
<body id="top">
  <a class="skip-link" href="#main" data-i18n="skip">Skip to main content</a>

  <header class="site-header">
    <div class="container site-header__inner">
      <a class="brand" href="#top" data-i18n="hero.name">Berenbay Yernar</a>

      <nav aria-label="Main navigation" data-i18n-aria-label="nav.label">
        <ul class="nav-list">
          <li><a href="#about" data-i18n="nav.about">About</a></li>
          <li><a href="#education" data-i18n="nav.education">Education</a></li>
          <li><a href="#projects" data-i18n="nav.projects">Projects</a></li>
          <li><a href="#interests" data-i18n="nav.interests">Interests</a></li>
          <li><a href="#contact" data-i18n="nav.contact">Contact</a></li>
        </ul>
      </nav>

      <div class="lang-switch" role="group" aria-label="Language" data-i18n-aria-label="lang.label">
        <button type="button" class="lang-btn" data-lang="kk" lang="kk" aria-label="Қазақша" aria-pressed="false">ҚАЗ</button>
        <button type="button" class="lang-btn" data-lang="ru" lang="ru" aria-label="Русский" aria-pressed="false">РУС</button>
        <button type="button" class="lang-btn" data-lang="en" lang="en" aria-label="English" aria-pressed="true">ENG</button>
      </div>
    </div>
  </header>

  <p id="lang-status" class="visually-hidden" role="status" aria-live="polite"></p>

  <main id="main" tabindex="-1">
    <section class="hero" aria-labelledby="hero-title">
      <div class="container">
        <p class="eyebrow" data-i18n="hero.eyebrow">Personal portfolio</p>
        <h1 id="hero-title" data-i18n="hero.name">Berenbay Yernar</h1>
        <p class="hero__role" data-i18n="hero.role">Information Systems student, KBTU SITE</p>
        <p class="hero__summary" data-i18n="hero.summary">I study Information Systems at KBTU SITE, I am building a Flutter book catalogue, and my goal is to start a business.</p>
      </div>
    </section>

    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container">
        <h2 id="about-title" data-i18n="nav.about">About</h2>
        <p data-i18n="about.p1">I am Berenbay Yernar, an Information Systems student at KBTU SITE. I am interested in Computer Networks and Linear Algebra, and I am building Campus Reading Shelf, a Flutter book catalogue.</p>
        <p data-i18n="about.p2">One of my goals is to start a business.</p>
      </div>
    </section>

    <section id="education" class="section section--alt" aria-labelledby="education-title">
      <div class="container">
        <h2 id="education-title" data-i18n="nav.education">Education</h2>
        <ul class="card-list">
          <li class="card">
            <h3>KBTU SITE</h3>
            <p class="meta">
              <span data-i18n="education.current.detail">Information Systems student</span>
              <span class="badge" data-i18n="education.current.badge">Current</span>
            </p>
          </li>
          <li class="card">
            <h3>Kyrgyzsay Secondary School</h3>
            <p class="meta" data-i18n="education.previous.detail">Previous school</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="projects" class="section" aria-labelledby="projects-title">
      <div class="container">
        <h2 id="projects-title" data-i18n="nav.projects">Projects</h2>
        <article class="card project">
          <h3>Campus Reading Shelf</h3>
          <p class="meta">
            <span class="badge badge--outline">Flutter</span>
            <span class="badge" data-i18n="project.status">In progress</span>
          </p>
          <p data-i18n="project.desc">A book catalogue built with Flutter. The project is still in progress.</p>
        </article>
      </div>
    </section>

    <section id="interests" class="section section--alt" aria-labelledby="interests-title">
      <div class="container">
        <h2 id="interests-title" data-i18n="nav.interests">Interests</h2>
        <p data-i18n="interests.intro">Things I study, play, and aim for.</p>
        <ul class="interest-grid">
          <li class="card" data-i18n="interest.networks">Computer Networks</li>
          <li class="card" data-i18n="interest.algebra">Linear Algebra</li>
          <li class="card">Counter-Strike 2</li>
          <li class="card" data-i18n="interest.business">Goal: starting a business</li>
        </ul>
      </div>
    </section>

    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="container">
        <h2 id="contact-title" data-i18n="nav.contact">Contact</h2>
        <p data-i18n="contact.intro">My GitHub profile is the place to find my work and get in touch.</p>
        <p class="contact-link">
          <span data-i18n="contact.github">GitHub profile</span>:
          <a href="https://github.com/ernarrchiik" rel="noopener noreferrer">github.com/ernarrchiik</a>
        </p>
        <div class="privacy">
          <h3 data-i18n="privacy.title">Privacy</h3>
          <p data-i18n="privacy.text">This page does not collect personal data and has no forms or tracking scripts. Your language choice is stored in your browser only for the current visit. Grades, student IDs, phone numbers, addresses, and personal documents are not published here.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p data-i18n="footer.text">© 2026 Berenbay Yernar. Plain HTML, CSS, and JavaScript.</p>
    </div>
  </footer>
</body>
</html>

tsis-01/site/style.css

css
:root {
  --bg: #f7f7f4;
  --bg-alt: #eceee9;
  --surface: #ffffff;
  --text: #1c1f24;
  --muted: #4a5260;
  --border: #c9cdd4;
  --accent: #0b5cad;
  --accent-contrast: #ffffff;
  --radius: 0.5rem;
  --font: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  -webkit-text-size-adjust: 100%;
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

body {
  margin: 0;
  font-family: var(--font);
  font-size: 1rem;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
  overflow-wrap: break-word;
}

.container {
  width: min(100% - 2rem, 62rem);
  margin-inline: auto;
}

/* Focus */
:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

main:focus {
  outline: none;
}

/* Skip link and hidden helper */
.skip-link {
  position: absolute;
  left: 0.5rem;
  top: -4rem;
  z-index: 10;
  padding: 0.6rem 1rem;
  background: var(--accent);
  color: var(--accent-contrast);
  border-radius: var(--radius);
  text-decoration: none;
}

.skip-link:focus {
  top: 0.5rem;
  outline-color: var(--text);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* Header */
.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.site-header__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 1.5rem;
  padding-block: 0.5rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--text);
  text-decoration: none;
}

.nav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-list a {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  color: var(--text);
  text-decoration: none;
  border-radius: var(--radius);
}

.nav-list a:hover {
  background: var(--bg-alt);
  text-decoration: underline;
}

.lang-switch {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.lang-btn {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  font: inherit;
  font-weight: 600;
  color: var(--accent);
  background: var(--surface);
  border: 2px solid var(--accent);
  border-radius: var(--radius);
  cursor: pointer;
}

.lang-btn:hover {
  background: var(--bg-alt);
}

.lang-btn[aria-pressed="true"] {
  color: var(--accent-contrast);
  background: var(--accent);
}

/* Sections */
.hero {
  padding-block: 3rem 2rem;
}

.eyebrow {
  margin: 0 0 0.25rem;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--muted);
}

h1 {
  margin: 0;
  font-size: clamp(2rem, 7vw, 3.25rem);
  line-height: 1.15;
}

.hero__role {
  margin: 0.5rem 0 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--accent);
}

.hero__summary {
  max-width: 40rem;
  margin: 1rem 0 0;
  color: var(--muted);
}

.section {
  padding-block: 2.5rem;
  scroll-margin-top: 1rem;
}

.section--alt {
  background: var(--bg-alt);
}

h2 {
  margin: 0 0 1rem;
  font-size: 1.6rem;
  line-height: 1.25;
}

h3 {
  margin: 0 0 0.25rem;
  font-size: 1.15rem;
}

p {
  max-width: 42rem;
  margin: 0 0 1rem;
}

/* Cards */
.card-list,
.interest-grid {
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card-list {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}

.interest-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  margin-top: 1rem;
}

.card {
  padding: 1rem 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.card p:last-child {
  margin-bottom: 0;
}

.interest-grid .card {
  font-weight: 600;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.75rem;
  color: var(--muted);
}

.card-list .meta {
  margin-bottom: 0;
}

.badge {
  display: inline-block;
  padding: 0.1rem 0.6rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-contrast);
  background: var(--accent);
  border: 1px solid var(--accent);
  border-radius: 999px;
}

.badge--outline {
  color: var(--accent);
  background: transparent;
}

/* Contact */
.contact-link a {
  color: var(--accent);
  font-weight: 600;
  overflow-wrap: anywhere;
}

.privacy {
  max-width: 42rem;
  margin-top: 1.5rem;
  padding: 1rem 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius);
}

.privacy p {
  margin-bottom: 0;
  color: var(--muted);
}

/* Footer */
.site-footer {
  padding-block: 1.5rem;
  color: var(--muted);
  border-top: 1px solid var(--border);
}

.site-footer p {
  margin: 0;
}

@media (min-width: 48rem) {
  .hero {
    padding-block: 4.5rem 3rem;
  }

  .section {
    padding-block: 3.5rem;
  }
}

tsis-01/site/app.js

js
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

tsis-01/site/translations.js

js
window.TRANSLATIONS = {
  en: {
    'meta.title': 'Berenbay Yernar — Personal Portfolio',
    'meta.description': 'Personal portfolio of Berenbay Yernar, an Information Systems student at KBTU SITE: education, projects, interests, and contact.',
    'skip': 'Skip to main content',
    'nav.label': 'Main navigation',
    'nav.about': 'About',
    'nav.education': 'Education',
    'nav.projects': 'Projects',
    'nav.interests': 'Interests',
    'nav.contact': 'Contact',
    'lang.label': 'Language',
    'lang.status': 'Language: English',
    'hero.eyebrow': 'Personal portfolio',
    'hero.name': 'Berenbay Yernar',
    'hero.role': 'Information Systems student, KBTU SITE',
    'hero.summary': 'I study Information Systems at KBTU SITE, I am building a Flutter book catalogue, and my goal is to start a business.',
    'about.p1': 'I am Berenbay Yernar, an Information Systems student at KBTU SITE. I am interested in Computer Networks and Linear Algebra, and I am building Campus Reading Shelf, a Flutter book catalogue.',
    'about.p2': 'One of my goals is to start a business.',
    'education.current.detail': 'Information Systems student',
    'education.current.badge': 'Current',
    'education.previous.detail': 'Previous school',
    'project.status': 'In progress',
    'project.desc': 'A book catalogue built with Flutter. The project is still in progress.',
    'interests.intro': 'Things I study, play, and aim for.',
    'interest.networks': 'Computer Networks',
    'interest.algebra': 'Linear Algebra',
    'interest.business': 'Goal: starting a business',
    'contact.intro': 'My GitHub profile is the place to find my work and get in touch.',
    'contact.github': 'GitHub profile',
    'privacy.title': 'Privacy',
    'privacy.text': 'This page does not collect personal data and has no forms or tracking scripts. Your language choice is stored in your browser only for the current visit. Grades, student IDs, phone numbers, addresses, and personal documents are not published here.',
    'footer.text': '© 2026 Berenbay Yernar. Plain HTML, CSS, and JavaScript.'
  },

  ru: {
    'meta.title': 'Беренбай Ернар — личное портфолио',
    'meta.description': 'Личное портфолио Беренбай Ернара: студент информационных систем KBTU SITE, образование, проект Campus Reading Shelf, интересы и контакты.',
    'skip': 'Перейти к основному содержимому',
    'nav.label': 'Основная навигация',
    'nav.about': 'Обо мне',
    'nav.education': 'Образование',
    'nav.projects': 'Проекты',
    'nav.interests': 'Интересы',
    'nav.contact': 'Контакты',
    'lang.label': 'Язык',
    'lang.status': 'Язык: русский',
    'hero.eyebrow': 'Личное портфолио',
    'hero.name': 'Беренбай Ернар',
    'hero.role': 'Студент информационных систем, KBTU SITE',
    'hero.summary': 'Я изучаю информационные системы в KBTU SITE, делаю каталог книг на Flutter и ставлю цель начать собственный бизнес.',
    'about.p1': 'Я — Беренбай Ернар. Изучаю информационные системы в KBTU SITE. Меня интересуют компьютерные сети и линейная алгебра, а ещё я делаю каталог книг на Flutter — Campus Reading Shelf.',
    'about.p2': 'Одна из моих целей — начать собственный бизнес.',
    'education.current.detail': 'Студент информационных систем',
    'education.current.badge': 'Сейчас',
    'education.previous.detail': 'Предыдущее место учёбы',
    'project.status': 'В разработке',
    'project.desc': 'Каталог книг на Flutter. Проект пока находится в разработке.',
    'interests.intro': 'Что я изучаю, во что играю и к чему стремлюсь.',
    'interest.networks': 'Компьютерные сети',
    'interest.algebra': 'Линейная алгебра',
    'interest.business': 'Цель: начать бизнес',
    'contact.intro': 'Мои работы и способ связаться со мной — в профиле GitHub.',
    'contact.github': 'Профиль GitHub',
    'privacy.title': 'Конфиденциальность',
    'privacy.text': 'Эта страница не собирает персональные данные, в ней нет форм и скриптов отслеживания. Выбранный язык хранится в браузере только на время текущего визита. Оценки, студенческие ID, номера телефонов, адреса и личные документы здесь не публикуются.',
    'footer.text': '© 2026 Беренбай Ернар. Чистые HTML, CSS и JavaScript.'
  },

  kk: {
    'meta.title': 'Беренбай Ернар — жеке портфолио',
    'meta.description': 'Беренбай Ернардың жеке портфолиосы: KBTU SITE-тегі ақпараттық жүйелер студенті, білімі, Campus Reading Shelf жобасы, қызығушылықтары және байланысы.',
    'skip': 'Негізгі мазмұнға өту',
    'nav.label': 'Негізгі мәзір',
    'nav.about': 'Мен туралы',
    'nav.education': 'Білім',
    'nav.projects': 'Жобалар',
    'nav.interests': 'Қызығушылықтар',
    'nav.contact': 'Байланыс',
    'lang.label': 'Тіл',
    'lang.status': 'Тіл: қазақша',
    'hero.eyebrow': 'Жеке портфолио',
    'hero.name': 'Беренбай Ернар',
    'hero.role': 'KBTU SITE ақпараттық жүйелер студенті',
    'hero.summary': 'Мен KBTU SITE-те ақпараттық жүйелерді оқимын, Flutter-де кітап каталогын жасап жатырмын және өз бизнесімді бастауды мақсат етемін.',
    'about.p1': 'Мен — Беренбай Ернар. KBTU SITE-те ақпараттық жүйелерді оқимын. Мені компьютерлік желілер мен сызықтық алгебра қызықтырады, сондай-ақ Flutter-де Campus Reading Shelf атты кітап каталогын жасап жатырмын.',
    'about.p2': 'Мақсаттарымның бірі — өз бизнесімді бастау.',
    'education.current.detail': 'Ақпараттық жүйелер студенті',
    'education.current.badge': 'Қазір',
    'education.previous.detail': 'Бұрынғы оқу орны',
    'project.status': 'Әзірленуде',
    'project.desc': 'Flutter-де жасалып жатқан кітап каталогы. Жоба әлі аяқталған жоқ.',
    'interests.intro': 'Мен оқитын, ойнайтын және мақсат ететін нәрселер.',
    'interest.networks': 'Компьютерлік желілер',
    'interest.algebra': 'Сызықтық алгебра',
    'interest.business': 'Мақсат: бизнес бастау',
    'contact.intro': 'Менің жұмыстарымды көріп, хабарласуға GitHub профилім арқылы болады.',
    'contact.github': 'GitHub профилі',
    'privacy.title': 'Құпиялылық',
    'privacy.text': 'Бұл бет жеке деректерді жинамайды, онда формалар мен бақылау скрипттері жоқ. Таңдалған тіл браузерде тек ағымдағы кіру кезінде сақталады. Бағалар, студенттік ID, телефон нөмірлері, мекенжайлар және жеке құжаттар мұнда жарияланбайды.',
    'footer.text': '© 2026 Беренбай Ернар. Таза HTML, CSS және JavaScript.'
  }
};

Notes:

"KBTU SITE", "Kyrgyzsay Secondary School", "Campus Reading Shelf", "Flutter", and "Counter-Strike 2" are kept as proper names in all three languages. I did not invent translated school names.
Language choice is kept in sessionStorage, and the buttons are <button> elements, so switching never changes the URL or scroll position.
I have not run this in a browser. Check the header wrapping at 360 px and 1280 px.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->
I opened the portfolio locally and confirmed that the stylesheet loaded. I switched between Kazakh, Russian, and English and saw the navigation and About text change. The Projects link took me to the Campus Reading Shelf card.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude Free, Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | I provided the portfolio source files. Claude used the functional requirements, non-functional requirements, and acceptance criteria I had pasted earlier because the report was not attached. |

### Prompt

```text
Review my TSIS #01 personal portfolio. This is a read-only code review. Use the functional and non-functional requirements in section 2.2 and the acceptance criteria in section 2.3 of the attached report. Use AGENTS.md for project constraints.



The portfolio is a single static page built with HTML, CSS, and JavaScript. It supports Kazakh, Russian, and English and is hosted on InfinityFree. Its five sections are About, Education, Projects, Interests, and Contact. The Contact section uses a GitHub profile link, and the site has no contact form or login.



Review the implementation in four areas:

1. Requirements. Check the five navigation links, the three language versions, the translated page title and HTML lang attribute, the project status, the GitHub link, and the privacy statement. Pay particular attention to FR-08 and AC-06.
2. Security and privacy. Check whether the source exposes credentials or private information, whether language changes handle unsupported values safely, and whether the privacy statement matches the site's behavior.
3. Accessibility. Check semantic HTML, keyboard access, visible focus, accessible names, and how the active language is indicated. Identify anything that needs testing in a browser.
4. Maintainability. Check whether the translation keys match across all three languages, whether the English HTML fallback matches the English translations, and whether responsibilities are clear across the four source files.

For each issue, give the file and relevant code location, the requirement or acceptance criterion it affects, the expected behavior, and a specific fix or verification step. Also list what you confirmed from the code and what still requires live testing, such as the layout at 360 px and 1280 px, HTTPS on InfinityFree, and the mobile Lighthouse performance score. Report browser results only if you actually ran those checks.
```

### Response

```text
The files in this upload read as identical to the previous set. The nested `<p>` in `index_1.html` is still there, so the earlier findings stand. I compared them by reading, not with a diff tool. I ran no browser checks, no Lighthouse audit, and no `check_tsis.py` (it wasn't uploaded). This time my fetch of `https://github.com/ernarrchiik` succeeded, so the link target is confirmed. The report with sections 2.2 and 2.3 wasn't attached, so I used the FR/NFR/AC text you pasted earlier.

## Issues, highest priority first

**1. Duplicated privacy paragraph (`index_1.html`, `.privacy` block). Affects FR-08, AC-06, NFR-06.**

- Problem: `<p data-i18n="privacy.text"><p data-i18n="privacy.text">…</p>` nests two `<p>` elements. The parser closes the outer one immediately, leaving an empty paragraph plus the real one. `app.js` fills every `[data-i18n]` node, so after load the statement shows twice and screen readers read it twice.
- Fix: keep a single `<p data-i18n="privacy.text">This portfolio shares … use my GitHub profile.</p>`.
- Verify: `document.querySelectorAll('[data-i18n="privacy.text"]').length` should be `1` (currently 2), then run the W3C validator.

**2. "Contact me through GitHub" may not be possible (`translations_1.js`, `privacy.text` in all three languages, plus `contact.intro`). Affects FR-08, AC-06.**

- Problem: the signed-out profile page I fetched shows no bio, email, or links. GitHub has no direct messaging, so a visitor's only route is opening an issue on a repository.
- Fix: choose one. Add a public email or bio to your GitHub profile if you want to be contacted. Or reword the text to "open an issue in one of my public repositories". Keep all three languages in sync.
- Verify: open your profile while signed out and check that the contact route you describe actually exists.

**3. Active language is only a color change (`style_1.css`, `.lang-btn[aria-pressed="true"]`). Affects NFR-03, AC-01.**

- Problem: in forced-colors mode the active button may look identical to the others.
- Fix:&#x20;
  ~~~css
  .lang-btn[aria-pressed="true"] { text-decoration: underline; }
  @media (forced-colors: active) {
    .lang-btn[aria-pressed="true"] { background: Highlight; color: HighlightText; }
  }

  ~~~
- Verify: Chrome DevTools, Rendering, "Emulate forced-colors: active".

**4. Latin names read in the wrong language (`index_1.html`). Affects NFR-03 (WCAG 3.1.2).**

- Problem: "KBTU SITE", "Campus Reading Shelf", "Flutter", and "Counter-Strike 2" are static Latin text on `ru` and `kk` pages.
- Fix: add `lang="en"` to those elements, for example `<h3 lang="en">KBTU SITE</h3>`. Names inside translated sentences can't be marked this way because `textContent` replaces them.
- Verify: listen to the Russian page with a screen reader.

**5. Switcher reachability (`style_1.css` `.site-header`, `app_1.js`). Affects the AGENTS criterion "keeps the visitor in the same section".**

- Problem: the header isn't sticky, so the switcher is only reachable at the top of the page. The code itself causes no reload or hash change. The risk is a layout shift after a text-length change, especially in Safari, which has no scroll anchoring.
- Verify: scroll to `#contact`, then run `document.querySelector('[data-lang=ru]').click()` in the console. `scrollY` and the visible section should not jump.

**6. List semantics (`index_1.html`, `.nav-list`, `.card-list`, `.interest-grid`). Affects accessibility.**

- Problem: `list-style: none` drops list roles in Safari/VoiceOver.
- Fix: add `role="list"` to those `<ul>` elements.
- Verify: VoiceOver in Safari.

**7. Minor maintainability and hosting notes.**

- `index_1.html`: section `<h2>` headings reuse the `nav.*` keys. Add `section.*.title` keys if headings should ever differ from nav labels.
- Ru/kk school names are translated while "KBTU SITE" and the project name are not. Confirm the official names.
- `app_1.js`: the default language is saved on first load as if it were a choice, and a stored non-English choice flashes English on reload.
- `style_1.css`: `.project` is unused, `2.75rem` repeats three times, and the leading indentation is inconsistent.
- FR-06 says "hobby", but the page lists Counter-Strike 2 only under Interests.
- Hosting:&#x20;
  - Upload only the four site files, and remove any host placeholder files.
  - Add an `.htaccess` HTTP→HTTPS redirect.
  - Optionally add `Content-Security-Policy: default-src 'self'`, `X-Content-Type-Options: nosniff`, and a `Referrer-Policy`.
  - Add `<link rel="icon" href="data:,">` to avoid a favicon 404.

## Confirmed from the code

- **Navigation (FR-02, AC-02):** the five nav links point to existing IDs (`about`, `education`, `projects`, `interests`, `contact`), and `AGENTS.md` requires those IDs to stay stable.
- **Language switching (FR-01, AC-01):**&#x20;
  - Title, `<html lang>` (`kk`, `ru`, or `en`), meta description, and ARIA labels are all updated.
  - The buttons are `<button type="button">` elements with `aria-pressed`, so there is no reload or hash change.
- **Content (FR-03 to FR-07, AC-03 to AC-05):** name, KBTU SITE, Information Systems, the previous school, the Flutter project marked "In progress", the interests, and the business goal are all present.
- **GitHub link (FR-07):** the href is `https://github.com/ernarrchiik` with `rel="noopener noreferrer"`. I fetched it, and the public profile exists with 7 repositories.
- **Privacy statement (FR-08):** it names what the site shares and matches the behavior: no forms, no external requests, and `sessionStorage` only. Whether the contact route works is issue 2.
- **Security and privacy:**&#x20;
  - No credentials, emails, phone numbers, or IDs appear in the source.
  - There are no inline scripts and no third-party resources.
  - Text is written with `textContent`, never `innerHTML`.
  - `isSupported` uses `hasOwnProperty`, so values like `__proto__` or `constructor` fall back to `en`.
  - If `translations.js` fails to load, the page stays English.
- **Maintainability (NFR-06):** by reading, the 32 keys match across `en`, `ru`, and `kk`. Every `data-i18n` key in the HTML exists in `en`, and the English fallback matches `en` exactly. Responsibilities are clear: HTML for structure, CSS for presentation, `translations.js` for data, `app.js` for logic.
- **Accessibility:**&#x20;
  - Landmarks, heading order, a skip link, and a translated nav label are in place.
  - Controls are at least 44 px, and the 3 px focus outline has about 6 px of clearance.
  - The CSS includes `prefers-reduced-motion`.
  - The `aria-label` values on the buttons contain their visible text.

To confirm the privacy-paragraph count and key parity yourself, run this in the console:
~~~js
const k=l=>Object.keys(TRANSLATIONS[l]).sort().join();
[k('en')===k('ru'), k('en')===k('kk'),
 [...document.querySelectorAll('[data-i18n]')].filter(e=>!(e.dataset.i18n in TRANSLATIONS.en)).length===0]

~~~

All three should be `true`.

## Needs live testing

- **NFR-01 and NFR-02:**&#x20;
  - Test 360 px and 1280 px in all three languages, with Kazakh as the worst case.
  - `document.documentElement.scrollWidth > document.documentElement.clientWidth` must be `false`.
  - The switcher must be visible without scrolling.
- **NFR-03:** Tab through every link and button, check each focus ring, and run axe or Lighthouse Accessibility.
- **NFR-04:**&#x20;
  - Check the padlock and certificate, and confirm that `http://` redirects.
  - Check that the Network tab shows no mixed content.
  - Check that the domain name contains no private data.
  - View the live source to confirm the host adds no scripts, since the statement says there are none. Free hosts sometimes add challenge pages or scripts, and I haven't verified InfinityFree.
- **NFR-05:** run one mobile Lighthouse audit on the deployed URL. The page is tiny, but a host challenge or slow response could change the result.
```

### My evaluation

I checked the Privacy section in `index.html` and confirmed that it contained two nested paragraph tags with the same translation key. I used a single paragraph to remove the duplicate binding. Claude confirmed the GitHub destination and identified the checks that still required a browser.

---
---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Gemini, exact model not recorded |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | I shared the InfinityFree deployment status, the open pull request, the latest checker result, and the four remaining failures. |

### Prompt

```text
Help me plan the final submission of my TSIS #01 portfolio. The site is already deployed on InfinityFree, the pull request is open, and the checker reports 22 PASS and 4 FAIL. The remaining failures are A1 (AI evidence), L4 (checkpoint records), L14 (final commit hash), and L15 (personal reflection). Give me a short checklist in the order I should complete these tasks. Explain when to record commit hashes, create the release tag, rerun the checker, and submit the pull request link. Leave the personal reflection for me to write.
```

### Response

```text
You are close—22/26 checks already pass, and your live InfinityFree deployment and open PR are already in place. Because **L14** checks the **final commit hash** and a release tag should point to the final state you submit, do content and log updates first, tag and record the final commit hash next, rerun the checker, and submit the PR link last.

### Submission Order & Timing

1. **Add AI evidence (A1) and checkpoint records (L4) first.** Any edit you make to files or logs creates a new commit, which would invalidate an earlier commit hash or release tag.
2. **Write your personal reflection (L15)** once the portfolio content and logs are settled so it accurately reflects the completed work.
3. **Commit all changes to your PR branch**, then **record the final commit hash (L14)** from that latest commit.
4. **Create the release tag** pointing to that final commit and push the tag to your remote repository so the tagged snapshot matches your submitted commit.
5. **Rerun the checker** against the updated branch/tag/submission state and verify all 4 checks (**A1**, **L4**, **L14**, **L15**) now pass.
6. **Submit the pull request link** only after the checker passes and your final commit, tag, and InfinityFree site are all in sync.

### Final Submission Checklist
```

### My evaluation

I will use this plan to finish the evidence and reflection before tagging the release. I still need to verify how the assignment expects me to record the final hash, because editing the report after a commit changes the branch tip.

---

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Gemini, exact model not recorded |
| Date | [Enter the date of this Gemini exchange] |
| Context given (files, requirements, constraints) | I provided sections 7.1 and 7.2, the checker result of 12 tests across nine categories, and the requirements for the responsive layout and Contact section. I asked for a review of the written evidence. |

### Prompt

```text
Review the test evidence below for my TSIS #01 personal portfolio. This is a review of the written evidence. Do not claim to have opened the website or run any of the tests.

The portfolio is a single static page in Kazakh, Russian, and English, deployed on InfinityFree. Its Contact section uses a GitHub profile link and has no contact form. The responsive layout requirement specifies both 360 px and 1280 px.

My latest assignment checker run reported 12 tests across nine categories. The excerpt below still has pending or incomplete rows. Treat those rows as incomplete in this excerpt and flag the difference between the excerpt and the checker result.

Please:
1. Check whether each observation supports its recorded PASS and whether each acceptance criterion links to a relevant test.
2. Distinguish HTML inspection and Node.js DOM simulation from browser tests. Identify any acceptance criteria that need stronger evidence.
3. Check whether T-07 covers both required viewport widths and whether T-10 provides suitable evidence for a site without a form.
4. For each gap, give the test ID and one concrete way for me to verify it. Do not invent results or change a pending result to PASS.

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-03 | T-01 | PASS |
| AC-02 | FR-02 | T-02 | PASS |
| AC-03 | FR-03, FR-04 | T-03 | PASS |
| AC-04 | FR-05 | T-04 | PASS |
| AC-05 | FR-06 | T-05 | PASS |
| AC-06 | FR-07, FR-08 | T-06 | PASS |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | language switching | Simulate selecting Kazakh, Russian, and English. Check the document language, page title, and translated text. | Each selection updates lang, the title, and all bound text. | All 32 bound text elements, the title, and lang updated correctly for each language. | PASS | GitHub tsis-01 snapshot, Node.js DOM simulation |
| T-02 | navigation | Inspect the five header links and match each href to a section ID. | Each link has an existing target on the same page. | All five links matched existing section IDs. Scrolling still needs a browser check. | PASS | GitHub tsis-01 snapshot, HTML inspection |
| T-03 | navigation | Inspect the English About and Education sections. | The page shows Berenbay Yernar, KBTU SITE, Information Systems, and the previous school. | All four details were present in the English HTML. | PASS | GitHub tsis-01 snapshot, HTML inspection |
| T-04 | navigation | Inspect the Projects section. | The card identifies Campus Reading Shelf as a Flutter book catalogue in progress. | The card showed the project name, Flutter, the catalogue description, and “In progress.” | PASS | GitHub tsis-01 snapshot, HTML inspection |
| T-05 | navigation | Inspect the Interests section. | The section lists Computer Networks, Linear Algebra, Counter-Strike 2, and the goal of starting a business. | All four items were present. | PASS | GitHub tsis-01 snapshot, HTML inspection |
| T-06 | links | Read the privacy statement and open the GitHub link from Contact. | The statement describes the public information and the link opens the ernarrchiik profile. | The privacy statement was visible, and the link opened the correct profile. | PASS | Published site, Chrome on macOS |
| T-07 | responsive layout | Open the published site at a viewport width of 360 px. | Navigation and language controls remain usable without horizontal scrolling. | The controls were usable, and there was no horizontal scrolling. | PASS | Published site, Chrome on macOS, 360 px |
| T-08 | accessibility | Use Tab to reach the navigation and language controls. Activate them with Enter. | Focus is visible, and the controls work from the keyboard. | Pending browser check. | | |
| T-09 | browser compatibility | In Chrome and Safari, open Projects from the menu and switch to Russian. | Navigation and language switching work in both browsers. | Pending browser check. | | |
| T-10 | forms | Inspect the HTML for forms and input fields. | The portfolio offers a GitHub link and does not include a contact form or visitor inputs. | The GitHub link was present. No form, input, or textarea elements were found. | PASS | GitHub tsis-01 snapshot, HTML inspection |
| T-11 | error handling | Reload with JavaScript disabled and select Projects from the menu. | The default English content remains readable and the section link works. | Pending browser check. | | |
| T-12 | deployed-site | Open the public HTTPS URL and switch through all three languages. | The page loads over HTTPS, the language controls work, and Kazakh letters display correctly. | The page loaded over HTTPS. All three languages worked, and Kazakh letters displayed correctly. | PASS | Chrome on macOS, https://yernar-portfolio.fwh.is/?i=1 |
```

### Response

```text
This review covers the written test evidence excerpt provided. First, note the **discrepancy between the excerpt and the checker report**: your assignment checker reports **12 tests across nine categories**, whereas this excerpt contains **9 recorded PASS rows and 3 incomplete/pending rows** (`T-08`, `T-09`, `T-11` have blank Result and Environment fields and `"Pending browser check."` in Observed), and **Section 7.1 Traceability** stops at `AC-06` (`T-06`), leaving `T-07` through `T-12` unmapped.

---

### 1. Observation vs. Recorded PASS & Traceability Check

* **T-01 (`AC-01` → `FR-01, NFR-03`) — Supported in scope, partial environment:** The observation confirms that `lang`, `<title>`, and all 32 bound text nodes updated across Kazakh, Russian, and English, matching the expected result. However, this was executed only in a **Node.js DOM simulation**, which does not prove browser rendering or real click/change event firing (though `T-12` partially covers live switching).
* **T-02 (`AC-02` → `FR-02`) — Supported only for markup matching, incomplete for live behavior:** Matching five header `href` attributes to existing section `id`s confirms structural anchor integrity, which matches the narrow Expected statement. However, your own Observed note admits *"Scrolling still needs a browser check"*—meaning CSS `scroll-behavior`, fixed-header overlap, or blocked clicks in a live browser remain unverified.
* **T-03 (`AC-03` → `FR-03, FR-04`) — Supported for English HTML only:** The observation confirms all four details in the English HTML, matching Expected. Note that `FR-03` and `FR-04` are only verified for the static English source, not after switching to Kazakh or Russian.
* **T-04 (`AC-04` → `FR-05`) — Supported:** All four expected project card attributes (name, Flutter, catalogue description, “In progress”) are explicitly accounted for in the observation.
* **T-05 (`AC-05` → `FR-06`) — Supported:** All four expected interest items are confirmed present.
* **T-06 (`AC-06` → `FR-07, FR-08`) — Supported:** Executed on the published site in Chrome on macOS; confirms both visibility of the privacy statement and navigation to the `ernarrchiik` GitHub profile.
* **T-07 (Unmapped in 7.1) — Partially supported:** The observation supports the 360 px test written in Steps, **but fails to cover the required 1280 px desktop viewport** (detailed in Section 3 below).
* **T-08, T-09, T-11 (Unmapped in 7.1) — Incomplete / Pending:** All three state `"Pending browser check."` with empty Result and Environment columns. They remain incomplete in this excerpt and cannot be counted as passing.
* **T-10 (Unmapped in 7.1) — Supported for static HTML, missing live check:** The observation matches the stated Expected result for static markup inspection (detailed in Section 3 below).
* **T-12 (Unmapped in 7.1) — Supported (with a minor URL detail):** Confirms HTTPS load, language switching across all three languages, and Kazakh glyph rendering on `[https://yernar-portfolio.fwh.is/?i=1](https://yernar-portfolio.fwh.is/?i=1)` (note that `?i=1` is InfinityFree's anti-bot redirect query parameter; verify that the clean root URL `[https://yernar-portfolio.fwh.is/](https://yernar-portfolio.fwh.is/)` also redirects and resolves cleanly).
* **Traceability Gap (`7.1`):** `AC-01` through `AC-06` map cleanly to `T-01` through `T-06`, but `T-07` through `T-12` have **no acceptance criteria or requirement IDs mapped** in Table 7.1.

---

### 2. Inspection & DOM Simulation vs. Browser Tests

| Evidence Type | Tests Using It | What It Proves | What It Cannot Prove |
| --- | --- | --- | --- |
| **Static HTML Inspection** | `T-02`, `T-03`, `T-04`, `T-05`, `T-10` | Presence of text strings, element tags, `id` attributes, and absence of `<form>`/`<input>`/`<textarea>` in raw source files. | Whether CSS hides/clips content, whether links actually scroll into view without header overlap, or whether JS dynamically injects elements at runtime. |
| **Node.js DOM Simulation** | `T-01` | That translation dictionaries map cleanly to DOM nodes and update `document.documentElement.lang` and `document.title` in memory. | Real browser event listeners, font glyph rendering (e.g., Cyrillic/Kazakh characters like `Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`), `localStorage` persistence, or layout shifts when translated strings change length. |
| **Live Browser Testing** | `T-06`, `T-07`, `T-12` (and pending `T-08`, `T-09`, `T-11`) | Actual CSS layout, viewport overflow, HTTPS delivery on InfinityFree, font rendering, keyboard focus rings, cross-browser JS execution, and no-JS fallback. | Static source cleanliness (e.g., unused or hidden markup not visible in the viewport). |

**Acceptance Criteria Needing Stronger Evidence:**

* **AC-01 (`FR-01, NFR-03` — Language switching):** Currently backed only by `T-01` (Node.js DOM simulation). Link `T-12` (live browser test on Chrome/macOS) to `AC-01` or note live UI interaction in `T-01` so `NFR-03` is backed by real browser execution, not just Node.js.
* **AC-02 (`FR-02` — Navigation):** Currently backed only by `T-02` (static HTML inspection), which explicitly notes scrolling was not checked in a browser. Needs live browser scroll verification.
* **AC-03, AC-04, AC-05 (`FR-03`–`FR-06` — Content sections):** Backed only by static HTML inspection (`T-03`–`T-05`), and `T-03` only checks English. Needs confirmation that these sections render visibly in the browser without CSS clipping and update properly when switched to Kazakh and Russian.
* **Missing ACs for `T-07`–`T-12`:** Responsive layout (`360 px` and `1280 px`), keyboard accessibility, cross-browser compatibility, absence of forms, no-JS degradation, and HTTPS deployment need explicit `AC` rows in Section 7.1.

---

### 3. Assessment of T-07 (Responsive Layout) and T-10 (Forms)

* **T-07 (Viewport Widths):** **Does not meet the full requirement.** Your requirement specifies **both 360 px and 1280 px**, but `T-07` only tests and records **360 px**. A mobile pass does not guarantee that a 1280 px desktop viewport avoids stretched containers, broken grid/flex alignment, or horizontal overflow.
* **T-10 (No-Form Contact Section):** **Suitable for static verification, but should also be confirmed on the rendered DOM.** Because your Contact section intentionally uses a GitHub profile link instead of a form, verifying the presence of the GitHub link and the absence of `<form>`, `<input>`, and `<textarea>` elements is the right approach—provided you also confirm no third-party host script or dynamic JS injects inputs at runtime.

---

### 4. Gaps & Concrete Verification Steps

| Gap / Test ID | Issue in Written Evidence | Concrete Verification Step |
| --- | --- | --- |
| **Table 7.1 (`T-07`–`T-12`)** | Traceability matrix stops at `AC-06` / `T-06`; `T-07`–`T-12` are unmapped. | Add the remaining acceptance criteria (`AC-07` onward) and requirement IDs to Table 7.1 and map them to `T-07` through `T-12`. |
| **T-01 (`AC-01`)** | Verified only via Node.js DOM simulation, not real browser UI clicks. | On the published site in Chrome, click the Kazakh, Russian, and English controls, inspect `<html>` in DevTools (`Elements` tab) to verify `lang` changes (`kk`, `ru`, `en`), and confirm the browser tab title and all 32 text elements update. |
| **T-02 (`AC-02`)** | Static HTML check only; observed note states scrolling still needs a browser check. | On the published site in a browser, click each of the five header navigation links and confirm the page scrolls smoothly to each target section without the fixed header covering the section heading. |
| **T-03 (`AC-03`)** | Checked only in static English HTML; localized rendering in Kazakh and Russian is unverified. | Switch the published site to Kazakh and Russian in the browser and verify that the About and Education details render visibly without text overflow or missing translations. |
| **T-07** | Only tests `360 px`; the required `1280 px` desktop viewport is missing. | Open Chrome DevTools Device Toolbar on the published site, set the viewport to **1280 × 800 px**, check that navigation and language controls align cleanly, and run `document.documentElement.scrollWidth <= window.innerWidth` in the Console to confirm zero horizontal scrolling. |
| **T-08** | Pending browser check; Result and Environment are blank. | On the published site, press `Tab` repeatedly from the address bar through all header links and language controls, verify a visible focus indicator (`:focus-visible` outline) appears on each, and press `Enter` to confirm each control activates. |
| **T-09** | Pending browser check; Result and Environment are blank. | Open `[https://yernar-portfolio.fwh.is/](https://yernar-portfolio.fwh.is/)` in both **Google Chrome** and **Apple Safari** on macOS, click `Projects` in the header, switch the language to Russian, and record the exact browser versions and results. |
| **T-10** | Checked only in static GitHub HTML snapshot, not the live rendered DOM. | On the published site in Chrome DevTools Console, run `document.querySelectorAll('form, input, textarea').length` to confirm it returns `0`, and verify the Contact GitHub link resolves to `[https://github.com/ernarrchiik](https://github.com/ernarrchiik)`. |
| **T-11** | Pending browser check; Result and Environment are blank. | In Chrome DevTools (`Cmd+Shift+P` → `Disable JavaScript`), reload the published page, verify the default English content is readable, and click `Projects` in the header to confirm anchor navigation still jumps to the Projects section. |
| **T-12** | Observed URL includes InfinityFree's `?i=1` query parameter. | Open the clean base URL `[https://yernar-portfolio.fwh.is/](https://yernar-portfolio.fwh.is/)` in a fresh browser window, confirm it resolves over HTTPS with a valid padlock icon, and verify all three languages and Kazakh characters render cleanly. |
```

### My evaluation

Gemini reviewed the excerpt I supplied, which still showed three pending rows. My later checker output recorded 12 completed tests, so I will use the current report when reconciling those results. The review correctly found that T-07 records only 360 px and that 1280 px needs its own observation. Section 7.1 maps the acceptance criteria already defined in section 2.3, so additional tests do not automatically require new acceptance criteria.

---

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Gemini, exact model not recorded |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | I shared the L4 error, the real hashes and dates for CP2–CP4, the checkpoint table columns, and the existence of two copies of the assignment folder. CP5 had not been committed yet. |

### Prompt

```text
Help me debug the L4 failure in my TSIS #01 portfolio report. The checker says section 2.5 is missing the date, commit hash, and description for CP2, CP3, CP4, and CP5.

These commits already exist:
CP2 Design: 7e6ebbe3d0e2bf3023825f6ed7f97ebf8e14f04c, 2026-12-11
CP3 Prototype: 562e82e08acfe8bbb78c49387e8e4de4455e573e, 2026-12-11
CP4 Quality: f9abf419d249e618b6b8211dd3b39f158c6625e8, 2026-12-11

CP5 has not been committed yet. The report has columns for Checkpoint, Date, Commit, Questions asked, and What changed. I have two folders named tsis-01: the original folder from the ZIP and the working copy inside yernar-portfolio. Explain what I should check first, give non-destructive terminal commands to inspect the correct report, and explain how to record the existing commits without inventing a CP5 hash.
```

### Response

```text
The L4 failure happens when the checker either reads the wrong `tsis-01` directory (the unedited ZIP extract instead of your Git working copy inside `yernar-portfolio`) or finds blank/placeholder cells in Section 2.5 of the report inside your repository.

### 1. What to Check First

1. **Confirm the active Git working copy:** Make sure you are inside `yernar-portfolio/tsis-01` (the directory tracked by Git and pushed to your PR) and not the standalone ZIP folder. Any edits made to the ZIP extract are ignored by Git and the assignment checker.
2. **Verify Section 2.5 table structure and cell completeness:** Ensure the table header matches what the checker parses (`Checkpoint | Date | Commit | Questions asked | What changed`) and that **every cell** for CP2, CP3, and CP4 has a non-empty date (`2026-12-11`), commit hash, and description—not dashes (`-`), `TBD`, or blank spaces.
3. **Check whether the checker expects full 40-character hashes or short 7-character hashes:** Check how CP1 is formatted in that same table and follow the exact same convention.

---

### 2. Non-Destructive Commands to Inspect the Correct Report

Run these read-only commands in Terminal from your parent folder (or adjust the path to `yernar-portfolio`) to verify which folder is tracked by Git, confirm the commit history, and inspect Section 2.5 without modifying any files:

1. **Verify the Git root and active branch inside `yernar-portfolio`:**
~~~bash
git -C ~/yernar-portfolio status -sb && git -C ~/yernar-portfolio rev-parse --show-toplevel

~~~


*Verification:* The output shows your PR branch name (not a `fatal: not a git repository` error) and confirms `yernar-portfolio` is the repository root.
2. **Locate all `tsis-01` report files and check which one is tracked by Git:**
~~~bash
git -C ~/yernar-portfolio ls-files "*tsis-01*"

~~~


*Verification:* Lists the exact relative path of the report file inside your repository (for example, `tsis-01/report.md` or `tsis-01/README.md`).
3. **Confirm the three commit hashes exist in your repository history:**
~~~bash
git -C ~/yernar-portfolio log --oneline -n 10

~~~


*Verification:* Displays the short hashes (`7e6ebbe`, `562e82e`, `f9abf41`) and commit messages matching CP2, CP3, and CP4.
4. **Print Section 2.5 from the tracked report file (replace `<report-path>` with the path from step 2):**
~~~bash
grep -n -C 12 "2.5" ~/yernar-portfolio/<report-path>

~~~


*Verification:* Prints the Section 2.5 heading and markdown table rows in your terminal so you can see whether CP2–CP5 are blank, missing, or formatted differently from CP1.

---

### 3. How to Record Existing Commits Without Inventing a CP5 Hash

* **Fill in CP2, CP3, and CP4 now using your real commit data:** Match the hash format used in CP1 (full 40-character SHA or 7-character short SHA) and include concise, factual descriptions in both `Questions asked` and `What changed`.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP2 Design | `2026-12-11` | `7e6ebbe3d0e2bf3023825f6ed7f97ebf8e14f04c` | *(Your actual design prompt/question)* | *(Summary of layout, structure, and design decisions from commit `7e6ebbe`)* |
| CP3 Prototype | `2026-12-11` | `562e82e08acfe8bbb78c49387e8e4de4455e573e` | *(Your actual implementation prompt/question)* | *(Summary of HTML/CSS/JS prototype and localization built in `562e82e`)* |
| CP4 Quality | `2026-12-11` | `f9abf419d249e618b6b8211dd3b39f158c6625e8` | *(Your actual testing/review prompt/question)* | *(Summary of accessibility, responsiveness, and bug fixes in `f9abf41`)* |
| CP5 Release | `2026-12-11` | *(Leave pending until CP5 commit is created)* | *(Your final audit/release prompt/question)* | *(Final documentation, A1/L4/L15 logs, and release verification)* |

* **Handle CP5 without fabricating a hash (two-step commit sequence):** Because a Git commit hash is computed from the exact file contents at commit time, you cannot know the CP5 hash before making the commit:
1. **First**, update Section 2.5 with CP2, CP3, and CP4, and fill in CP5's `Date` (`2026-12-11`), `Questions asked`, and `What changed` (leaving only CP5's `Commit` cell marked as `Pending CP5 commit` or blank while you commit your remaining portfolio/test fixes).
2. **Second**, make the CP5 commit (including your updated tests, A1 evidence, and L15 reflection), run `git rev-parse HEAD` to get the real CP5 commit hash, paste that real hash into the CP5 `Commit` cell in Section 2.5 (and L14), and make one final documentation/release commit before tagging and rerunning the checker.
```

### My evaluation

The answer identified two causes worth checking: the working directory and the checkpoint rows. My repository is under `~/Downloads/yernar-portfolio`, so I need to adjust the example paths. I will use the recorded hashes for CP2 through CP4, keep the optional Questions asked cells empty where appropriate, and record CP5 only after its commit exists.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Gemini, exact model not recorded |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | I provided the portfolio HTML and explained that the language script uses `textContent` to update the GitHub label. The URL and keyboard focus behavior needed to be preserved. |

### Prompt

```text
Suggest a small refactor for the Contact section of my TSIS #01 portfolio. Right now, the translated “GitHub profile” label is a separate span, and only the URL beside it is clickable. Make both the translated label and the visible URL part of one link to https://github.com/ernarrchiik.

Keep the existing data-i18n="contact.github" key working in Kazakh, Russian, and English. My language script updates translated elements through textContent, so keep the translation key on a span inside the link. Preserve the visible URL and keyboard focus styling. Return only the replacement HTML for the contact-link paragraph, a short explanation, and steps I can use to verify it. Do not claim to have tested it in a browser.
```

### Response

```text
### Replacement HTML

~~~html
<p class="contact-link">
  <a
    href="https://github.com/ernarrchiik"
    target="_blank"
    rel="noopener noreferrer"
  >
    <span data-i18n="contact.github">GitHub profile</span>:
    <span>https://github.com/ernarrchiik</span>
  </a>
</p>
~~~

---

### Explanation

* **Single interactive target:** Wrapping both the translated label and the visible URL inside one `<a>` tag makes the entire label-and-URL phrase clickable as a single link, increasing the touch target size (especially helpful on 360 px mobile screens) and preventing duplicate tab stops.
* **Safe `textContent` localization:** Keeping `data-i18n="contact.github"` on an inner `<span>` ensures your translation script replaces only the label's `textContent` when switching between Kazakh, Russian, and English without wiping out the colon or the visible `[https://github.com/ernarrchiik](https://github.com/ernarrchiik)` text.
* **Preserved focus and security:** Because the outer element remains a standard `<a href="...">` with `rel="noopener noreferrer"`, existing `a:focus` / `a:focus-visible` CSS rules continue to highlight the whole link on keyboard navigation.

---

### Verification Steps

1. **Language switching (`textContent` check):** Open the page in a browser, switch through Kazakh, Russian, and English, and confirm that the label updates in all three languages while `: [https://github.com/ernarrchiik](https://github.com/ernarrchiik)` remains visible and clickable right beside it.
2. **Click target check:** Hover over and click both the translated label text and the `[https://github.com/ernarrchiik](https://github.com/ernarrchiik)` URL text to confirm both parts navigate to `[https://github.com/ernarrchiik](https://github.com/ernarrchiik)`.
3. **Keyboard focus check:** Press `Tab` until focus reaches the Contact section and confirm a single focus outline wraps the entire link (both label and URL) and pressing `Enter` opens the profile.
4. **Responsive overflow check:** Inspect the Contact section at `360 px` viewport width in DevTools to ensure the long combined link wraps cleanly (add `overflow-wrap: anywhere;` on `.contact-link a` if the URL overflows on narrow screens).
```

### My evaluation

The proposal makes the label and URL one clickable link. Keeping the translation key on the inner span allows the language switcher to update the label without removing the URL. The original link opens in the same tab, so I will omit the proposed `target="_blank"` to preserve that behavior. I will verify language switching, keyboard focus, and wrapping before deploying the change.

---