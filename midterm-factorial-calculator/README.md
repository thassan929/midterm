# Midterm Exam Project — Online Factorial Calculator

## Quick Start
1) Install dependencies locally (no CDN):
   ```bash
   npm init -y
   npm i bootstrap sass
   ```
2) Copy Bootstrap `dist` to the `vendor/bootstrap` folder:
   - After installing, copy:
     - `node_modules/bootstrap/dist/css/bootstrap.min.css` → `vendor/bootstrap/css/bootstrap.min.css`
     - `node_modules/bootstrap/dist/js/bootstrap.bundle.min.js` → `vendor/bootstrap/js/bootstrap.bundle.min.js`

   > You can also create a script to automate the copy (optional):
   ```json
   {
     "scripts": {
       "copy:bs:css": "mkdir -p vendor/bootstrap/css && cp node_modules/bootstrap/dist/css/bootstrap.min.css vendor/bootstrap/css/",
       "copy:bs:js": "mkdir -p vendor/bootstrap/js && cp node_modules/bootstrap/dist/js/bootstrap.bundle.min.js vendor/bootstrap/js/",
       "copy:bs": "npm run copy:bs:css && npm run copy:bs:js",
       "sass:watch": "sass --watch scss/style.scss css/style.css"
     }
   }
   ```

3) Compile SCSS:
   ```bash
   npx sass scss/style.scss css/style.css
   ```
   - Check the top of `css/style.css` — it contains the comment `Compiled from scss/style.scss by Sass`.
   - Requirement: `$primary` is set to red and `h1` is styled.

4) Open `index.html` in your browser.

## Project Structure
```
midterm-factorial-calculator/
├── css/
│   └── style.css
├── js/
│   ├── darkmodetoggle.js
│   └── main.js
├── pics/
├── scss/
│   └── style.scss
├── vendor/
│   └── bootstrap/
│       ├── css/bootstrap.min.css
│       └── js/bootstrap.bundle.min.js
└── index.html
```

## Git & Submission Notes
- **Initial Commit by 12:30 PM**: Make a first commit early.
- Add a `.gitignore` that excludes `node_modules/`.
- Push your repo, paste URL into the exam sheet, upload to Dropbox, and email the link to the TA.

## Grading Checklist
- [x] No CDN — local Bootstrap
- [x] Page structure: header/main/footer with specified content
- [x] Dark/Light mode buttons using `data-bs-theme-value`
- [x] JavaScript factorial in a separate file (`js/main.js`), prints `n! = result`
- [x] SCSS with `$primary: red;` and `h1` target; compiled to CSS
- [x] `node_modules` excluded from Git
```
