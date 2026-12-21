# Vivaria Art & Designs

React, TypeScript and Vite storefront for Madeleine Barois. Use `npm run dev` locally and `npm run build` to generate the deployable `dist` folder.

## Updating the shop

- Edit the ordered products in `src/data/links.ts`. The first three entries form the featured row. Filters come from the category names.
- Leave out `url` for unlisted products. Adding a direct Etsy listing URL replaces the coming-soon badge with a link. Use `otherListings` for grouped designs.
- Assign each subject separately, e.g. `themes: ["Animal", "Aquatic"]`. Only predefined themes used by a product appear in the menu. Add new theme icons in `src/components/FilterMenu.tsx`.
- Put web-sized photos in `storefront/products/`. Each product’s `images` list contains one or more entries like `{ src: "/products/tote-front.jpg", alt: "Front of the tote" }`. Photos fill a square frame with a centred crop. Add `cutout: true` only for isolated artwork or white-background mockups that need padding and background blending. The first image is the cover. Additional images enable swiping, arrows and a photo counter. The initial names, categories and shop destinations are placeholders. Check each against the actual listing before launch.
- Add `sold: true` to each photo of a sold item, including close-ups. Omit it for available items. This badge only affects that photo and leaves the product link active.
- The dev and build commands automatically generate responsive WebP files in `storefront/optimized/`. After adding or replacing photos while the dev server is running, run `npm run images`. Product originals stay out of the production build. Deploy only the production `dist` directory. Vite uses `storefront/` as its public directory. The old `public/` assets are archived in `unused/public/`. The `unused/` folder mirrors previous paths and is excluded from builds. Restore a file to its active folder before linking it. Keep private masters outside any public repository.
- Update the studio feature and selected works in `src/components/Portfolio.tsx`.
- Set VITE_FORMSPREE_ID in the deployment environment to enable the form. Otherwise visitors can reach Madeleine on Instagram.

## Protected images

Use Node 22.18+ and run `npm run protect` after adding photos. This also runs before dev and build. Keep the dev server local. Deploy only `dist`. Commit the generated `storefront/protected` web copies so builds without private originals can reuse them.

For Field Notes, put the original, e.g. `leaf.jpg`, in `storefront/photography/`. Add an observation in `src/data/fieldNotes.ts` with `src: "/protected/field-notes/leaf.webp"`, a unique number, thumbnail dimensions, title, alt text and themes. Optional fields include location, year, note and featured. Add species to `src/data/species.ts` once, e.g. `"Pinus resinosa": ["red pine"],`. Each matching phrase in a title gets its own tooltip. Matching ignores case and favours longer phrases when names overlap. The enlarged caption and alt text list each scientific name once in title order. Choose three featured entries. Older local 1600px `*-large.webp` copies in `storefront/field-notes/` are fallback inputs only.

For artwork, put local source files in `storefront/portfolio/` and list the filename in `src/components/Portfolio.tsx`. Source directories and the unmarked luna image are excluded from production. The script generates 720px thumbnails and up to 1200px lightbox and artwork files with the Vivaria wordmark and copyright metadata. The watermark discourages reuse but cannot prevent screenshots. Product photos do not go through this process.

After publishing, check /robots.txt and purge any previously cached originals from your host if necessary.
