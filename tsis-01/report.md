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
| Vibe-coding platform and plan (`free` and its name) | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | |
| Hosting (InfinityFree, the subdomain) | |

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
| CP1 Requirements | 11.12.2026 | | |Defined the portfolio scope, functional and non-functional requirements, user stories, acceptance criteria, and two-iteration backlog. Documented the planned content and privacy choices. |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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
(paste here)
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | |
| Mobile | |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | |
| Structure | component or class | |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | |
| Navigation | |
| Language switching | |
| Storage | |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| | | |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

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
