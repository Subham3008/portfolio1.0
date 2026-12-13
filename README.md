# Subham Samanta — Full-Stack Developer

Subham’s portfolio presents four software projects, a full-stack internship at Euphoria GenX, and an MCA from Techno India University. The React and TypeScript site adapts Harshit Raghuwanshi’s portfolio design and interactive experiments.

## Run locally

Use Node.js 22 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The default port is 3000. The following commands check TypeScript, build the production site, and serve the local build:

```sh
npm run lint
npm run build
npm run preview
```

The existing lint script runs `tsc --noEmit`. Vite writes the production files to `dist/`.

## Edit content

Edit [src/config/site.ts](src/config/site.ts) for identity, profile images, target roles, location, availability, biography, social links, skills, internship, education, projects and service settings.

| Change | Where to edit |
| --- | --- |
| Add a social link | Set the matching URL in `socials`. GitHub, LinkedIn, email, résumé, Twitter/X, Medium and Discord are supported. Empty entries stay hidden. |
| Update a project | Edit its story, features, stack, categories and links in `projects`. Set `featured` for the badge. Omit `year` or `links.source` until confirmed. |
| Add education | Append a degree, university, graduation year and CGPA to `education`. |
| Add writing, client work or contributions | Populate `writing`, `freelanceProjects` or `openSourceContributions`. The corresponding content appears automatically. The writing archive is available at `/writing`. |
| Update skills or interests | Edit the categories in `skills`. Learning topics, listening and hobbies live separately in `status`. |
| Set production metadata | Edit `seo`, set `url` to the final HTTPS origin, and optionally set `socialBannerImage` to a public asset path. Rebuild after changes. |

## Replace images

Overwrite these files using the exact filenames. No component changes are needed.

| Public file | Suggested crop |
| --- | --- |
| `public/profile.webp`, `public/profile2.webp` | Square portraits. The switch on the hero cycles between them. |
| `public/project-images/melodify.webp` | Landscape Melodify screenshot |
| `public/project-images/bidarena.webp` | Landscape BidArena screenshot |
| `public/project-images/inkwell.webp` | Landscape Inkwell screenshot |
| `public/project-images/skymart.webp` | Landscape SkyMart screenshot |

The supplied WebPs are typography placeholders. Keep important details toward the center for the 16:7 detail header. Profile and project views have fallbacks if an image fails to load. The SS favicon lives at `public/favicon.svg`.

## Services and interactions

- The GitHub calendar reads public daily activity for `github.username` from the configured contribution service. It shows loading, empty and unavailable states. The client requires no token. If you switch to authenticated GitHub data, keep the token in a server-side environment variable and return only the calendar data to the browser.
- The visitor counter is off while `visitorCounter.key` is empty. Configure an independent identifier and, if needed, a compatible endpoint supporting `hit/{key}` and `get/{key}`. The counter renders only while loading or when it has a real value.
- The contact form opens an addressed draft in the visitor’s email app. The visitor sends the message there. The contact page also supports copying the address.
- Vercel Analytics uses the deployment’s integration. Enable Web Analytics on your Vercel project, then set `analyticsEnabled` to `true` and rebuild. Local builds skip the deployment-only script by default. Fonts from Google Fonts and skill icons from Iconify also request external assets.
- The command palette opens with Ctrl/⌘ + K. Project cards open with the mouse or their title button. Escape closes project details.
- The football game, blueprint preloader, theme switch, pixel cursor, Framer Motion and Lenis scrolling use the template’s implementation. The original GSAP packages are installed. The typography experiment loads its sticker artwork on demand. Experiment routes include the memory box, vending machine, crowd, type motion and 404 playground.
- The memory board starts with neutral frames and silent audio slots. Select a frame or focus it and press Enter to display it. The music control attaches a local file for that session. Only add bundled photos and tracks for which reuse rights are verified.
- The Year Complete gallery entry opens the portfolio’s own GitHub activity. The footer draws local thumbprints. Optional independent destinations can be set under `experimentLinks`.

## Attribution and publication

The original portfolio template and inherited experiment implementations are credited to Harshit Raghuwanshi. The clone and upstream listing contain no repository-level license granting public redistribution. Obtain the author’s permission or an applicable license before publishing this adaptation. The Git remote can still point to the template author’s repository. [Original repository](https://github.com/harshit403-pixel/portfolio-new) · [GitHub licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)

The original README credits Daryl’s portfolio for the blueprint preloader inspiration, Lucide and Iconify for icons, and Lenis for smooth scrolling. Amiamie is by Mirat-Masson after Sora Sagano. Its upstream license accompanies the bundled fonts. Preserve the respective dependency and asset notices when distributing. [Preloader inspiration](https://www.imdaryl.com/) · [Lucide](https://lucide.dev/) · [Iconify](https://iconify.design/) · [Lenis](https://lenis.darkroom.engineering/) · [Amiamie license](public/fonts/amiamie/License.txt)

## Deploy on Vercel

After reuse permission and deployment approval are in place, import your own repository into your own Vercel project. Choose the Vite preset, repository root, `npm ci` install command, `npm run build` build command and `dist` output directory. The existing [vercel.json](vercel.json) handles direct visits to client routes. [Vercel’s Vite guide](https://vercel.com/docs/frameworks/frontend/vite)

With an empty `site.url`, builds omit domain-specific metadata and sitemap entries. Once the domain is assigned, set `url`, rebuild, and verify the generated sitemap, robots file and canonical links on the final domain.
