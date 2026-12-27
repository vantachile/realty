<div align="center">

<img src="./vantachile-avatar.png" width="176" height="176" alt="vantachile" />

# VANTACHILE

### Luxury real estate showcase

A one page agency website with large photography, scroll animation, a horizontal gallery and a request form that opens Telegram.

<br />

[![GitHub](https://img.shields.io/badge/GitHub-vantachile-0B1224?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vantachile)
[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-0B1224?style=for-the-badge&logo=telegram&logoColor=2F8CFF)](https://t.me/vantachile)
[![Deployment](https://img.shields.io/badge/Deployment-GitHub%20Pages-0B1224?style=for-the-badge&logo=githubpages&logoColor=2F8CFF)](https://pages.github.com/)

<br />

**Big photos, slow movement and one clear way to get in touch.**

</div>

---

## Preview

<div align="center">

<img src="./assets/preview/01-intro.webp" width="100%" alt="Loading counter, curtain opening and the headline" />

<sub><b>Intro</b>: the counter runs to 100, the curtain opens and the headline comes in</sub>

<br />
<br />

<img src="./assets/preview/02-properties.webp" width="100%" alt="Featured properties zooming out on scroll" />

<sub><b>Properties</b>: each photo pulls back as you scroll, then the next image wipes into view</sub>

<br />
<br />

<img src="./assets/preview/03-gallery.webp" width="100%" alt="Horizontal gallery moving on scroll" />

<sub><b>Gallery</b>: the page holds still while the photos travel sideways</sub>

<br />
<br />

<img src="./assets/preview/04-contact.webp" width="100%" alt="Request form being filled in" />

<sub><b>Request</b>: the visitor fills in the form and gets a ready Telegram message</sub>

<br />
<br />

<sub>Preview clips are rendered from the site's photos, fonts, colors and animation timings.</sub>

[**Open the live site →**](https://vantachile.github.io/vantachile-realty/)

</div>

---

## Contents

| No. | Section | Description |
|:--:|:--|:--|
| 01 | [Project overview](#01--project-overview) | What this site is |
| 02 | [The idea](#02--the-idea) | Why it looks and moves this way |
| 03 | [Creative direction](#03--creative-direction) | Photography, color and motion |
| 04 | [Interface architecture](#04--interface-architecture) | How the page is layered |
| 05 | [Photography layer](#05--photography-layer) | The images and how they load |
| 06 | [Main website](#06--main-website) | Every section on the page |
| 07 | [Motion layer](#07--motion-layer) | Each animation and its settings |
| 08 | [Reveal effects](#08--reveal-effects) | Curtain, wipe and text masks |
| 09 | [Visual system](#09--visual-system) | Colors, type and spacing |
| 10 | [Interaction principles](#10--interaction-principles) | How controls respond |
| 11 | [Information architecture](#11--information-architecture) | The order of the page |
| 12 | [Responsive experience](#12--responsive-experience) | Desktop and mobile behavior |
| 13 | [Accessibility and comfort](#13--accessibility-and-comfort) | What works and what still needs work |
| 14 | [Design decisions](#14--design-decisions) | Choices and reasons |
| 15 | [Development approach](#15--development-approach) | How this version was made |
| 16 | [Working with the project](#16--working-with-the-project) | Setup, structure and editing |
| 17 | [Quality review](#17--quality-review) | Checklist before publishing |
| 18 | [Privacy and responsibility](#18--privacy-and-responsibility) | Publishing safely |
| 19 | [Publishing](#19--publishing) | GitHub Pages workflow |
| 20 | [Troubleshooting](#20--troubleshooting) | Common problems |
| 21 | [Credits](#21--credits) | Base project and resources |
| 22 | [Contact](#22--contact) | Where to write |

---

## 01 / Project overview

### A real estate site built around the photos

vantachile is a single page website for a luxury real estate agency. It shows featured homes with prices, explains how the agency works, has a photo gallery, introduces a team, shows client reviews and ends with a request form.

The page is meant to feel calm and expensive. The photos take most of the screen, the text is short and the animation follows the scroll.

The properties, prices, team members and reviews are sample content. They show how a finished site would look. Replace them with real information before offering anything to clients.

### Project details

| Property | Details |
|:--|:--|
| Project name | vantachile |
| Format | One page real estate website |
| Language | English |
| Currency | US dollars |
| Framework | Next.js 16 with the App Router |
| Hosting | GitHub Pages, static export |
| Contact | [t.me/vantachile](https://t.me/vantachile) |

### What defines the project

**Photography first**

The hero, the property cards and the gallery all use wide images with soft dark gradients so the text stays readable.

**Scroll driven movement**

Photos zoom, sections rise into place and the gallery slides sideways. Most of it is tied to how far you have scrolled.

**One contact channel**

The only contact on the site is Telegram. The form writes the message for you and the visitor just presses Send.

**Static hosting**

There is no server and no database. The whole site is built into plain files.

### Usual agency template and this version

| Usual template | vantachile |
|:--|:--|
| Grid of small listing cards | Three full width property views |
| Image carousel with arrows | Gallery that moves with the scroll |
| Form that stores data on a server | Form that opens a Telegram message |
| Row of social icons | A single Telegram button |

### What the project is not

This is a showcase. It has no live listings, no search, no booking calendar, no payments and no user accounts.

---

## 02 / The idea

### Why this project exists

Buying an expensive home starts with looking at it. A table of square meters comes later. So the site gives the pictures room and lets the visitor move through them slowly.

### Why movement is tied to scrolling

The visitor already controls the scroll. When a photo reacts to it, the movement feels like part of their action. Nothing autoplays in a loop except the small gold shape in the hero.

### Why Telegram

A request form usually needs a backend, spam protection and somewhere to keep personal data. A prefilled Telegram link needs none of that. The visitor sees the exact text before it is sent.

### The central idea

> Show the homes well, then make it easy to ask about one.

---

## 03 / Creative direction

### Three parts of one look

| Part | What it adds | Where you see it |
|:--|:--|:--|
| Architecture photography | Subject and scale | Hero, cards, gallery |
| Near black and gold | A quiet, premium tone | Background, labels, buttons |
| Film-like motion | Pace and depth | Curtain, zoom, wipe, parallax |

### Photography

Exteriors sit next to interiors, daylight next to evening shots. The mix gives a sense of what living in these places is like.

### Color

The background is a warm near black. Text is ivory, which is softer on the eyes than pure white. Gold marks labels, the main buttons and focus lines on form fields.

### Motion

Easing curves are slow at the end, so elements settle gently. The curtain at the start sets the pace for everything after it.

---

## 04 / Interface architecture

### Three layers

```text
+------------------------------------------------------------+
|  LAYER 03   MOTION                                          |
|  preloader / scroll effects / text reveal / gold 3D shape   |
+------------------------------------------------------------+
|  LAYER 02   CONTENT                                         |
|  navigation / sections / form / footer                      |
+------------------------------------------------------------+
|  LAYER 01   PHOTOGRAPHY                                     |
|  property images / gradients / dark background              |
+------------------------------------------------------------+
```

| Layer | Responsibility | Question it answers |
|:--:|:--|:--|
| 01 | Photography | What does the place look like? |
| 02 | Content | What is offered and how do I ask? |
| 03 | Motion | What changed as I scrolled? |

The layers are kept apart in the code too. Images are listed in `src/lib/images.ts`, sections live in `src/components` and shared animation logic lives in `src/hooks`.

---

## 05 / Photography layer

### Where the images are

```text
public/assets/images/
  properties/   houses, facades and interiors
  team/         four portraits
  clients/      four small review avatars
```

Every image has an English alt description in `src/lib/images.ts`.

### Loading

GitHub Pages cannot resize images on the fly, so Next.js image optimization is turned off and the files are served as they are. The team portraits were compressed for this reason. They went from several megabytes down to about 420 KB for all four.

### Paths

On GitHub Pages the site lives in a subfolder named after the repository. `images.ts` adds that prefix to every image path from `NEXT_PUBLIC_BASE_PATH`.

### Before you swap a photo

1. Keep the same file name or update `images.ts`.
2. Use a wide image for the hero and property cards.
3. Keep the file reasonably small, ideally under 500 KB.
4. Check that you are allowed to use it.

---

## 06 / Main website

### Navigation

A fixed bar with links to Properties, Agency, Gallery, Testimonials and Contact, plus a "Book a viewing" button. After 80 pixels of scrolling it gets a blurred dark background. The link for the section in the middle of the screen is highlighted. On phones it turns into a full screen menu that closes with the Escape key.

### Hero

A villa with an infinity pool, the headline "Every address tells a story.", a short description and a button that jumps to the properties. On desktop a gold wireframe icosahedron floats in the top right corner.

### Featured properties

| Property | Location | Sample price |
|:--|:--|--:|
| Villa Azur | Cap-Ferrat, France | $7,260,000 |
| Haussmann Penthouse | Paris, 8th arr. | $5,290,000 |
| Hillside House | Saint-Tropez | $8,810,000 |

### Why vantachile

Four short points next to a photo that wipes in from the left: local expertise, international network, tailored support and confidentiality.

### Gallery

Six photos. On wide screens the section is pinned and vertical scrolling moves them sideways. On phones you swipe through them.

### Agency

Four sample team members with portraits and roles.

### Testimonials

Four sample reviews in cards over a faded interior photo.

### Contact

Name, email, phone and a free text field. After you press "Send my request" the site opens `t.me/vantachile` with this message filled in:

```text
Hello! I would like to submit a request.
Name: ...
Email: ...
Phone: ...
Project: ...
```

Nothing is sent until the visitor presses Send in Telegram. If the app did not open, the page shows an "Open Telegram" link.

### Footer

Short description, quick links, the copyright line and the Telegram button.

---

## 07 / Motion layer

### Every animation on the page

| Effect | Where | Settings |
|:--|:--|:--|
| Loading counter | Preloader | 0 to 100 in 1.5 s |
| Curtain | Preloader | Two panels, 1.1 s |
| Line reveal | Hero headline | 1.1 s, 0.08 s between lines |
| Fade up | Hero text and button | 0.9 s, starts after 0.9 s |
| Parallax | Hero photo | Moves and scales with scroll, desktop only |
| Zoom out | Property photos | Scale 1.35 to 1, desktop only |
| Section reveal | Most blocks | 60 px rise over 1 s |
| Wipe | Why vantachile photo | 1.4 s |
| Pinned scroll | Gallery | Screens 768 px and wider |
| Smooth scroll | Whole page | Lenis, 1.15 s |

### Tools

GSAP does the animation, ScrollTrigger connects it to the scroll position and SplitText breaks the headline into lines. Lenis smooths the scroll and reports to ScrollTrigger so both stay in sync. The 3D shape is drawn with Three.js through React Three Fiber.

### Cleanup

Components use `useGSAP`, so animations are removed when a component unmounts.

---

## 08 / Reveal effects

### The curtain

```text
   [ left panel ][ right panel ]      start
   [ panel ]   PAGE    [ panel ]      opening
            PAGE VISIBLE              done
```

Scrolling is locked while the preloader is on screen. Smooth scroll starts only after the curtain is gone.

### The wipe

The image in the "Why vantachile" section is clipped to zero width and then opened to full width once it reaches the lower part of the screen.

### The text mask

The headline is split into lines. Each line sits inside its own mask and slides up from below it.

### Use it sparingly

These three effects each appear in one place. Repeating them in every section would make the page tiring.

---

## 09 / Visual system

### Colors

| Name | Value | Use |
|:--|:--|:--|
| Ink | `#0b0a08` | Page background |
| Surface | `#1e1b16` | Cards and notices |
| Ivory | `#f4eee2` | Main text |
| Stone | `#a79e8e` | Secondary text |
| Gold | `#c6a15b` | Labels, buttons, accents |

They are defined in `tailwind.config.ts`.

### Typography

**Clash Display** is used for headings and the wordmark. **General Sans** is used for body text and labels. Both are stored locally as `woff2` files, so the site does not call a font service.

### Spacing

Side margins grow with the screen from 1.25rem to 4rem. Space between sections grows from 5rem to 10rem.

### Icon

A white V on a dark graphite square, in `src/app/icon.svg`.

---

## 10 / Interaction principles

| State | What happens |
|:--|:--|
| Hover on a nav link | Turns gold and gets an underline |
| Active section | Its nav link stays gold |
| Hover on a button | Gold fill or a slight grow |
| Hover on a portrait | The photo zooms a little |
| Focused form field | The bottom line turns gold |
| Empty required field | The browser asks to fill it in |
| Form submitted | A notice replaces the form |

Name and email are required. Phone and project text are optional.

---

## 11 / Information architecture

The order follows how a visitor thinks about it:

1. Hero: what kind of place is this?
2. Featured properties: what can I buy?
3. Why vantachile: why ask these people?
4. Gallery: show me more.
5. Agency: who will answer?
6. Testimonials: what did others say?
7. Contact: how do I start?

Every "Book a viewing" button leads to the same form.

---

## 12 / Responsive experience

| Element | Screens 768 px and wider | Below 768 px |
|:--|:--|:--|
| Navigation | Links and button in the bar | Full screen menu |
| Hero parallax | On | Off |
| 3D shape | Shown | Hidden |
| Property zoom | On | Off |
| Gallery | Pinned sideways scroll | Swipe |
| Grids | Several columns | Fewer columns |

The heavier effects are switched off on phones to keep scrolling smooth.

---

## 13 / Accessibility and comfort

### What is in place

- Images have alt text.
- The menu button has a label and reports whether it is open.
- The menu closes with Escape.
- The preloader is skipped for people who ask for reduced motion.

### What still needs work

- The other scroll animations do not check the reduced motion setting yet.
- Form fields rely on placeholders and have no visible labels.
- Small gray text over photos should be checked for contrast.

---

## 14 / Design decisions

### Why one page?

There is little enough content that scrolling is faster than opening pages.

### Why a dark background?

Bright interiors and blue pools stand out against it.

### Why only three featured properties?

Each one gets almost a full screen. A longer list would belong on a separate catalog page.

### Why no backend?

The site has nothing to store. Fewer parts means fewer things to break or secure.

### Why dollars?

The site is in English, so prices are shown in US dollars. They were converted from the original euro figures at about 1.07 in late December 2026 and rounded. They are not updated automatically.

---

## 15 / Development approach

### How this version was made

The starting point was **YourHome**, a French language real estate showcase built with Next.js, React, TypeScript, Tailwind and GSAP. The layout and animation system come from that project. This version adapts it.

| Step | What changed |
|:--:|:--|
| 1 | Renamed the site to vantachile, including the title, description, logo text and package name |
| 2 | Translated the interface, alt texts and section anchors to English |
| 3 | Converted prices from euros to US dollars |
| 4 | Made the form build a Telegram message |
| 5 | Removed social links and left one Telegram button |
| 6 | Replaced the browser tab icon |
| 7 | Switched Next.js to static export |
| 8 | Fixed image and font paths for a GitHub Pages subfolder |
| 9 | Compressed the team portraits |
| 10 | Added the GitHub Actions workflow |

### What was kept

The section order, the design, the fonts, the photos, the animation settings and the sample team and reviews.

---

## 16 / Working with the project

### Run it locally

You need Node.js 22 or a compatible version.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. To build the static files run `npm run build`. The result appears in the `out` folder.

### Structure

```text
.github/workflows/deploy.yml    publishing
public/                         photos and fonts
src/
  app/          layout, page, styles, icon
  components/   one file per section
  hooks/        reveal and screen size helpers
  lib/          images, contact link, GSAP, Lenis
next.config.ts                  static export settings
tailwind.config.ts              colors and spacing
```

### Common edits

| You want to change | Open |
|:--|:--|
| Telegram link | `src/lib/contact.ts` |
| Properties and prices | `src/components/FeaturedProperties.tsx` |
| Photos and alt text | `src/lib/images.ts` |
| Team | `src/components/Agency.tsx` |
| Reviews | `src/components/Testimonials.tsx` |
| Headline | `src/components/Hero.tsx` |
| Page title | `src/app/layout.tsx` |
| Colors | `tailwind.config.ts` and `src/app/globals.css` |

---

## 17 / Quality review

### Content

- [ ] Sample properties are replaced with real ones.
- [ ] Sample team and reviews are replaced or removed.
- [ ] Claims such as years of experience and reply time are true.
- [ ] Prices are current.

### Visual

- [ ] Text is readable over every photo.
- [ ] New images match the others in quality.
- [ ] Nothing overflows sideways on a phone.

### Interaction

- [ ] Every nav link lands on its section.
- [ ] The form opens Telegram with the right text.
- [ ] The mobile menu opens and closes.
- [ ] The gallery can be scrolled to the last photo.

---

## 18 / Privacy and responsibility

The site does not save form data. The text goes into a Telegram link, and the visitor decides whether to send it. Because it is part of a link, it can stay in browser history on that device.

Never commit passwords, API keys or access tokens. Everything in this repository and on the published site is public.

Do not present sample reviews, people or listings as real. Visitors make money decisions based on them.

---

## 19 / Publishing

### GitHub Pages

```text
   push to main
        |
        v
   GitHub Actions:  npm ci  >  npm run build  >  upload out/
        |
        v
   GitHub Pages
```

### First setup

1. Put the project files in the root of the repository.
2. Open **Settings**, then **Pages**.
3. Under **Source** choose **GitHub Actions**.
4. Open **Actions** and run **Deploy to GitHub Pages**.

After that every push to `main` publishes a new version. You do not need to write an `index.html`. The build creates it.

The workflow reads the repository folder name from GitHub and passes it to Next.js as the base path, so renaming the repository needs no code change. Update the live link in this README if you do.

---

## 20 / Troubleshooting

| Symptom | What to check |
|:--|:--|
| 404 on the site address | Pages source is set to GitHub Actions and the workflow finished |
| Workflow does not start | The branch is called `main` and `.github` was uploaded |
| `npm ci` fails | `package-lock.json` is committed and matches `package.json` |
| Photos missing | Path goes through `images.ts`, capital letters match |
| Fonts look plain | Files exist in `public/fonts` |
| Old version or old icon | Hard refresh with Ctrl+F5 |
| Telegram opens empty | Update the Telegram app and try again |

When a workflow fails, open it in **Actions** and read the first red step.

---

## 21 / Credits

### Base project

**YourHome**, a premium real estate website showcase. The original layout and animations belong to its author. Check the terms of that project before reusing the code.

### Adaptation

**vantachile**: branding, English version, dollar prices, Telegram request flow and GitHub Pages setup.

### Resources

- Clash Display and General Sans from Fontshare. License files are in `public/fonts/licenses`.
- Photos listed by the base project as free license placeholders. Verify them before commercial use.
- Next.js, React, TypeScript, Tailwind CSS, GSAP, Lenis, Three.js and React Three Fiber.

---

## 22 / Contact

<div align="center">

### Interested in the project?

Questions and requests go to Telegram.

<br />

[![Telegram](https://img.shields.io/badge/Telegram-@vantachile-0B1224?style=for-the-badge&logo=telegram&logoColor=2F8CFF)](https://t.me/vantachile)

[![GitHub](https://img.shields.io/badge/GitHub-@vantachile-0B1224?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vantachile)

<br />

<sub>vantachile / real estate showcase</sub>

</div>
