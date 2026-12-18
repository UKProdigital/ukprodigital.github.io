# Listing tightening — 18 December 2026

## What changed

- **GitHub Pages (`ukprodigital.github.io`)**: `index.html`, `guides.html` and all five guide pages.
  - Added one-off price wording: no subscription, no account and no recurring charge.
  - Added a short "What's included" line beside each pack price, with exact counts in the pack text.
  - Added download details: link arrives as soon as payment clears; each file can be downloaded up to three times; fresh link free from `UKProdigital@gmail.com` if it expires or stops working.
  - Added audience and UK nation details. Letting is England only. When Someone Dies and Pension are England and Wales, with a document on Scotland and Northern Ireland.
  - Added licence and refund/cancellation summaries from the Terms of Sale, with links to the full terms.
  - Added Terms of sale links in the footers and expanded the "What these packs are — and are not" section.

- **Gumroad (10 live listings)**: updated the summary line and description on every live product.
  - Kept all prices unchanged. All 10 match Payhip divided by 1.2: three at £332.50 vs £399, four at £124.17 vs £149, one at £40.83 vs £49 and two at £15.83 vs £19.
  - Added one-off/no subscription/no account/no recurring wording, exact contents, audience and nation, licence scope, download and fresh-link details, refund/cancellation position, and "not legal, tax or financial advice".
  - Renamed the two stale Executor Pack listings to "Pension & Inheritance Tax: Executor Pack 2027 — Family Edition" and "... — Firm Licence" to match the live Payhip pack.

- **Campaign copy**: `campaign/x-posts.md`, `campaign/outreach.md`, `campaign/30-day-plan.md`, `campaign/seo-content-plan.md`, `campaign/paid-ads-plan.md`.
  - Updated First Conversation facts to 105 pages, 14 scripts, 12 printable forms and 7 letters.
  - Added one-off/no subscription/no account facts, download/fresh-link wording, and licence/refund reminders.
  - Fixed the outreach claim that an Accountancy AML free sample exists (there is none).
  - Changed campaign links from the older Surge address to `https://ukprodigital.github.io`.
  - All 44 X posts remain 280 characters or fewer.

## Issues found and reported, not changed

- Payhip Branch Licence (`oD8Fy`) and Pension Firm Licence (`ljqPO`) say "£99 a year" / "£149 a year", cover 12 months and say updates are included. The Terms of Sale say a licence is bought once, there is nothing to renew and no further payment, and updates after purchase are not included. The free sample page (`QBGsi`) repeats "£99 for 12 months". Prices were not changed; this needs a decision.
- Payhip First Conversation single listing meta says 86 pages and 6 forms; its page says 105 pages, 14 scripts, 12 forms and 7 letters. Firm Licence meta says 87 pages; its page says 106 pages.
- Payhip AI free preview meta says 18 documents and 4 workbooks; the pack page says 20 Word documents, 4 workbooks and a 73-page PDF.
- Payhip Pension free sample says the full pack is 29 pages; the pack page says 39 pages across 12 documents and 5 letters.
- Gumroad has no listings for The First Conversation (single or Firm Licence) or the When Someone Dies Branch Licence, and no free samples. All live Gumroad listings were updated.

## Could not edit live — need sign-in or a tool

- **Payhip**: no product-edit tool is available, and the browser shows the Payhip login page. None of the 13 paid or 5 free Payhip listings were edited. Most paid listings already have one-off/no account, licence, not-advice and 14-day cancellation copy. They still need the download/fresh-link wording and the corrections above.
- **MailerLite**: the automations are enabled, but no tool is available to edit automation email content and the browser shows the MailerLite sign-in page. The nine emails still need:
  - 01-1: add "Free sample: no card, no account and no subscription" and direct download wording.
  - 01-2: add one-off/no subscription/no account/no recurring wording and the three-download/fresh-link line.
  - 01-3: add short "what's included" lines beside each pack and a Terms/refund link.
  - 02-1: change the "Payhip account library" wording so it does not imply a UK Pro Digital account is needed; add three downloads, fresh-link and files-to-keep wording.
  - 02-2 and 02-3: add the one-off/no account line and a fresh-link reminder.
  - 03-1, 03-2 and 03-3: add "each licence is one-off, no subscription, account or recurring charge" and a Terms of sale link.
- The older `site/` Surge copy is still live and was not updated. Campaign links now point to `ukprodigital.github.io`. Decide whether to update or retire the Surge copy.

## Checked

- Read the live Payhip Terms of Sale and all 18 listing pages in the browser.
- Read the live Gumroad storefront and a product page after the update; the new summary and description display. API updates succeeded for all 10 products and prices were unchanged.
- Parsed the edited HTML; no unclosed tags. Checked all X post lengths; none over 280 characters.
