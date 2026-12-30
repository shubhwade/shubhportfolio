# Shubh Wade · Portfolio

The source of my portfolio site: finance projects, internships, skills and credentials on a single page. It includes animated charts drawn in SVG, a mobile menu, and reduced-motion support for visitors who ask for it.

Built with React, TypeScript, Vite and Tailwind CSS v4, with shadcn-style components (Radix), Motion and Lenis.

## Quick start

You need [Node.js](https://nodejs.org) 22.22.2 or newer.

```bash
git clone https://github.com/shubhwade/shubhportfolio.git
cd shubhportfolio
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local dev server |
| `npm test` | Runs the test suite once |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Changing the content

Each section is one file in `src/components/sections/`, and its text sits in a list at the top. To add a project, add an entry to `PROJECTS` in `work.tsx`:

```tsx
{
  name: "My project", sector: "Fixed income",
  blurb: "What it does and who it is for.",
  metric: "3", metricLabel: "data sources", tags: ["Python"],
  links: [{ label: "Open app", href: "https://example.com", primary: true }],
  Viz: YieldCurve,
}
```

The email address, résumé path and profile links are in `src/lib/utils.ts`. The photo and résumé files are in `public/assets/`.

## Tests

The tests in `tests/` render the real sections with Vitest and Testing Library. They cover things like in-page links, the mobile menu, copying the email address, reduced motion, and whether every file the site refers to exists. GitHub Actions runs them, and the build, on every pull request and every push to `master`.

## Deploying

It deploys as a static site. On Vercel or Netlify, import the repository: the framework is detected as Vite, the build command is `npm run build` and the output folder is `dist`.

## License

The code is available under the [MIT License](LICENSE), so you are welcome to build your own site from it.

The license does **not** cover my personal content: the files in `public/assets/` (my photo, my résumé and company logos) and the text about me and my work in `src/` and `index.html`. Please replace these with your own.
