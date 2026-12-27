# Poeage Technology website

React 19 + Vite + Tailwind website with an Express API. Every page is built as static HTML, so search engines and AI tools can read it without running JavaScript.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev        # website with live reload, plus the API on port 3000
```

Vite prints the website address (5173, or the next free port).

```bash
npm run build      # builds client/dist
npm start          # serves the built website and the API on http://localhost:3000
npm test           # API tests, then checks on every built page (build first)
```

## Enquiries

Copy `.env.example` to `.env`. The form accepts an enquiry only when it reaches PostgreSQL or your inbox. With neither configured, visitors see an error with your phone and WhatsApp details, so no enquiry is lost silently.

```bash
npm run db:migrate   # creates the enquiries table; needs DATABASE_URL
```

## Where to change things

| To change | Edit |
|---|---|
| Address, phone, email, social links, statistics | `client/src/site.js` |
| Page titles, descriptions and main headings | `client/src/content/seo.js` |
| Add a product (page, directory entry and sitemap follow) | `client/src/content/products.json` |
| Add a customer case study (appears on the homepage too) | `client/src/content/case-studies.json`, entries with `title`, `industry`, `summary` |
| Robotics status labels | `client/src/content/robotics.js` |
| Articles | `client/src/content/articles.js` |
| Service page text | `robotics.js`, `software.js`, `digital.js`, `education.js` in `client/src/content` |
| Which 3D scene a page shows, the objects on its cards, image descriptions | `client/src/content/visuals.js` |
| Applications, technology, process and related product on service pages | `client/src/content/experience.js` |
| Old-address redirects and security headers | `vercel.json` (Express reads the same file) |

A new product or article needs no new route. A new service page needs an entry in `seo.js`, `visuals.js` and `experience.js`, a content object and a path in `client/src/routes.jsx`. A new product also needs an entry in `productVisuals` (in `visuals.js`) and a showcase of that name in `client/src/three/scenes/products.jsx`.

## 3D scenes

All 3D is built in code from simple shapes, so there are no model files to download. Objects are in `client/src/three/props.jsx` and the scenes that arrange them are in `client/src/three/scenes`.

Each scene also has a still image in `client/public/3d`. Every visitor sees the still first. On screens 768px and wider the live scene replaces it when it comes near the screen, and is removed again when it is far away. Phones, and visitors who ask for less motion or less data, keep the still.

After changing a scene or object, update its still images:

```bash
npm run render3d -w client                        # all of them, about a minute
npm run render3d -w client -- robotics icon/bell  # only ids starting with these words
```

The interfaces on the product devices are abstract drawings and are labelled as illustrations. Replace them with real screenshots when you have approved ones.

## Documents

- [Launch checklist](docs/launch-checklist.md)
- [Technical SEO audit of the old website](docs/seo-audit.md)
- [Local SEO and Google Business Profile plan](docs/local-seo-plan.md)
