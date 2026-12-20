# UK Pro Digital site sweep — 20 December 2026

Checked in the order asked: A website, B buy paths, C MailerLite, D Gumroad.
Phone viewport: 390 × 844. No prices or licence terms were changed. No email was sent and nothing was posted to social media.

## Summary

| Area | Result |
|---|---|
| A. Website (18 pages) | All pages load on a 390 × 844 phone with no console errors, no 404s and no sideways scroll. All internal links work. No stale AISolve, payhip.com/AISOLVE or surge.sh links. Prices and one-off licence wording match Payhip. Two wrong product names in blog posts fixed and retested. No Google Analytics tag (open). |
| B. Buy paths | All free-sample links and guide links work. Payhip walkthrough: When Someone Dies Family Pack is £19, description matches, Add to Cart → Checkout shows £19.00. Three paid Payhip listings are missing the refund and Terms of Sale wording; one also lacks the licence scope (open — needs a Payhip edit). |
| C. MailerLite | Signup works end to end, including the unticked-consent error. Test subscriber deleted; only Jamie's existing subscriber remains. Welcome email and free-sample link work. One automation email has clearly wrong discount copy (open — needs a MailerLite edit). |
| D. Gumroad | 12 live listings. All paid Gumroad listings are at the full Payhip price, not 5/6 of it (open — no price changes made). No stale links or stale wording found. |
| Coupons | FIRSTLOOK30 (30%, after 3 January 2027) and NEWYEAR10 (10%, after 18 January 2027) both work in a real checkout. NEWYEAR10 shows a blank end date in the Payhip detail API (open — check in Payhip dashboard). |
| Google Analytics | No tag in the site. Tracking ID needed from Jamie. |

---

## A. Website

Pages checked: `index.html`, `blog.html`, 8 posts in `/blog/`, `guides.html`, 5 pages in `/guides/`, `videos.html`, `privacy.html`.

All 18 pages returned HTTP 200, loaded with no console errors, no failed requests and no horizontal overflow at 390 × 844. Titles are correct. Spelling and layout were checked on phone screenshots of the home page, signup form, a blog post, a guide, the guides index and videos.

### Findings

| # | Finding | Status |
|---|---|---|
| A1 | `blog/what-an-executor-does.html` called the paid pack "The Executor Tasks in Order pack". That is the free guide name. The paid pack is "Pension & Inheritance Tax: Executor Pack 2027". Text changed to the correct pack name. | **Fixed and retested** |
| A2 | `blog/the-conversation-you-keep-putting-off-at-work.html` called the pack "The First Conversation at Work pack". The pack name is "The First Conversation: Difficult Talks at Work". Text changed to the correct pack name. Link label changed to "The First Conversation". | **Fixed and retested** |
| A3 | No Google Analytics tag (`gtag`, `googletagmanager`) in the repo. No ID invented. | **Open** — Jamie to supply the tracking ID. |
| A4 | All five `?sample=` links (`death`, `pension`, `talk`, `ai`, `shift`) set the right select value and hidden fields. All five sample buttons work. | OK |
| A5 | All internal links resolve. Outbound links return 200, including Payhip in a browser. ICO blocks scripted checks, but the link is present on the privacy page. | OK |
| A6 | No "AISolve", "AISOLVE", "payhip.com/AISOLVE" or "surge.sh" anywhere in the site, live Payhip pages or Gumroad text. | OK |
| A7 | Prices on the site match Payhip. No annual, renewal, subscription or "updates included" wording on packs. Licence wording is one-off throughout. | OK |
| A8 | No discount code or end-date wording on any website page. Nothing to correct there. | OK |
| A9 | Videos page: 7 packs switch correctly, vertical/square switch works, download links and CTAs are correct, no console errors or failed media. | OK |
| A10 | Contact email (`mailto:UKProdigital@gmail.com`) and privacy page load and are linked. | OK |

---

## B. Buy paths

### Signup and welcome (re-test)

- Unticked consent: form showed "Please tick the consent box so we can email your sample." No request went to MailerLite and no subscriber was created.
- Real signup with test address `ukprodigital+swtest20261220@gmail.com`: success message shown, form hidden. Unconfirmed subscriber created with the right sample fields.
- Confirmation email arrived and the confirmation button made the subscriber active.
- Welcome email arrived with subject "Your free UK Pro Digital sample". The "Open your free sample" link resolves to `https://payhip.com/b/SfZFr` (Shift Handover Log free sample).
- Test subscriber deleted. Active subscribers are back to only `jamie.fitton16@gmail.com`.

### Free samples, free guides and contact

- All six free Payhip listings return HTTP 200 at £0.00: `QBGsi`, `sX13L`, `QMZW1`, `DFEbB`, `SfZFr`, `uz6mU`.
- Every free-sample button on the home page, video cards and guide/blog pages points to the correct free listing.
- All five guide pages load and link to the correct free sample and paid pack.

### Payhip product walkthrough (no payment made)

Walked through **When Someone Dies: Family Pack, England and Wales** (`nvFhc`) as a buyer on a phone:

- Payhip page price: £19.00. Homepage and guide price: £19. Matches.
- Description matches the pack: 92 pages, 18 short documents, 14 letters, 10 phone scripts, Family Folder, England and Wales.
- Add to Cart worked. Proceed to Checkout showed the item at £19.00 with no payment details entered.
- Payhip footer carries the privacy notice link and email address.

**Fault found:** the Payhip page does not state the licence scope or the 14-day refund/Terms of Sale position. All other paid Payhip pages carry this wording, and the website promises that each pack page states the licence and refund position.

Checked all 15 paid Payhip listings. Three have no refund/Terms of Sale wording:

| Listing | Missing on Payhip page | Status |
|---|---|---|
| When Someone Dies: Family Pack (`nvFhc`, £19) | Licence scope ("Family licence: one household") and refund/Terms of Sale wording | **Open** — no Payhip product-edit tool; edit in Payhip dashboard. |
| The First Conversation — Single-Site Licence (`50kia`, £29) | Refund/Terms of Sale wording (licence is stated) | **Open** — edit in Payhip dashboard. |
| The First Conversation — Firm Licence (`ZLKkv`, £129) | Refund/Terms of Sale wording (licence is stated) | **Open** — edit in Payhip dashboard. |

Suggested wording to add (same as the other packs):

> **Licence:** Family licence: one household. (For the two First Conversation listings, keep the licence line already shown.)
> **Refunds and cancellation:** You have 14 days to cancel and get a full refund as long as you have not started the download. The right to cancel ends when you start the download. If something is wrong, or you bought the wrong pack, email UKProdigital@gmail.com within 30 days and we will put it right or refund you. Full details are in our Terms of Sale: https://payhip.com/UKProdigital/blog/news/terms-of-sale

All other 12 paid listings show the licence, refund and Terms of Sale wording. No AISolve, surge.sh or annual/renewal wording found on any Payhip page.

### Coupons tested in a real Payhip checkout

Used the £19 When Someone Dies Family Pack in the checkout. Did not pay.

| Code | Discount | End date shown in Payhip | Checkout result | Status |
|---|---|---|---|---|
| FIRSTLOOK30 | 30% off all products | `2027-01-03T23:59:00+00:00`; verify expiry 4 Jan 2027 00:00 UTC (stops after 3 Jan) | £19.00 → £13.30 (discount £5.70) | OK |
| NEWYEAR10 | 10% off all products | Verify expiry 19 Jan 2027 00:00 UTC (stops after 18 Jan). Admin detail shows `end_date: null`. | £19.00 → £17.10 (discount £1.90) | **Open** — code and expiry work, but confirm the end date displays in the Payhip dashboard. An API update attempt returned "Failed to update coupon". |

Also verified the five sample codes (`SAMPLE15DEATH`, `SAMPLE15PENSION`, `SAMPLE15TALK`, `SAMPLE15AI`, `SAMPLE15SHIFT`): all valid, **10%** off all products, expiry 19 Jan 2027 00:00 UTC (after 18 Jan 2027).

Where the codes are advertised: no mention of FIRSTLOOK30 or NEWYEAR10 on the website, Payhip storefront/product text, Gumroad listings, MailerLite active emails or MailerLite drafts. No public advert found by web search. The only discount code copy found in MailerLite is in automation email 01-3 and it is wrong (see C).

---

## C. MailerLite

- Active subscribers before test: 1 (`jamie.fitton16@gmail.com`). Test subscriber created, confirmed, then deleted. Active subscribers after test: 1.
- 3 active automations, 9 emails checked via preview:
  - `01 Sample delivery and welcome` — 3 emails
  - `02 Post-purchase` — 3 emails
  - `03 Licence upgrade` — 3 emails
- Links in the emails: website links use `https://ukprodigital.github.io/` (`privacy.html`, `videos.html`, `?sample=...#signup`). Product links go to Payhip product pages and the Payhip store, as intended. No AISolve, surge.sh or old domain links.
- 4 draft campaigns exist (B1–B4, not sent). Checked their content: no discount codes; prices are described as one-off; links are correct.

### Finding C1 — wrong discount copy in welcome series (Open)

Email: **"Your 15% code and the full range"** (automation 01, third email, id `207081857274087269`).

Current copy says:

- Subject: "Your 15% code, and the full range"
- "Use code {{merge}} for 15% off that pack. The code is limited to that pack and has no expiry. There is no countdown."
- "The code has no expiry."

That is wrong on three counts:

1. The SAMPLE15 codes are **10%**, not 15%.
2. They work on **all packs**, not only one pack.
3. They **end after 18 January 2027**, they do not run forever.

**Status: Open.** There is no MailerLite tool or API access here to edit automation email content, and the MailerLite dashboard redirects to a login page.

Suggested replacement copy:

- Subject: **Your 10% code, and the full range**
- Body: **Use code {{merge}} for 10% off any pack. It works on all packs and ends after 18 January 2027.**
- Closing line: **The code ends after 18 January 2027.**

The other active emails did not contain discount code copy. No other MailerLite copy faults found.

---

## D. Gumroad

All 12 live Gumroad listings were checked against Payhip and against the 5/6 price rule. Gumroad target = Payhip price × 5/6 (rounded to the nearest penny).

| Gumroad listing slug | Gumroad price | Payhip price | Expected 5/6 price | Status |
|---|---|---|---|---|
| `consumer-subscription-rules-pack-firm` | £149 | £149 | £124.17 | **Open** — full price, not 5/6 |
| `consumer-subscription-rules-pack` | £49 | £49 | £40.83 | **Open** — full price, not 5/6 |
| `free-subscription-rules-checklist` | £0 | £0 | £0 | OK |
| `accountancy-aml-pack-firm` | £399 | £399 | £332.50 | **Open** — full price, not 5/6 |
| `accountancy-aml-pack` | £149 | £149 | £124.17 | **Open** — full price, not 5/6 |
| `letting-agency-pack-ten-branches` | £399 | £399 | £332.50 | **Open** — full price, not 5/6 |
| `letting-agency-pack` | £149 | £149 | £124.17 | **Open** — full price, not 5/6 |
| `shift-manager-starter-kit` | £49 | £49 | £40.83 | **Open** — full price, not 5/6 |
| `ai-governance-consultant-licence` | £399 | £399 | £332.50 | **Open** — full price, not 5/6 |
| `ai-governance-pack` (live, not on storefront) | £149 | £149 | £124.17 | **Open** — full price, not 5/6 |
| `when-someone-dies-family-pack` (live, not on storefront) | £19 | £19 | £15.83 | **Open** — full price, not 5/6 |
| `executor-pack-family` (live, not on storefront) | £19 | £19 | £15.83 | **Open** — full price, not 5/6 |

No prices were changed, per the rule. Jamie needs to decide whether to drop Gumroad paid listings to 5/6 or change the rule.

Links and wording: Gumroad descriptions link only to the Payhip Terms of Sale and `mailto:UKProdigital@gmail.com`. No stale links, no AISolve, no surge.sh, no wrong discount wording. One-off licence wording matches Payhip.

Gumroad range note (not a fault, for information): Gumroad has no listing for The First Conversation (single £29 or firm £129), the When Someone Dies Branch Licence (£99), the Executor Firm Licence (£149), or the other free samples.

---

## What is needed from Jamie

1. **Google Analytics tracking ID** — so the tag can be added. No ID has been invented.
2. **MailerLite** — fix the third email in automation 01 ("Your 15% code...") using the suggested copy above, or give edit access and it can be done here. Until then, new subscribers receive the wrong discount promise.
3. **Payhip** — add the licence/refund/Terms wording to the three listings above (`nvFhc`, `50kia`, `ZLKkv`), and check that NEWYEAR10 shows its end date in the Payhip coupon dashboard.
4. **Gumroad prices** — say whether paid Gumroad listings should be 5/6 of Payhip or stay at full price. Prices were left unchanged.

## Publishing fix

The first push (commit `3e5da0b`) failed the GitHub Pages Jekyll build. The site is plain HTML, CSS and JS, so `.nojekyll` was added (commit `efcbbbc`) to skip Jekyll and publish the files as they are. The Pages build then succeeded and the two live blog pages were retested at 390 × 844: HTTP 200, new pack names present, no console errors, no failed requests, no sideways scroll.

## Files changed and pushed to `main`

- `blog/what-an-executor-does.html` — correct paid pack name (A1).
- `blog/the-conversation-you-keep-putting-off-at-work.html` — correct pack name (A2).
- `bot-team/site-sweep-2026-12-20.md` — this record.
- `.nojekyll` — lets GitHub Pages publish the static site without Jekyll.
