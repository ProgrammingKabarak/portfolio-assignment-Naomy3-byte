# Personal Portfolio Website

A responsive personal portfolio website built with HTML5, CSS3, and vanilla
JavaScript for the Markup and Scripting capstone project.

## Student details

| | |
|---|---|
| **Student name** | Naomi Jepkogei |
| **Registration number** | *(add your registration number here)* |
| **Course** | Markup and Scripting |
| **Institution** | Kabarak University |

## Live website

**https://naomy3-byte.github.io/portfolio/**

## GitHub repository

**https://github.com/Naomy3-byte/portfolio**

## Project description

This portfolio presents my profile, technical skills, projects, resume, and
contact information in a single responsive page. It was built entirely from
scratch with semantic HTML, modern CSS, and plain JavaScript, without any
frameworks, libraries, or templates. The site works on phones, tablets, laptops,
and desktops, and supports both light and dark themes.

## Technologies used

- **HTML5** — semantic structure, forms, meta tags, favicon, accessibility features
- **CSS3** — custom properties, Flexbox, CSS Grid, media queries, animations, transitions
- **JavaScript (ES6)** — DOM manipulation, events, form validation, `localStorage`, `IntersectionObserver`
- **Git & GitHub** — version control and hosting with GitHub Pages
- **Google Fonts** — Fraunces and Inter typefaces

## Features implemented

**Structure & content**

- Home / hero, About, Skills, Projects, Resume, Contact, and Footer sections
- Downloadable PDF CV
- At least five projects with descriptions, technologies, and links

**Interactive JavaScript features**

1. Responsive navigation menu with an animated hamburger toggle
2. Dark / light mode toggle that remembers your choice (`localStorage`)
3. Typing animation for the professional title
4. Dynamic greeting based on the time of day
5. Scroll-reveal animations using `IntersectionObserver`
6. Animated skill bars that fill as they scroll into view
7. Active navigation link highlighting while scrolling
8. Project filtering by category
9. Scroll-to-top button
10. Contact form validation with inline error messages

**Design & accessibility**

- Fully responsive layout (mobile, tablet, laptop, desktop)
- Semantic HTML with alt text, form labels, and ARIA attributes
- Visible keyboard focus styles and a skip-to-content link
- Sufficient colour contrast in both themes
- Respects the user's reduced-motion preference

## Project structure

```
portfolio/
├── index.html            # Page structure (semantic HTML5)
├── css/
│   └── style.css         # All styling (Flexbox, Grid, animations, themes)
├── js/
│   └── main.js           # All interactivity (vanilla JavaScript)
├── assets/
│   ├── images/           # Avatar, favicon, project previews
│   └── cv/               # Downloadable PDF CV
└── README.md
```

## How to run locally

No build tools are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Naomy3-byte/portfolio.git
   ```
2. Open the folder:
   ```bash
   cd portfolio
   ```
3. Open `index.html` in your browser. For the best experience (so all paths and
   fonts load correctly), serve it with a simple local server, for example:
   ```bash
   python -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## Author

**Naomi Jepkogei** — [github.com/Naomy3-byte](https://github.com/Naomy3-byte)

---

© 2026 Naomi Jepkogei. Built with HTML, CSS, and JavaScript.
