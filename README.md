# Vajirarama Library

A React and JavaScript frontend concept for a public library website. It includes Home, About, Catalogue, Book Details, Availability, Contact, and Opening Hours pages, plus a system architecture illustration.

The navigation, footer, and typography follow the visual direction of [vajiraramareact.vercel.app](https://vajiraramareact.vercel.app/), using Cormorant Garamond, Manrope, and Noto Sans Sinhala.

## Run locally

```bash
npm install
npm run dev
```

The catalogue and opening-hours details are illustrative sample content. Koha and the proposed Node.js/Express backend are not connected in this frontend-first version.

## Source structure

- `src/components/` — shared navigation, footer, book cards, and page sections
- `src/pages/` — route-level pages
- `src/data/` — sample catalogue content
- `src/styles.css` — shared theme and responsive styles

## Architecture

See [public/system-architecture.svg](./public/system-architecture.svg) for the frontend → backend → Koha architecture illustration.
