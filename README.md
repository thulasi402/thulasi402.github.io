# thulasireddy.com

Portfolio site of Thulasi Reddy, DevOps Lead and cloud infrastructure engineer.

Live site: <https://thulasireddy.com>

The site is a static export: every page is plain HTML, CSS, and JavaScript, built by Next.js and
served by GitHub Pages. There is no server-side code.

## Stack

| Part       | Choice                                                    |
| ---------- | --------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, `output: "export"`)               |
| Language   | TypeScript, React 19                                      |
| Styling    | Tailwind CSS 4                                            |
| Icons      | Lucide                                                    |
| Diagrams   | Mermaid, loaded in the browser only when a diagram is near |
| Hosting    | GitHub Pages, deployed by GitHub Actions                  |

## Working on it

Node.js 22.12 or newer is required (Mermaid needs it).

```bash
npm ci            # install exactly what package-lock.json pins
npm run dev       # http://localhost:3000
npm run lint      # ESLint
npx tsc --noEmit  # type check (run `npx next typegen` first after adding a route)
npm run build     # production build; the static site is written to out/
```

This project uses a newer Next.js than most examples online describe. Before changing framework
code, read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Where things live

```
src/
  app/                  One folder per page. page.tsx is the page, layout.tsx the shared shell.
    projects/[slug]/    Case study pages, one per entry in src/data/projects.ts
    products/[slug]/    Product pages, one per entry in src/data/products.ts
    globals.css         Design tokens (colours, fonts) and the few hand-written styles
    icon.svg, favicon.ico, apple-icon.png, sitemap.ts
  components/           Page sections and cards
    ui/                 Small building blocks: Button, Tag, Icon, Container, SectionHeading
  data/                 All site content (see the next section)
  lib/                  Helpers: page metadata, Mermaid theme, resume lookup, shared styles
public/
  CNAME                 Custom domain for GitHub Pages
  robots.txt, og-image.png, .nojekyll
.github/workflows/deploy.yml   Build and deploy on every push to main
```

## Editing content

Content is data, not markup. Change the file, and every page that shows it updates.

| To change                                   | Edit                         |
| ------------------------------------------- | ---------------------------- |
| Name, titles, intro, email, LinkedIn, GitHub | `src/data/profile.ts`        |
| Role, company, period, responsibilities     | `src/data/experience.ts`     |
| Skill categories                            | `src/data/skills.ts`         |
| Case studies                                | `src/data/projects.ts`       |
| Products, feature status, screenshots       | `src/data/products.ts`       |
| Architecture diagrams and their write-ups   | `src/data/architecture.ts`   |
| Certifications                              | `src/data/certifications.ts` |
| Featured GitHub repositories                | `src/data/repositories.ts`   |
| Site title, description, navigation         | `src/data/site.ts`           |

### Details still to fill in

Nothing on the site is invented to cover a gap. Where a detail is missing, the page shows a clear
placeholder until you supply it.

| Detail                 | How to add it                                                                   | Until then                              |
| ---------------------- | ------------------------------------------------------------------------------- | --------------------------------------- |
| Email address          | `email` in `src/data/profile.ts`                                                | "Coming soon" on the contact page       |
| LinkedIn profile       | `linkedIn` in `src/data/profile.ts`                                             | "Coming soon" on the contact page       |
| Resume                 | Save the PDF as `public/resume.pdf`                                             | Download buttons are disabled           |
| AZ-104 credential link | `credentialUrl` in `src/data/certifications.ts`                                 | No verification link shown              |
| AZ-400                 | Set `visible: true` in `src/data/certifications.ts`, only if it is under way    | Not shown                               |
| Featured repositories  | Add entries to `repositories` in `src/data/repositories.ts`                     | An empty state linking to GitHub        |
| Product stacks         | `stack` for each product in `src/data/products.ts`                              | "To be published" note                  |
| Product screenshots    | Images under `public/products/<slug>/`, listed in `screenshots`                 | Placeholder frames                      |
| Product demo and source | `demoUrl` and `repoUrl` in `src/data/products.ts`                              | "Not public yet" notes                  |
| Earlier roles          | `previousRoles` in `src/data/experience.ts`                                     | A one-line "earlier career" entry       |

### Product feature status

Every feature in `src/data/products.ts` has a status: `implemented`, `in-development`, or
`planned`. They all start as `in-development`. Mark a feature `implemented` only once it works, so
the product pages always say truthfully what exists.

### Diagrams

Each diagram in `src/data/architecture.ts` is a Mermaid flowchart with a write-up (components, data
flow, relationships).

- `definition` is the flowchart body without the `flowchart LR` header. The site adds the header so
  it can lay the same diagram out two ways: in its own `direction` when the frame is at least 960px
  wide, and top to bottom when it is narrower (phones, tablets).
- `narrow` holds extra lines used only in the top-to-bottom layout, usually invisible links
  (`a ~~~ b`) that stack nodes so the diagram fits a phone without sideways scrolling.
- `size` is the measured width and height of each layout. The page uses it to reserve space before
  the diagram renders. It is optional; a missing or stale value only causes a small layout shift.
- Node styles: add `:::accent`, `:::data`, or `:::actor` to a node. The theme is in
  `src/lib/mermaid-config.ts`.

## Deployment

Pushing to `main` builds the site and publishes it to GitHub Pages. See [DEPLOYMENT.md](DEPLOYMENT.md)
for the one-time GitHub and DNS setup and a launch checklist.

## A note for Windows

`npm run build` on Windows writes some internal prefetch files under the wrong names (a path
separator issue in the Next.js exporter). The site still works, but link prefetching returns 404s
if you serve a Windows-built `out/` folder. The deployed site is not affected, because GitHub
Actions builds it on Linux. Do not upload a locally built `out/` folder by hand.
