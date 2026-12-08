# Switching card photos to real Amazon product images

Status (Dec 7, 2026): every product card shows a licensed **illustrative stock scene photo** from
Unsplash (self-hosted WebP in `img/scenes/`), with a small "Illustrative photo" caption.
The `amazon_image_url` column in `research/products.csv` is empty for all rows.

## Why we can't use Amazon product images yet

- SiteStripe (the Associates toolbar) now offers only text links, so it gives us no image links.
- Amazon's product-data feed for Associates is the **Creators API** (it replaced the old PA-API).
  Access requires:
  1. a **fully approved** Amazon Associates account, and
  2. **10 qualifying sales in the past 30 days**.
  We don't meet the sales requirement yet (about 2 clicks and $0 in commissions so far).
- We must not scrape, download or hotlink Amazon product images from product pages.
  Amazon product images may only be used when Amazon supplies them through its API, and only as
  Amazon's terms allow.

## Amazon image rules to follow once the API opens

- Take image URLs **only from the Creators API** response (for example the primary image, medium or
  large size). Never copy them from a product page.
- **Refresh the images as Amazon's terms require.** API content, including images, may not be cached
  longer than Amazon allows (the Associates/Creators terms have set a 24-hour limit on cached
  content in the past). Check the current terms before launch. Re-pull the URLs on a schedule, or
  show the scene photo if an image is stale.
- Keep each image linked to the product's affiliate URL
  (`https://www.amazon.com/dp/<ASIN>?tag=natereynolds-20`, `rel="sponsored nofollow noopener"`,
  `target="_blank"`). The build already does this.
- Keep the "We last checked these ideas on Amazon on December 7, 2026" banner and the
  no-live-prices wording as they are.

## How the build decides which image a card shows

`tools/build_site.py` reads `research/products.csv` (live rows only, meaning rows with a tier):

| `amazon_image_url` | Card shows | "Illustrative photo" caption |
|---|---|---|
| filled | the Amazon image at that URL | no |
| empty | `img/scenes/<scene_image>.webp` | yes |

## Steps to switch (when Creators API access is granted)

1. Get Creators API credentials from Associates Central. Store them outside the repo and never in
   chat. Spending or sign-ups need Nate's yes.
2. For each live ASIN, call the API's get-items request and copy the image URL it returns into
   `amazon_image_url` for that row in `research/products.csv`. Leave `scene_image` as it is, so the
   scene stays available as a fallback.
3. Rebuild the preview: `python3 tools/build_site.py` (preview is the default and keeps noindex).
   Use `PREVIEW=0` only for the launch build after Nate's yes.
4. Check the result:
   - `python3 /workspace/tgu-audit/photos-1207/qa_cards.py` (cards with images, captions, links)
   - `python3 tools/qa_links_all.py http://localhost:8765/` (affiliate link count and problems)
   - Look at the cards on a phone-width screen (390px).
5. Update the "Photo credits" section on How we pick and the photo line on Affiliate disclosure if
   some or all cards now show Amazon images.
6. Send it to Counsel for review before any public launch.
