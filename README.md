# Jay's Portfolio (React)

## Where each file goes

```
jay-portfolio/
├── index.html              ← Vite entry (loads React)
├── package.json            ← dependencies & scripts
├── vite.config.js
├── public/                 ← static images (NOT inside src/)
│   ├── 2x2.jpg             ← your photo (copy from old site)
│   ├── project1.png
│   └── project2.png
└── src/
    ├── main.jsx            ← boots React (don't edit much)
    ├── App.jsx             ← page layout + dark mode state
    ├── App.css             ← your old style.css (mostly here)
    ├── index.css           ← tiny global reset
    └── components/         ← one file per section
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── SkillsAndHobbies.jsx
        ├── Projects.jsx
        ├── Socials.jsx
        └── Footer.jsx
```

## Run the site

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Open a terminal in this folder (`jay-portfolio`).
3. Run:

```bash
npm install
npm run dev
```

4. Open the URL shown (usually http://localhost:5173).

## Copy your images

Put `2x2.jpg`, `project1.png`, and `project2.png` in the **`public`** folder (same names as before). In React they are referenced as `/2x2.jpg`, etc.
