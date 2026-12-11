# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude (free) |
| Assistant (tool) | Claude by Anthropic |
| Exact model (with its version, or `not displayed`) | Sonnet 5.5 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML, CSS, and JavaScript. No CSS framework. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), and English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain: `yernar-portfolio.fwh.is` |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | KBTU instructors, classmates, and visitors interested in my studies and projects. |
| User goals | Visitors can learn about my Information Systems studies at KBTU, read about my Flutter project Campus Reading Shelf and its current progress, and find my GitHub profile. |
| Scope | A one-page personal portfolio in Kazakh, Russian, and English. It introduces me, covers my education and interests, presents Campus Reading Shelf as a Flutter project in progress, and describes my hobbies and career plans. It also includes a GitHub contact link and a short privacy statement. |
| Constraints | The website must support Kazakh, Russian, and English, work on desktop and mobile, and be hosted on a free InfinityFree subdomain over HTTPS. The website must keep my student ID, phone number, home address, grades, and personal documents private. |
| Risks | Some labels may stay in the wrong language, the GitHub link may be broken, or the project description may overstate what I have built. I will check all three language versions, open the GitHub link from the published site, and describe Campus Reading Shelf as a work in progress. |
| Exclusions | User registration, login, a contact form, and an embedded demo of Campus Reading Shelf are outside the scope. Visitors can use the GitHub profile link to get in touch. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Visitors can switch between Kazakh, Russian, and English. The selected language applies to the navigation, section headings, and portfolio content. |
| FR-02 | Visitors can use the navigation menu to jump to the About, Education, Projects, Interests, and Contact sections on the same page. |
| FR-03 | Visitors can read a short introduction that identifies me as Berenbay Yernar, an Information Systems student at KBTU SITE. |
| FR-04 | Visitors can find my university, degree program, and previous school in the Education section. |
| FR-05 | Visitors can read a short description of Campus Reading Shelf and see that it is a Flutter project in progress. |
| FR-06 | Visitors can read about my academic interests in Computer Networks and Linear Algebra, my hobby of playing Counter-Strike 2, and my goal of starting a business. |
| FR-07 | Visitors can open my GitHub profile, ernarrchiik, from the Contact section. |
| FR-08 | Visitors can read a short privacy statement explaining which personal details the site publishes and how they can contact me through GitHub. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At viewport widths of 360 px and 1280 px, the page has no horizontal scrolling and the navigation and language switcher remain usable. |
| NFR-02 | Usability | The language switcher is visible when the page first opens at both 360 px and 1280 px. Visitors can select any of the three languages in one action. |
| NFR-03 |Accessibility | All links and language controls are reachable with the Tab key and display a visible focus indicator. After switching languages, the HTML lang attribute matches the selected language (kk, ru, or en).|
| NFR-04 |Privacy and security | The published site and its URL contain no student ID, home address, phone number, grades, or personal documents. The deployed page and all resources it loads use HTTPS.|
| NFR-05 |Performance | The published homepage scores at least 80 in one Lighthouse mobile performance audit using its default settings. |
| NFR-06 |Maintainability | All translatable interface labels and portfolio text are kept in a translation file with matching keys for kk, ru, and en. All three languages use the same HTML page structure.|

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 |As a visitor, I want to switch between Kazakh, Russian, and English so that I can read the portfolio in my preferred language. |
| US-02 |As a visitor, I want to jump to a section from the navigation menu so that I can find information quickly. |
| US-03 |As a KBTU instructor, I want to read Yernar’s introduction and education details so that I can understand his academic background.  |
| US-04 |As a classmate, I want to see what Campus Reading Shelf does and what stage it is at so that I can understand what Yernar is building. |
| US-05 | As a visitor, I want to read about Yernar’s interests, hobbies, and career goal so that I can get to know him. |
| US-06 |As a visitor, I want to find Yernar’s GitHub and read the privacy statement so that I know where to find him online and what information the site shares. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 |The portfolio is open. | I select Kazakh, Russian, and English in turn. | The navigation, section headings, and portfolio text appear in the selected language each time, and the HTML lang attribute matches kk, ru, or en. |
| AC-02 | US-02 |The navigation menu is visible. | I select each navigation link in turn. | Each link takes me to the matching About, Education, Projects, Interests, or Contact section on the same page. |
| AC-03 | US-03 |The English version is open. | I read the About and Education sections. | I can find Berenbay Yernar’s name, KBTU SITE, Information Systems, and the name of his previous school.|
| AC-04 | US-04 |The English version is open. | I open the Projects section. | The Campus Reading Shelf card identifies it as a Flutter book catalogue and displays the status “In progress.”|
| AC-05 | US-05 |The English version is open. | I read the Interests section. | I can find Computer Networks, Linear Algebra, Counter-Strike 2, and Yernar’s goal of starting a business. |
| AC-06 | US-06 |The Contact section is visible. | I read the privacy statement and open the GitHub link. | The statement explains what personal information the site shares, and the link opens the GitHub profile at https://github.com/ernarrchiik. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
|Build the one-page layout and section navigation. | US-02, FR-02 | must | 1 | Planned |
| Add my introduction, education, interests, and career goal. | US-03, US-05, FR-03, FR-04, FR-06 | must | 1 | Planned |
|Add the Campus Reading Shelf card with its Flutter description and “In progress” status. | US-04, FR-05 | must | 1 | Planned |
|Add the GitHub link and privacy statement. | US-06, FR-07, FR-08, NFR-04 | must | 1 | Planned |
| Complete the Kazakh, Russian, and English translations and connect the language switcher. | US-01, FR-01, NFR-02, NFR-06 | must | 2 | Planned |
| Check the layout at 360 px and 1280 px, test keyboard navigation, and verify AC-01 through AC-06. | AC-01–AC-06, NFR-01, NFR-03 | must | 2 | Planned |
| Publish to InfinityFree, verify HTTPS and the GitHub link, and run a mobile Lighthouse audit. | FR-07, NFR-04, NFR-05 | must | 2 | Planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 11.12.2026 | b9ff303d2e6c5cc5de0b6a91b3e770c4eafee344 | |Defined the portfolio scope, functional and non-functional requirements, user stories, acceptance criteria, and two-iteration backlog. Documented the planned content and privacy choices. |
| CP2 Design | 2026-12-11 | 7e6ebbe3d0e2bf3023825f6ed7f97ebf8e14f04c | | Added the desktop and mobile wireframes and the diagram files. |
| CP3 Prototype | 2026-12-11 | 562e82e08acfe8bbb78c49387e8e4de4455e573e | | Added the prototype documentation after saving the first AI-generated version in a separate commit. |
| CP4 Quality | 2026-12-11 | f9abf419d249e618b6b8211dd3b39f158c6625e8 | | Recorded the quality checkpoint for the portfolio. |
| CP5 Launch | 2026-12-11 | 63254fa99b5862100a37656d89cd005b0f499863 | | Recorded the deployment checks, added desktop and mobile launch screenshots and three language screenshots, and completed the AI evidence and report. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Navigation labels, section headings, language controls, and page title | planned | planned | planned | Portfolio interface text, Berenbay Yernar | Original website content |
| About: name and short introduction | planned | planned | planned | Personal information supplied by Berenbay Yernar | Selected for publication by the student |
| Education: KBTU SITE, Information Systems, and Kyrgyzsay Secondary School | planned | planned | planned | Education information supplied by Berenbay Yernar | Selected for publication by the student |
| Projects: Campus Reading Shelf, Flutter, description, and “In progress” status | planned | planned | planned | Coursework and project description supplied by Berenbay Yernar | Short description of my own work |
| Interests: Computer Networks, Linear Algebra, and Counter-Strike 2 | planned | planned | planned | Personal interests supplied by Berenbay Yernar | Selected for publication by the student |
| Career goal: starting my own business | planned | planned | planned | Personal goal supplied by Berenbay Yernar | Selected for publication by the student |
| Contact link label | planned | planned | planned | Portfolio interface text, Berenbay Yernar | Original website content |
| GitHub profile URL: https://github.com/ernarrchiik | n/a | n/a | n/a | Public GitHub profile supplied by Berenbay Yernar | Public profile linked by its owner |
| Privacy statement | planned | planned | planned | Statement describing the portfolio’s public content and contact method | Original website content |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
|Name: Berenbay Yernar | public | Visitors can identify whose portfolio they are viewing. |
| Education: KBTU SITE, Information Systems, and my previous school | public | These details explain my educational background. |
| Academic interests: Computer Networks and Linear Algebra | public | They show what I am interested in studying. |
| Campus Reading Shelf project and its current status | public | It shows what I am learning through coursework. I describe it as a work in progress. |
| Hobby: Counter-Strike 2 | public | It gives visitors a short introduction to my interests outside coursework. |
| Career goal: starting my own business | public | It explains what I would like to do in the future. |
| GitHub profile: ernarrchiik | public | It provides a public contact link without publishing my phone number or personal email address. |
| ENT score and grades | omitted | I chose to keep my exam results and grades off the website. |
| Student ID, phone number, home address, personal email, and personal documents | omitted | Visitors can learn about my studies and projects without access to these details. |
| Personal photographs | omitted | I chose a text-only first version of the portfolio. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | My student ID, ENT score, or other personal details could appear in the site text, source files, or public URL. | I chose which details to publish in §3.2. Before launch, I will review the site text, source files, and URL for information I marked as omitted. |
| Copyright | A template, icon, or image could be used without permission or proper attribution. | I planned a text-only first version. If I reuse any assets or components, I will check their licences and record the required credits before publishing. |
| False claims | The project description could imply that Campus Reading Shelf is finished or that I built features that do not exist yet. | I marked the project as “In progress.” I will compare the description in all three languages with the actual project before publishing. |
| Bias in generated text | AI-generated wording or translation could add assumptions about my background or exaggerate my skills. | I will review all three language versions and revise wording that introduces stereotypes, changes the meaning, or misrepresents my experience. |
| Account security | A GitHub or InfinityFree password or token could be exposed in source code, commits, or screenshots. | I will keep credentials out of project files and review the files and screenshots before pushing them to GitHub.|

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
My public contact link is my [GitHub profile](https://github.com/ernarrchiik). I chose GitHub because visitors can find my public coding work and use the contact information I choose to share on my profile. The portfolio itself does not display my phone number or personal email address, and it does not collect messages or visitor details through a contact form.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home — one-page portfolio
  Header — navigation and language switcher (KK / RU / EN)
  About (#about) — introduction
  Education (#education) — KBTU SITE, Information Systems, previous school
  Projects (#projects) — Campus Reading Shelf, Flutter, in progress
  Interests (#interests) — academic interests, CS2, career goal
  Contact (#contact) — GitHub link and privacy statement
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `wireframe-desktop.puml` |
| Mobile | `wireframe-mobile.puml` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | `language-switch-sequence.mmd` |
| Structure | component or class | `portfolio-components.puml` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | The portfolio is a static website built with HTML, CSS, and JavaScript. `index.html` defines the header and five sections. `style.css` controls the layout and adapts it for desktop and mobile. |
| Navigation | The header links to About, Education, Projects, Interests, and Contact through section anchors on the same page. Each link scrolls to its section.  |
| Language switching | `translations.js` contains matching text keys for Kazakh (`kk`), Russian (`ru`), and English (`en`). When a visitor selects a language, `app.js` updates the visible text, page title, and HTML `lang` attribute in place, keeping the visitor in the current section. |
| Storage |Portfolio content is stored in the static site files. The language selection stays active while the page is open. The portfolio uses no database, cookies, or visitor accounts. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 |Keep the portfolio on one page with links to each section. | Create a separate page for each section. | A single page lets visitors move between sections and switch languages without loading another page. As more projects are added, the page will get longer and may become harder to scan.|
| 2 |Keep Kazakh, Russian, and English translations in `translations.js` and switch them with `app.js`. | Maintain three separate HTML pages, one for each language. | A shared page structure lets me update the layout once for all three languages. Switching languages depends on JavaScript, and every new text key needs a translation in all three languages.|

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| None | N/A | The planned website uses original portfolio content and native HTML, CSS, and JavaScript. No third-party templates, CSS frameworks, fonts, icon sets, or libraries are planned. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `181ae2f4c055397bdef0da26aa235438d246e30c`

The exact initial prompt:

```text
Build the first usable version of a one-page personal portfolio for Berenbay Yernar, an Information Systems student at KBTU SITE who previously attended Kyrgyzsay Secondary School. Use plain HTML, CSS, and JavaScript. Create index.html, style.css, app.js, and translations.js inside tsis-01/site/. Use no third-party libraries, fonts, or build tools.

Include About, Education, Projects, Interests, and Contact. Link to all five sections from the header. Describe Campus Reading Shelf as a Flutter book catalogue in progress. Include Computer Networks, Linear Algebra, Counter-Strike 2, and my goal of starting a business. For contact, link to https://github.com/ernarrchiik and add a short privacy statement. Use only the supplied personal details. Keep grades, student IDs, phone numbers, addresses, and personal documents off the site.

Provide complete Kazakh, Russian, and English text in translations.js. Use a shared HTML layout. The language switcher must update the visible text, page title, and HTML lang attribute without reloading or moving the visitor to another section. Keep the selection for the current page visit.

Use semantic HTML and visible keyboard focus indicators. Keep the navigation and language controls usable at 360 px and 1280 px with no horizontal scrolling. Return the complete contents of the four files so I can save the first version exactly as generated.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | I checked the scripts referenced by `index.html`. It loads `translations.js` and `app.js` for language switching. I did not remove any code during this pass. |
| Placeholder text | I reviewed the page sections and the translation entries. The prototype uses my name, education, project, interests, and GitHub link. No placeholder text was found. |
| Fabricated claims | I compared the page content with the information I provided. Campus Reading Shelf is marked as “In progress.” I found no claims that the app was finished. |
| Exposed secrets | I reviewed the four prototype files for passwords, tokens, and API keys. The contact link points to my public GitHub profile. No credentials were found in those files. |
| Unnecessary packages | I checked the files loaded by `index.html`. The prototype uses local CSS and JavaScript files and needs no third-party packages. No packages were removed. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| About menu link | navigation | Мен туралы | Обо мне | About |
| Education menu link | navigation | Білім | Образование | Education |
| Projects menu link | navigation | Жобалар | Проекты | Projects |
| Interests menu link | navigation | Қызығушылықтар | Интересы | Interests |
| Contact menu link | navigation | Байланыс | Контакты | Contact |
| Language selector | button | ҚАЗ / РУС / ENG | ҚАЗ / РУС / ENG | ҚАЗ / РУС / ENG |
| Form validation message | validation | N/A — no form | N/A — no form | N/A — no form |
| Browser tab title | metadata | Беренбай Ернар — жеке портфолио | Беренбай Ернар — личное портфолио | Berenbay Yernar — Personal Portfolio |
| Project status | content | Әзірленуде | В разработке | In progress |
| GitHub link label | content | GitHub профилі | Профиль GitHub | GitHub profile |
| Privacy heading | content | Құпиялылық | Конфиденциальность | Privacy |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Claude generated the initial translations. ChatGPT helped me identify why the previous school name stayed in English. I added the school name to `translations.js` for each language and verified locally that the translated name displayed after switching languages. |
| How the switch keeps the visitor on the same page | `app.js` updates the existing page text and metadata in place. The language buttons do not reload the page or change the current section anchor. |
| `lang` attribute per language | `kk` for Kazakh, `ru` for Russian, and `en` for English. `app.js` sets the `lang` attribute on `<html>` when the visitor selects a language. |
| UTF-8 and Kazakh letters checked on the deployed site | I checked the published HTTPS site in Kazakh and confirmed that the Kazakh characters displayed correctly. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-03 | T-01 | PASS |
| AC-02 | FR-02 | T-02 | PASS |
| AC-03 | FR-03, FR-04 | T-03 | PASS |
| AC-04 | FR-05 | T-04 | PASS |
| AC-05 | FR-06 | T-05 | PASS |
| AC-06 | FR-07, FR-08 | T-06 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | language switching | Simulate selecting Kazakh, Russian, and English. Check the document language, page title, and translated text. | Each selection updates `lang`, the title, and all bound text. | All 32 bound text elements, the title, and `lang` updated correctly for each language. | PASS | GitHub `tsis-01` snapshot, Node.js DOM simulation |
| T-02 | navigation | Inspect the five header links and match each `href` to a section ID. | Each link has an existing target on the same page. | All five links matched existing section IDs. Scrolling still needs a browser check. | PASS | GitHub `tsis-01` snapshot, HTML inspection |
| T-03 | navigation | Inspect the English About and Education sections. | The page shows Berenbay Yernar, KBTU SITE, Information Systems, and the previous school. | All four details were present in the English HTML. | PASS | GitHub `tsis-01` snapshot, HTML inspection |
| T-04 | navigation | Inspect the Projects section. | The card identifies Campus Reading Shelf as a Flutter book catalogue in progress. | The card showed the project name, Flutter, the catalogue description, and “In progress.” | PASS | GitHub `tsis-01` snapshot, HTML inspection |
| T-05 | navigation | Inspect the Interests section. | The section lists Computer Networks, Linear Algebra, Counter-Strike 2, and the goal of starting a business. | All four items were present. | PASS | GitHub `tsis-01` snapshot, HTML inspection |
| T-06 | links | Read the privacy statement and open the GitHub link from Contact. | The statement explains which information is public, and the link opens the `ernarrchiik` profile. | The privacy statement was visible, and the link opened the correct GitHub profile. | PASS | Published site, Chrome on macOS |
| T-07 | responsive layout | Open the published site at a viewport width of 360 px. | The navigation and language controls remain usable without horizontal scrolling. | The controls remained usable, and there was no horizontal scrolling. | PASS | Published site, Chrome on macOS, 360 px |
| T-08 | accessibility | Tab to the Projects link and the Russian language button. Activate each with Enter. | Both controls show visible focus and respond to Enter. | Focus was visible on both controls. Enter opened Projects and switched the page to Russian. | PASS | Published site, Chrome on macOS |
| T-09 | browser compatibility | Open Projects and switch to Russian in Chrome and Safari. | The menu link and language switcher work in both browsers. | Both browsers opened the Projects section and displayed its Russian heading after switching. | PASS | Published site, Chrome and Safari on macOS |
| T-10 | forms | Inspect the page HTML for forms and input fields, and check the Contact section for the GitHub link. | The Contact section links to GitHub, and the portfolio has no form or input fields. | The GitHub link was present. No `form`, `input`, or `textarea` elements were found. | PASS | GitHub `tsis-01` snapshot, HTML source inspection |
| T-11 | error handling | Disable JavaScript, reload the published site, and select Projects. | The default English content stays visible and the section link works. | English content remained visible, and the Projects link reached the correct section. | PASS | Published site, Chrome on macOS, JavaScript disabled |
| T-12 | deployed-site | Open the public HTTPS URL and switch through all three languages. | The page loads over HTTPS, the language controls work, and Kazakh letters display correctly. | The page loaded over HTTPS. All three languages worked, and Kazakh letters displayed correctly. | PASS | Chrome on macOS, https://yernar-portfolio.fwh.is/?i=1|

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `python3 tests/check_tsis.py` | Checked the site files, design evidence, AI evidence, and report against the assignment checklist. | 10 PASS, 16 FAIL, 0 ERROR across 26 checks. All site-file checks (`W1`–`W6`) passed. |

```text
SUMMARY pass=10 fail=16 error=0   (26 checks)
Every FAIL or ERROR you keep goes in report.md section 9.3 and in submission.yml known_fails.pwd
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Friend | Tested the site on a laptop, switched to Kazakh, checked the status of Campus Reading Shelf, and opened my GitHub profile from Contact. | Completed all three tasks without help. Found the project status “Әзірленуде” and suggested making the GitHub link easier to spot. | Planned to make the full “GitHub profile” label clickable. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Pending deployment check | The prototype runs on localhost. After deployment, I will verify that the public page and its CSS and JavaScript load over HTTPS. |
| Input validation | No form inputs | The site has no forms. `app.js` checks language codes against the translation dictionary before applying them and falls back to English for unsupported values. |
| Secret handling | No credentials found in the reviewed prototype files | The site links to my public GitHub profile and uses local CSS and JavaScript. No passwords, tokens, or API keys were found in the four reviewed source files. |
| Authentication (`none`, or the threat model) | none | The portfolio is public and has no accounts or restricted sections. |
| Graceful failure | Fallback in place, browser test pending | `index.html` contains the default English content and section links. The language switcher catches browser storage errors so it can still update the page. Test `T-11` checks the page with JavaScript disabled. |
| Backup of source files | GitHub branch available | The prototype source is stored on the remote `tsis-01` branch of `ernarrchiik/yernar-portfolio`. The latest local fixes will be backed up when pushed. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | I shared the requirements and acceptance criteria for the three-language portfolio, including FR-08 and AC-06. |
| Repository map | I explained that `tsis-01/site/` contains the website, `tsis-01/design/` contains the diagrams, and `tsis-01/report.md` contains the requirements and test results. |
| Constraints | I specified a single static HTML, CSS, and JavaScript page with three languages, responsive navigation, keyboard access, and GitHub as the contact method. |
| Relevant files | I shared the HTML, CSS, language-switching script, and translation dictionary used by the portfolio. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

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

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Move the previous school name into the translation dictionary. | accepted | The school name stayed in English when the rest of the page changed language. | Added `education.previous.name` to `index.html` and all three language blocks in `translations.js`. Confirmed the local fix. See §6.2. |
| 2 | Test the layout at 360 px and 1280 px in the browser. | accepted | Reading the CSS alone cannot confirm that the navigation and language buttons fit at both widths. | T-07 in §7.2 covers both widths. Add the observed result after running the test. |
| 3 | Measure mobile performance using Lighthouse after deployment. | accepted | NFR-05 requires a measured score of at least 80 on the published homepage. | NFR-05 in §2.2. Record the actual Lighthouse score in §7.3 after deployment. |
| 4 | Update the privacy statement to list the public information and explain how to contact me through GitHub. | corrected | I added my career goal to the proposed list because it also appears on the site. | Updated `privacy.text` in all three languages and the English fallback in `index.html`. Verify the result in T-06. |
| 5 | Change the description of Counter-Strike 2 from “hobby” to “interest” in FR-06. | rejected | Playing Counter-Strike 2 is my hobby. The Interests section already introduces the list as things I study, play, and aim for. | FR-06 and AC-05 in §2.2 and §2.3, plus the Interests section in `index.html`. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://yernar-portfolio.fwh.is/?i=1 |
| Final commit | `63254fa99b5862100a37656d89cd005b0f499863` |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-11 |
| Hosting limitations | The website opened in my browser. An independent cloud-browser check received HTTP 403. |
| Known limitations | The portfolio is a static site. GitHub is the contact method, and Campus Reading Shelf is presented as a project in progress. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Kazakh, Russian, and English switched correctly. The school name changed with the selected language, and Kazakh characters displayed correctly. |
| Every navigation path | PASS | All five menu links opened the corresponding sections on the same page. |
| Every asset (images, fonts, styles) | PASS | The stylesheet loaded, and the JavaScript language switcher worked. The page uses system fonts and has no images. |
| Every form | PASS | The site has no forms, as designed. The GitHub link in Contact opened the correct profile. |
| Mobile layout | PASS | At 360 px, the navigation and language controls were usable with no horizontal scrolling. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->
<!-- Write your reflection below this line -->
I built this portfolio to introduce myself as an Information Systems student at KBTU and show what I am working on. I wanted visitors to find my education, interests, and project quickly, so I kept everything on one page. I chose Campus Reading Shelf because it is a real Flutter project I am developing. I marked it as a work in progress so that the portfolio would reflect the current stage of the project. I also wanted visitors to be able to read the site in Kazakh, Russian, or English.

I used Claude to generate the first version and saved that version in a separate Git commit. This gave me a point of comparison when I reviewed the later changes. The site uses HTML for the page structure, CSS for styling, and JavaScript for language switching. Keeping translations in a separate file made it easier to see which text was shared across the three versions. One example was the name of my previous school. It initially stayed in English when the rest of the page changed language. Adding it to the translation dictionary solved that specific problem.

One of the most confusing problems was that I had two folders named tsis-01. One was extracted from the ZIP file, and the other was inside my Git repository. I edited parts of the report in the extracted folder, then ran the checker in the repository and wondered why those sections appeared empty. Using pwd and comparing the two copies helped me understand what had happened. After bringing the later work into the repository, I learned to verify the full path before editing a file or running a check.

The review also caught a mistake in the Privacy section. I had accidentally nested two paragraph tags with the same translation key, which could make the statement appear twice after the language script ran. I replaced them with a single paragraph. I checked the deployed site on InfinityFree and recorded evidence for language switching, navigation, the GitHub link, and the mobile layout. I learned to describe the environment for each test because inspecting HTML can confirm that a link has the correct target, while opening the site in a browser confirms that a visitor can actually use it.

If I had more time, I would add a short demonstration of Campus Reading Shelf once it is ready. I would also make the browser checks repeatable after each update, especially the checks for translated text and narrow screens. My main takeaway is to save the first version, test changes in the working copy, and record what I actually verified before publishing.
