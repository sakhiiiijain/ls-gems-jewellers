# L.S Gems & Jewellers

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis and Lucide.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in out/
    npm start        # serve it locally

## Updating the site

| To change | Edit |
| --- | --- |
| Phone numbers, WhatsApp, address, hours, Instagram | `src/data/site.ts` |
| Pieces | `src/data/products.ts` (instructions at the top) and `public/images/pieces` |
| Collections and their cover pictures | `src/data/collections.ts` |
| Campaign photography | `public/images/editorial`: replace a file, keep its name |
| Trust statements and policies | `src/data/trust.ts`, `src/app/policies/page.tsx` |

`scripts/grade-photos.py` prepares new catalogue photographs (needs Pillow, numpy, scipy).

## Dark mode

The site opens in light. The sun/moon button in the header switches it, and the choice is remembered on that device. Both sets of colours are at the top of `src/app/globals.css`: change the "Roles" for light, and the `html[data-theme="dark"]` block for dark. In components use the role names (`bg-paper`, `text-ink`, `text-strong`, `text-accent`, `text-gild`) for anything that should follow the theme; `espresso`, `ivory` and `burgundy` stay fixed.

## To confirm with the business before launch

1. **Founding year.** The brief said 1962; the current website says 1986. The site uses 1986.
2. **Certified diamonds.** No piece in the current inventory contains diamonds, so the site makes no diamond claim.
3. **A photograph from another company.** The second picture of "The Maharani Ornate Melon-Cap & Emerald Cluster Kada Pair" was watermarked SAJ JEWELLERY. It has been left out; the main picture appears to come from the same photograph so the piece is hidden (`hidden: true` in `products.ts`) until it has a new one.
4. **Missing weights.** 16 pieces have no weight on the current website, so none is shown.
5. **Editorial photographs.** Everything in `public/images/editorial` is a Pexels stand-in, not LS jewellery. The footer says so. Replace with a real campaign when available.
6. **Policies.** Condensed from the current website's terms. Have the business approve the wording.
7. **Left out.** Star ratings, review counts and testimonials on the current website could not be verified.

## Notes

- The contact form writes a WhatsApp message to the retail desk; no server or database is involved.
- The Instagram gallery uses the house's own photographs. Live posts need Instagram API access.
- `src/components/clay/ClayRelief.tsx` is a small WebGL surface. It idles off screen, honours reduced motion, and falls back to plain plaster.
