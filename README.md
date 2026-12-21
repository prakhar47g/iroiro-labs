# IRO IRO Labs

Independent React, TypeScript and Vite site. Run `npm ci` and `npm run dev` in this directory. `npm run build` checks types and produces static files in `dist/`. Use `npm run preview` to inspect the build.

The homepage links to the Textile Library and Collaborations. Fabric previews open in dialogs. The project form prepares a draft in the visitor’s email application, addressed to studio@iroiro.in. The site stores no submissions and has no checkout or Shopify API dependency.

## Collaborations

The project list in `src/projects.ts` drives the homepage selection (first three entries), the filterable archive at `/collaborations/` and individual pages at `/collaborations/<slug>/`. Vite generates a static entry point per project at build time.

To add a project, use a unique slug and add photos to `public/images/collaborations/` named `<slug>-1.webp`, `<slug>-2.webp` and so on. List their alt text in the same order. The first image is also the card cover. Use the optional `focus` field to adjust the cover crop.

## Content to review before publishing

- The textile cards use studio-supplied photos. The prices and weights in `src/content.ts` are sample values.
- Review the project summaries before publishing. Some workbook entries only include photographs and a partner name, so their descriptions are based on the visible work.
- The three local Forma DJR files come from the shop’s font references in `snippets/fonts.liquid`. Their original filenames include “Testing”. Confirm web licensing for the new domain and replace them with production files as needed.

## Studio sources

- The IRO IRO Collaborations Workbook (February 2025) supplied the project photography and descriptions. Pages 6–16 cover apparel and accessories, 18–22 cover interiors and 25–29 cover consultancy. The process photographs come from pages 17 and 24. Takhat uses the studio’s existing counter stool photograph.
- [About](https://iroiro.in/pages/about), [Sustainability](https://iroiro.in/pages/sustainability), and [Contact](https://iroiro.in/pages/contact) inform the studio copy and contact details.
- Campaign photography comes from [Men Written by Women](https://iroiro.in/collections/mwbw), [Slant](https://iroiro.in/collections/slant), and [Sky](https://iroiro.in/collections/sky).
- Partner logos are sourced from the brands’ storefronts. [SUI](https://www.wearesui.com/), [The Summer House](https://thesummerhouse.in/), [Rias Jaipur](https://riasjaipur.com/), [Matter Prints](https://www.matterprints.com/), [Cotton Rack](https://cottonrack.com/) and [Doodlage](https://doodlage.in/).
