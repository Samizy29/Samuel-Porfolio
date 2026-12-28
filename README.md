# Samuel Akintola Oni — Portfolio

A bespoke portfolio for Samuel Akintola Oni, a Ghana-based web developer and designer looking for a first role and freelance work.

![Portfolio homepage](./preview.png)

## The positioning

Most junior portfolios say “I build websites.” This one makes a business argument:

> **Websites that make small businesses look big.**

It presents Samuel as a developer who thinks like a designer and cares about what a website is *for*: helping a small business be found, trusted and chosen. Every section supports that idea — the browser illustration, the three outcomes, the service cards, the five industry concepts and the contact pitch.

The “long game” card handles the wealth ambition without hype or a get-rich-quick promise:

1. Earn the first seat.
2. Become the go-to.
3. Build products and create jobs in Ghana.

No portfolio can guarantee a job or make someone a millionaire. This site is built to win the first conversation; the career and business results come from the work that follows.

## What is in the site

- A typographic, editorial visual identity: warm paper, ink, lime and signal orange.
- Self-hosted **Bricolage Grotesque**, **Instrument Serif** and **Space Mono** — no Google Fonts request at runtime.
- A conversion-focused hero with a rotating call to action inside an illustrated browser.
- Three outcome pillars: **Be found. Be trusted. Be chosen.**
- Three service cards covering frontend development, interface design and web polish.
- Five responsive concept previews, each designed and coded in HTML/CSS:
  - Barbershop booking site
  - Ice cream shop interface
  - Coffee brand website
  - Restaurant web design
  - Fast-food ordering site
- A positioning-led About section, long-term vision card and structured toolkit.
- A direct contact section with a pre-filled `mailto:` link and a working copy-email button.
- Mobile navigation with scroll lock, Escape-to-close and focus return.
- Accessible defaults: skip link, semantic landmarks, a single `h1`, visible focus rings, descriptive labels, reduced-motion support and progressive reveal animations.
- Open Graph-ready basics via the page title and meta description. A social preview image can be added when a production URL exists.

## Files

```text
Samuel-Porfolio/
├── index.html                  # All page content and structure
├── preview.png                 # Current 1440×900 homepage preview
├── README.md
└── assets/
    ├── css/
    │   └── styles.css          # Complete design system, layouts, previews and responsive rules
    ├── js/
    │   └── main.js             # Navigation, copy email, rotator, reveal and scroll-spy
    ├── fonts/
    │   ├── *.woff2             # Self-hosted font files
    │   └── OFL-*.txt           # Font licence notices
    └── img/
        └── favicon.svg         # Custom S. monogram
```

The old template images, Swiper/ScrollReveal scripts, template text file and blank résumé PDF have been moved to `..\Samuel-Porfolio-legacy-backup\`. The portfolio folder now contains only files that ship with the new site.

## Preview locally

No build step or package install is needed.

```powershell
cd C:\Users\USER\Desktop\Samuel-Porfolio
python -m http.server 8765
```

Then open `http://localhost:8765`.

A local server is recommended over opening `index.html` directly because clipboard behaviour is more consistent on `localhost`.

## Content notes and honesty

The original folder was a lightly edited template. It contained several things that would undermine a real job application, so the redesign deliberately removed them:

- Fake-looking experience sections (“Google In”) and duplicated roles.
- Placeholder social links that only went to LinkedIn, GitHub, Dribbble and GitLab homepages.
- A location of “Lima, Peru”.
- An empty résumé PDF (the file was blank).
- The template author’s hidden contact details.
- Stock photos of a different person and stock imagery that did not match the listed projects.

The new content uses only details supported by the original portfolio or by the brief:

- Name: **Samuel Akintola Oni**
- Role: **Web developer and designer**
- Base: **Ghana** (from the brief; remote-friendly is stated as a working preference, not a claimed history)
- Email: **clickwise742@gmail.com** (from the original site — confirm this is still the best address)
- Skills and tools: taken from the original services section
- Project industries: barbershop, ice cream, coffee, restaurant and fast food, reinterpreted as concept studies

### About the project cards

The five project cards are **self-initiated design directions**, not client case studies. Their previews are illustrative designs built for this portfolio, and the page says so plainly. There are no invented client names, results, testimonials, years of experience or performance metrics.

That is intentional. A hiring manager can spot stock imagery and inflated claims quickly; a clear, honest concept is more credible than a fake client.

## Before sending it to employers

Do these in order:

1. **Make a real one-page résumé.** There is no working résumé in this folder yet. Create a clean PDF with contact details, skills, real education/training, any volunteering or freelance work, and links to live work.
2. **Turn the concept cards into real proof.** Pick the two strongest concepts, actually build and deploy them, and replace the illustrative preview with a live link and short case study: the problem, your decisions, the stack and what you learned. “Built this and shipped it” beats five concepts.
3. **Add only real profiles.** If LinkedIn or GitHub are active and presentable, add them to the contact section. Do not restore placeholder links.
4. **Confirm the email address and add WhatsApp if wanted.** WhatsApp is how many Ghanaian businesses prefer to talk.
5. **Get a custom domain and deploy.** GitHub Pages, Cloudflare Pages, Netlify or Vercel all work for this static site. Use HTTPS so the clipboard API works reliably.
6. **Add analytics only if you will use it.** Privacy-friendly page-view tracking is enough; do not add invasive trackers.
7. **Use the site in outreach.** For a junior role message, lead with one line about the business outcome, link the site and attach the real résumé. For freelance outreach, lead with a specific problem you noticed on the business’s current website.

## Editing guide

- **Copy and sections:** edit `index.html`.
- **Colours, spacing, type, motion and breakpoints:** edit the tokens at the top of `assets/css/styles.css`.
- **Concept preview colours:** each `.pv--*` class in `styles.css` has its own small palette.
- **Navigation, copy button and motion:** edit `assets/js/main.js`.
- **Preview image:** replace `preview.png` after major visual changes.
- **Favicon:** replace `assets/img/favicon.svg` with the same filename if you change the monogram.

## Browser checks

The final layout was checked in Chrome at 390px, 768px and 1440px viewport widths:

- No horizontal page overflow at any of those widths.
- All self-hosted fonts load.
- One `h1`, no duplicate IDs and no empty placeholder links.
- Mobile menu opens, locks page scroll, moves focus into the menu, closes on Escape and returns focus to the toggle.
- Copy-email button returned the correct address to the clipboard under a trusted click.
- Active navigation moves through Why, What I do, Concepts, About and Contact.
- Rotating hero phrase and scroll reveal animations work; reduced-motion mode disables them.
- No console exceptions or failed resource loads.

## Fonts

The bundled fonts are distributed under the SIL Open Font License 1.1. The licence notices are included beside the font files in `assets/fonts/`.
