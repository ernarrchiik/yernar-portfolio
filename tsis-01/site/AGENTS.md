# Portfolio development instructions

## Scope

Maintain a one-page portfolio with five sections: About, Education, Projects, Interests, and Contact. Use GitHub as the contact link. Keep personal identifiers, grades, addresses, phone numbers, and documents out of the published files.

## Commands

From the repository root:

```bash
python3 -m http.server 8000 --directory tsis-01/site
python3 tsis-01/tests/check_tsis.py
```

The server lets you test the site in a browser. The checker inspects the submission files.

## Conventions

Use semantic HTML, responsive CSS, and plain JavaScript. Keep the section IDs stable. Use matching translation keys for `kk`, `ru`, and `en` in `translations.js`. Describe Campus Reading Shelf as a project in progress.

## Acceptance criteria

- All five navigation links reach their matching sections.
- The language switcher updates the text, page title, and HTML language while keeping the visitor in the same section.
- At widths of 360 px and 1280 px, the page has no horizontal scrolling.
- Links and language buttons work with the keyboard and show visible focus.
- The Contact section contains the GitHub profile link and a privacy statement.