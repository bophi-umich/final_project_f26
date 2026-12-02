# Project plan: Personal Fitness / Diet Log (SI 539 final project)

**Student:** Bo Phi · **Type:** independent *coding* project · **Due:** Fri Dec 11, 2026, 11:59 pm (no late submissions) · **Presentation:** 3–4 min, week 15

> Edit freely. Anything in `[BRACKETS]` is something to fill in.

## 1. Goal
Build my own small site that logs one week of **physical activities** and **meals** in one place. Strava tracks my workouts but not my food, so I want a personal platform that has both. The audience is mostly me, plus anyone who wants inspiration or is just curious about my log.

### Deliverables from my proposal
- [ ] A simple homepage with background context for new users (`index.html`)
- [ ] Responsive pages that look good on mobile and desktop (mobile-first)
- [ ] The site run through an accessibility audit
- [ ] A page logging physical activities from the week (`activities.html`)
- [ ] A page logging meals / diet from the week (`eats.html`)
- [ ] At least a week of entries (7 days of data, photos, notes)

## 2. Scope: what is the original / advanced part
Instructor feedback: encourage CSS and JavaScript **beyond what we did in class**, and time spent writing site *content* does **not** count toward the 18–25 hours. Suggested "advanced" pieces (accept, drop, or swap):

**Data (answers my proposal's "good way to store the data" challenge)**
- Store each week's entries as a **JS array of objects** (hard-coded is fine, per the TA suggestion). Each entry has a day, date, name, notes, photo path, and alt text.
- **Render cards from the data** with JavaScript, so adding an entry means editing one object instead of copying HTML. This is my small "CMS".

**JavaScript**
- Data-driven cards (`createElement`, `textContent`).
- **Filter** by day / meal or activity type / cuisine / effort, and **search** notes.
- **Sort** by day, rating, minutes, effort.
- **Weekly summary** computed from the data (total active minutes, active days).
- **localStorage favorites**: heart an entry and have the page remember it.
- Announce results to screen readers with an `aria-live` status message.

**CSS**
- Mobile-first CSS **grid** (1 column, then 2 at 600px, then 3 at 1200px).
- **Custom properties** for the whole design system (below).
- **`clamp()`** fluid type for headings.
- Stretch: `:has()`, container queries for the cards, `aspect-ratio`, `prefers-reduced-motion`.

## 3. Design system (also in `style.css` as CSS custom properties)
Inspired by shen.land/about: olive-gold page, white/cream square boxes with a 2px black outline.

| Role | Variable | Value |
|---|---|---|
| Page background | `--page-bg` | `#a87932` (olive-gold) |
| Box (white / cream) | `--box-white` / `--box-cream` | `#ffffff` / `#f9f5e2` |
| Text | `--ink` | `#000000` (black text on all boxes) |
| Links | `--link` | `rgb(1,1,140)` (navy) |
| Highlight | `--highlight` | `rgba(255,208,0,.75)` |
| Accent blocks | `--tan --green --blue --orange --purple --red --mint` | `#e3c79d #89ad80 #9db1e3 #fcb33d #b09bc4 #e6786c #bacfc9` |

**Type scale** (font stack: `'Helvetica Neue', Helvetica, Arial, sans-serif`, using rem units so text respects the browser's font size):

| Use | Variable | Size |
|---|---|---|
| h1 | `--h1-size` | `clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem)` |
| h2 | `--text-lg` | 1.25rem |
| h3 / card title | `--text-md` | 1.1rem |
| body | `--text-base` | 1rem, line-height 1.5 |
| small / tags | `--text-sm`, `--text-xs` | 0.9rem, 0.85rem |

Other rules: square bullets, no border radius, 1rem page padding, lowercase casual voice, never use color as the only signal (use text labels, bold, and markers too).

## 4. Alignment with my proposal (compressed to Dec 2–11)
My proposal planned 3 weeks, but the project is due Dec 11. I've compressed it:

| Proposal plan | What it said | Now happens | Status |
|---|---|---|---|
| **Week 1** | Log 1 week of data, take photos and notes. Make a basic design system (colors, font sizing). Scaffold pages in VSCode. | **Dec 2–3.** Design system and page scaffolding are already in this repo. I still need to log my real week and photos. | scaffold + design system done; real data/photos to do |
| **Week 2** | Create the HTML, populate all content, connect CSS. | **Dec 3–5.** Fill the pages with my real log (as a JS data array), connect `style.css`/`script.js`. | to do |
| **Week 3** | Write the CSS and make it responsive from mobile to desktop. Create a GitHub repo and upload it. Run validators. | **Dec 6–10.** CSS polish, the accessibility audit, and the validators. The GitHub repo is already created. | repo done; rest to do |

My proposal's two challenges map to plan items:
- **"A good way to store the data"** → JS array of objects and rendered cards (Dec 3–4). A hard-coded fallback is fine.
- **"Responsive, mobile-first"** → the CSS is written mobile-first (1 column base, `min-width` media queries). I test at 320 / 600 / 1200px.

## 5. Day-by-day schedule (Dec 2–11)
**Only the "coding hours" column counts toward the 18–25 hour requirement.** Content writing, photos, report and slides are tracked separately and excluded.

| Date | Coding work | Coding hrs (est.) | Not counted (content, photos, report, slides) |
|---|---|---|---|
| Wed Dec 2 | Review scaffold, run validators once, enable GitHub Pages, check the design system | 2.0 | log meals/activities, take photos (~2 h) |
| Thu Dec 3 | Write the hard-coded data arrays in `script.js` (eats + activities) | 2.5 | keep writing notes + alt text (~1.5 h) |
| Fri Dec 4 | `renderCards()` builds cards from data, replacing the sample HTML | 2.5 | resize/export photos (~1 h) |
| Sat Dec 5 | Filter (select + search) and sort, plus the `aria-live` results message | 2.5 | |
| Sun Dec 6 | localStorage favorites with `aria-pressed` buttons, weekly summary computed from data | 2.0 | |
| Mon Dec 7 | Advanced CSS: container queries / `:has()`, `clamp()`, polish at 320 / 600 / 1200px | 2.5 | |
| Tue Dec 8 | Accessibility audit (keyboard-only, VoiceOver, axe/WAVE/Lighthouse) and fixes | 2.5 | |
| Wed Dec 9 | W3C HTML + CSS validators, fix errors, write up 3+ failed attempts | 2.0 | |
| Thu Dec 10 | Final bug fixes and cross-browser/mobile check | 1.5 | report from template (~2 h), 1–2 slides (~1 h), rehearse |
| Fri Dec 11 | Last link/Pages check, **submit before 11:59 pm** | 0.5 | |
| **Total** | | **≈ 20.5** (target 18–25) | |

If something runs long, drop localStorage favorites first and keep the data, render, and filter/sort pieces.

## 6. Hours log (fill in as you go, and keep it honest)
| Date | Coding hours | What I did | What went wrong / what I learned |
|---|---|---|---|
| Dec 2 | | | |
| Dec 3 | | | |
| Dec 4 | | | |
| Dec 5 | | | |
| Dec 6 | | | |
| Dec 7 | | | |
| Dec 8 | | | |
| Dec 9 | | | |
| Dec 10 | | | |
| Dec 11 | | | |
| **Total** | | | |

(Keep a separate tally of content/report/slides time, but it doesn't count toward the 18–25 hours.)

## 7. Accessibility checklist (all code additions must be accessible)
- [ ] Valid semantic HTML5: `lang`, `<title>`, viewport meta, `header` / `nav` / `main` / `footer`, one `h1` per page, headings in order
- [ ] Skip-to-content link works (Tab once on each page)
- [ ] `aria-current="page"` on the current nav link
- [ ] Visible `:focus-visible` outline on every link, button, and form control
- [ ] Every `<img>` has meaningful alt text; the placeholder blocks are replaced by real photos with alt
- [ ] Every form control has a `<label>`
- [ ] Color contrast at least 4.5:1 (body text) and 3:1 (large text, UI borders)
- [ ] Nothing conveyed by color alone (day, meal, effort are all written in text)
- [ ] `prefers-reduced-motion` respected (any animation or transition I add)
- [ ] Any JS-created content (cards, results message) is reachable by keyboard and announced (`aria-live`)
- [ ] **Keyboard-only pass:** Tab, Shift+Tab, Enter, Space; no traps, and the focus order matches the visual order
- [ ] **VoiceOver pass** (Mac: Cmd+F5): headings rotor, landmarks, form labels, card reading order
- [ ] **Tools:** axe DevTools, WAVE, Lighthouse accessibility score; save screenshots of before/after
- [ ] **Zoom:** 200% browser zoom and larger text without losing content
- [ ] **Validators:** W3C HTML (validator.w3.org) and CSS (jigsaw.w3.org/css-validator), both with no errors

## 8. Risks and challenges
| Risk | Plan |
|---|---|
| Only ~9 days left, and the data/photo logging takes real time | Log the real week on Dec 2–3 first; sample entries stay until then |
| JavaScript is the new/hard part | Keep the data array simple; build in small steps (render, then filter, then sort); the TODOs in `script.js` follow that order |
| Storing the data | Hard-coded array of objects (allowed); no backend |
| Screen readers and dynamic updates | `aria-live` status plus real buttons/labels; test with VoiceOver early (Dec 5), not only on Dec 8 |
| Big phone photos slow the page | Resize to ~1000px wide, JPG under 200 KB (see `images/README.txt`) |
| Time creeping into content writing | Track it in the "not counted" column |
| Fixed/sticky footer covering content at high zoom | Footer is `position: sticky` (takes up space); test at 200% zoom |

## 9. Document 3+ failed attempts (rubric: quality of research)
For each, write: **what I tried → what happened → how I debugged it (search terms, docs, DevTools) → what finally worked.**
1. [Attempt 1]
2. [Attempt 2]
3. [Attempt 3]
4. [more if you have them]

Also write a short "new concept" explanation (in my own words) for each new tool I used, e.g. CSS container queries, `localStorage`, `aria-live`, `Array.prototype.sort`.

## 10. Presentation outline (3–4 min, 1–2 slides)
Show only my unique work, not what we did in class. Practice with a timer; stay **under 4 minutes**.
1. **What did I add?** (≈1 min): the data-driven log, filter/sort, favorites, and advanced CSS. Screenshot or live demo.
2. **How did I do it?** (≈1.5 min): the data array → `renderCards()`, the CSS custom properties/grid, and one code snippet.
3. **Did it work?** (≈1 min): what failed, 1–2 of the failed attempts, and the accessibility results (before/after audit).
4. Link to the live site and repo on the last slide.

## 11. Rubric → plan map
| Rubric (points) | Where it's covered |
|---|---|
| **Originality (40)**: something we didn't do in class, my own work | Section 2: data-driven cards, filter/sort, favorites, container queries/`:has()`; my own design and my own real log |
| **Amount of work (40)**: documented hours in the 18–25 range | Section 5 schedule (≈20.5 h) and Section 6 hours log, with content time kept separate |
| **Quality of code/research (30)**: validated code, explained new concepts, 3+ fix attempts | Section 7 (validators/audits), Section 9 (failed attempts + concept notes), commented code |
| **Presentation (15)**: under 4 minutes, only unique work | Section 10 outline; rehearse on Dec 10 |
| **Required: all code is accessible** | Section 7 checklist |

## 12. Submission checklist (Fri Dec 11, 11:59 pm, no late)
- [ ] Live site works: https://bophi-umich.github.io/final_project_f26/ (open in a private window)
- [ ] Repo link: https://github.com/bophi-umich/final_project_f26 (public, latest commit pushed)
- [ ] Slides link set to "anyone with the link can view"
- [ ] Report **copied from the course writeup template** and filled in: links, project summary, scope/originality, where time went, challenges/lessons, accessibility explanation, weekly progress (hours / challenges / successes)
- [ ] Hours log shows 18–25 coding hours
- [ ] 3+ failed attempts documented
- [ ] Submit the report link/PDF in Canvas **before 11:59 pm**
- [ ] Be ready to present in week 15
