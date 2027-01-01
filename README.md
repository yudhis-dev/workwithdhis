# workwithdhis

A static portfolio landing page built with Bun, React, and Tailwind CSS. The interface uses a glassmorphic layout with light, dark, and system themes.

## Run

```bash
bun install
bun run dev
```

## Theme

The site follows the system appearance by default. Use the theme control in the navigation to choose Light, Dark, or System. The choice is stored in the browser.

## Edit content

All copy, project links, and social URLs live in [`src/data/site.ts`](src/data/site.ts).

- Update `site` for name, role, headline, about text, and email.
- Add or edit items in `projects`. Each project needs a `title`, `summary`, `image`, and `href`. The work section reads this array, so a fifth project appears automatically.
- Update `socials` with your real profile URLs.

Placeholder project links currently point at `example.com`. Replace each `href` with the live project URL.

## Build

```bash
bun run build
bun run preview
```
