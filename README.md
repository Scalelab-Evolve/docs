# RoboEvolve Docs

[RoboEvolve](https://scalelab-evolve.github.io/docs/en/docs/roboevolve/) · [RoboRSIBench](https://scalelab-evolve.github.io/docs/en/docs/roborsibench/)

[简体中文](docs/README_zh.md)

This Fumadocs site hosts the RoboRSIBench integration guide and the RoboEvolve simulation guide. Each project has its own sidebar. The site runs independently of the simulator and model services.

## Preview a production build

Use Node.js and npm. The local preview was verified on Node.js 26.13.1.

```bash
npm ci
npm run types:check
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Open [RoboRSIBench](http://localhost:3000/en/docs/roborsibench) or [RoboEvolve](http://localhost:3000/en/docs/roboevolve). The root opens the Chinese guide. Set `SITE_URL` before building to change the base URL for page metadata.

## Edit the guides

Stop the production preview before starting `npm run dev -- --hostname 127.0.0.1` in this checkout. Add matching MDX files under `content/docs/{zh,en}/<project>` and register the slug in both project `meta.json` files. Preserve matching slugs so readers can switch languages on the same page.

Use the `Diagram` component for Mermaid charts. The Next.js configuration copies the renderer from the installed dependency. After editing, rebuild and check the chart, search results and links in both languages.

## GitHub Pages

Pushing to `main` runs type checks, builds the static site and deploys it to GitHub Pages. Use `npm run build:pages` to generate the same `out/` locally. Mount that directory at `/docs/`. The site serves its own search index and diagram renderer.
