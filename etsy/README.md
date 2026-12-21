# VivariaByMadeleine Etsy drafts

Edit [prices.yaml](prices.yaml) in the shop currency. Use a decimal point. Fill every option for a product or leave it blank to skip. Equal prices across options are fine. Each storefront card is one proposed listing. Review design choices and stock, especially for individual sweaters.

[The catalogue](catalog.json) captures the 18 coming-soon cards from vivaria-art.com on 19 December 2026. Edit descriptions, titles, photo order and alt text here independently of the website. Paths start at the repository root. The first photo is the cover. Sold images were excluded. Categories and shipping hints are storefront labels and require confirmation in Etsy.

From the project root run `ruby etsy/prepare.rb` or ask Codex to prepare the drafts. The command checks local files and prints a review queue. It never contacts Etsy.

## Browser workflow for Codex

1. Run the check and use only queued items. Confirm the signed-in shop is VivariaByMadeleine and verify its currency. Search active, inactive and draft listings for duplicates, including similar titles and matching photos. Resolve uncertain matches before creating anything.
2. In Shop Manager create a physical listing. Use the catalogue copy, upload photos in order and verify the cover. Map named prices to variations. Review category, available designs, quantities, processing, shipping, returns and maker details with the owner wherever unclear. Never guess required facts or substitute a placeholder price.
3. Save as draft only. Never publish or activate. Verify the saved draft in Shop Manager and immediately record its edit URL in listings.json keyed by product ID. Any recorded key is skipped on future runs. If saving is uncertain, check Drafts before retrying.
4. Report draft links and any blocked products. Keep credentials and session cookies out of the repository.
