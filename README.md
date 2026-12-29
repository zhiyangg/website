# My Personal Portfolio

Live at [zhiyangchen.dev](https://zhiyangchen.dev)

## What's here

- My work experience timeline
- A map of the actual offices I've worked out of in the GTA
- Light/dark mode

## Stack

- [Astro](https://astro.build) for the site itself
- [Tailwind CSS v4](https://tailwindcss.com) for styling
- [Leaflet](https://leafletjs.com) for the map

## Running it locally

```sh
npm install
cp .env.example .env   # then set PUBLIC_CARTO_API_KEY (used for the map tiles)
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Pushes to `main` build and deploy automatically via GitHub Actions.