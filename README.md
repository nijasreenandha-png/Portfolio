# Nija.R: BCA Student Portfolio

A personal portfolio website for a first-year BCA student at Jain University, Kochi. It is built with plain **HTML, CSS and JavaScript**, with no frameworks and no external libraries.

The site is designed to show potential, practical skills, genuine achievements and continuous learning, not to pretend to be an experienced engineer's résumé.

---

## Folder structure

```
portfolio/
├── index.html        # Page structure (semantic HTML5)
├── css/
│   └── style.css     # All styling, colours and animations
├── js/
│   └── script.js     # Your data + all interactivity
├── README.md         # This file
├── resume.pdf        # (add this) your resume for the Download button
└── images/           # (create this) profile photo, certificate images
```

## Running the website

1. Keep the folder structure exactly as shown above.
2. Double-click `index.html`. It opens in your browser, with no server or installation needed.
3. To edit, open the folder in VS Code, save your changes and refresh the browser.

---

## Customising your content

### Data lists in `js/script.js`

Most of your content lives in lists at the top of `script.js`, so you rarely need to touch the HTML.

| What | List name | Notes |
|---|---|---|
| Typing text in the hero | `TYPING_WORDS` | Any short phrases |
| Education timeline | `EDUCATION` | Fill in your previous qualification and school |
| Skills | `DEFAULT_SKILLS` | Level is 0 to 100. Keep it honest. |
| Achievements | `ACHIEVEMENTS` | See below |
| Projects | `PROJECTS` | Add your GitHub and demo links |
| Certificates | `CERTS` | Add image paths like `images/python.jpg` |
| Workshops and activities | `ACTIVITIES` | Timeline entries |

### Adding a real achievement

Every achievement ships as a **Sample** placeholder. To replace one:

```js
{
  category: "Programming",           // Academic, Programming, Projects,
                                     // Technical events, Learning, Leadership
  title: "Solved 50 problems on HackerRank",
  desc: "Completed the Python and Problem Solving tracks.",
  date: "March 2027",
  proof: "images/hackerrank.jpg",    // optional proof image
  link: "https://...",               // optional external link
  sample: false                      // removes the "Sample" badge
}
```

Only add achievements you have genuinely earned. Delete any sample cards you don't need.

### Edits in `index.html`

- **GitHub and LinkedIn:** replace `your-username` in the hero and contact sections.
- **Email:** replace `your-email@example.com` in the contact section.
- **About section:** rewrite the paragraphs in your own words.
- **Profile photo:** change the `src` of `<img id="profileImg">` to `images/profile.jpg`.
- **Resume:** put your PDF next to `index.html` and name it `resume.pdf`.

### Skills section (no code needed)

On the live page you can drag each skill's level slider, remove a skill with ✕, add a new skill with the form, and reset to the defaults. These changes are saved in **your own browser only** (localStorage). To change the defaults for every visitor, edit `DEFAULT_SKILLS`.

---

## Colour palette

Defined as CSS variables at the top of `css/style.css`.

| Role | Colour |
|---|---|
| Background | `#0B132B` (deep navy) |
| Secondary background | `#1C2541` |
| Primary accent | `#FF7A30` (warm orange) |
| Secondary accent | `#F4A261` |
| Main text | `#FFFFFF` |
| Muted text | `#B8C1D1` |

Cards use a slightly lighter navy (`#26335C`) so they stand out from section backgrounds. The light theme uses a pale background with the same orange accents.

## Features

- Responsive layout for mobile, tablet and desktop
- Hamburger menu, smooth scrolling and active-section highlighting
- Dark and light mode toggle (remembered between visits)
- Typing animation in the hero
- Moving elements: drifting glow orbs, floating code symbols, a spinning ring around the photo, a scrolling technologies strip and slow rings behind the achievements
- Scroll-reveal animations
- Achievements section with category filters
- Expandable project cards with hover animations
- Certificate preview window (press Esc or click outside to close)
- Timeline layouts for education and activities
- Contact form with validation
- Back-to-top button
- Animations switch off for visitors who prefer reduced motion

## Notes and limitations

- **The contact form has no backend.** After validation it opens the visitor's email app with the message filled in. To receive messages directly, you would need a form service or a server.
- **Placeholders are placeholders.** Sample achievements, certificates and activities are labelled "(sample)" and contain no real results. Replace them with genuine ones.
- **The resume button** downloads `resume.pdf`. It will fail until you add that file.
- **The scrolling strip** is built from your skills list when the page loads. Refresh the page after adding or removing skills to update it.
- **Education dates** (2026 to 2029, expected) are a guess. Correct them to match your course.

## Publishing it (optional)

You can host the folder free on **GitHub Pages**:

1. Create a GitHub repository and upload the files, keeping the folder structure.
2. In the repository, go to **Settings → Pages**.
3. Choose the main branch as the source and save.
4. GitHub gives you a public link to put on your resume and LinkedIn.

## Built with

HTML5 · CSS3 · Vanilla JavaScript
