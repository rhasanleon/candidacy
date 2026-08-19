# Research Reading Notebook

A static, GitHub Pages-ready research reading tracker for mathematical papers.

## Features

- Preloaded research-paper library grouped by topic and priority.
- Search and filtering by category and reading status.
- Per-paper reading status and progress percentage.
- Structured notes for assumptions, theorems, proofs, equations, questions, and research connections.
- Live LaTeX rendering with MathJax.
- Notes are autosaved to browser `localStorage`.
- JSON backup/export and import.
- Browser PDF export for one paper or the complete notebook.
- Add your own custom papers without changing the source code.
- Responsive layout; no build system or backend required.

## LaTeX

Use normal MathJax delimiters inside any note field:

```text
Inline: $X_t \sim \mu_t$

Display:
$$
J_\beta^\pi(x)
= \mathbb{E}_x^\pi\left[\sum_{t=0}^{\infty}\beta^t c(X_t,U_t)\right].
$$
```

## Saving notes

Notes are intentionally **not written into the GitHub repository**. They remain in the current browser using `localStorage`.

This means:

1. Your public GitHub Pages site can remain public without exposing your private research notes.
2. Notes do not automatically sync across browsers/computers.
3. Use **Export JSON backup** periodically and **Import JSON backup** when moving to another browser.

If you later want authenticated cloud sync, Firebase/Supabase can be added without redesigning the UI.

## PDF export

Click either:

- **Save this paper as PDF**, or
- **Save all notes as PDF**.

The browser print dialog will open. Choose **Save as PDF** as the printer/destination.

## Publish with GitHub Pages

### Option A — repository root

1. Create a new GitHub repository, for example `research-reading-notebook`.
2. Upload/push these files into the repository root:
   - `index.html`
   - `styles.css`
   - `app.js`
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your main branch and `/ (root)`.
6. Save. GitHub will publish the site.

### Option B — existing repository

Put this folder inside a suitable repository and configure GitHub Pages to deploy the folder/branch you prefer.

## Local preview

Because the site is static, opening `index.html` directly works in most browsers. For the closest GitHub Pages behavior, run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Technical note

MathJax is loaded from jsDelivr. Therefore LaTeX rendering requires internet access unless you later vendor MathJax files into the repository.


## Typography

The interface uses **CMU Serif (Computer Modern)** for an Overleaf/LaTeX-style research-notebook appearance, with **CMU Typewriter Text** for code. The fonts are loaded from jsDelivr, so they work on GitHub Pages without storing font files in the repository.
