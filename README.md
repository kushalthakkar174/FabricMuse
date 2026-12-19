# FabricMuse

A fashion store front end where the clothes are the whole show: no models, no poses, just garments on colour.

Live: https://kushalthakkar174.github.io/FabricMuse/

![FabricMuse home page](./assets/responsive-img-ui/home-v2.webp)

## What it does

- Home page with a colour-changing hero, an outfit builder, a category index and a cloth guide
- Shop with category, size, colour, style and price filters, all kept in the URL
- Product pages with sizes, zoom and matching pieces
- Bag, search, account, demo orders and returns, saved in the browser
- Light and dark themes, phone to desktop, reduced-motion support

This is a demo: no payments, no emails and no server.

## Stack

HTML, Tailwind CSS and vanilla JavaScript. [Lenis](https://github.com/darkroomengineering/lenis) handles smooth scrolling.

## Run it

Open `index.html` in a browser. To change styles:

```bash
npm install
npm run dev     # rebuilds output.css while you edit
npm run build   # final minified output.css
```

## Where things are

| Path | What |
|---|---|
| `assets/data/products.js` | Every product: name, price, sizes, text and backdrop colour |
| `assets/js/layout.js` | Header, footer, menu, bag and search, shared by all pages |
| `assets/js/app.js` | Bag, search, theme, account and product cards |
| `assets/css/style.css` | Fonts, colours and custom components |
| `assets/brand/` | Logo, wordmark and favicon as SVG |
| `assets/products/` | Product photos, with credits in `CREDITS.md` |

## Author

Kushal Thakkar
