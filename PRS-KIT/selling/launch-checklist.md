# Launch checklist: The PRS Database Landlord Kit

Do these in order, after Christmas. Do not start the posts until step 5 passes.

## 1. Put the site changes live

The changes are committed locally on `main` in the `site` repository. The publish job on 26 December 2026 at 09:30 must push `main` to `https://github.com/UKProdigital/ukprodigital.github.io.git`.

Files to publish to the site root:

- Modified: `index.html`, `site.css`, `sitemap.xml`, `prs-deadline-checker.html`, `prs-deadline-checker.css`.
- New: `prs-register-sample.html`, `prs-register-sample.css`, `prs-checker-signup.js`, `how-we-check-packs.html`.

The three new pages are already in `sitemap.xml` with lastmod `2026-12-25`. Change lastmod to the day you push if you want the sitemap date to match. Do not copy files by hand if the repo is pushed instead; the `site/` folder is the site root.

After the push, open the live URLs on a phone:

- `https://ukprodigital.github.io/prs-register-sample.html` loads with the cover, pages 2 to 5 and no sideways scroll.
- `https://ukprodigital.github.io/how-we-check-packs.html` loads from the About block and the footer link.
- `https://ukprodigital.github.io/prs-deadline-checker.html` shows the signup form and the sample link.
- `https://ukprodigital.github.io/index.html?sample=prs#signup` preselects the PRS sample and fills the hidden sample fields.
- The When Someone Dies page and its free offer were not touched.

## 2. Create the £29 Payhip listing

- Create the product from `PRS-KIT/selling/payhip-listing.md`. Set the price at £29 one-off. No subscription or recurring plan.
- Upload the buyer zip from `PRS-KIT/` (guide, tracker, calendar, letters, FAQs). Do not upload `AUDIT.md`, `FACTS.md` or the HTML sources.
- Publish the listing, copy its product URL and keep it to hand for step 3.

## 3. Point the links at the real places

| File | Exact place | Now | Change to |
| --- | --- | --- | --- |
| `site/prs-deadline-checker.html` | Line 278, `.kit-cta .btn` (the "Get the kit on Payhip" button) | `https://payhip.com/UKProdigital` | The live Payhip product URL |
| `site/prs-register-sample.html` | Line 396, `.sample-end .btn` (the "Get the kit on Payhip" button) | `https://payhip.com/UKProdigital` | The live Payhip product URL |
| `site/index.html` | Packs section (no PRS card yet) | No kit card | Add the kit card at £29 with the product link and the free sample link when the listing exists |
| `site/PRS-KIT/selling/email-sequence.md` | Email 6 button link | `https://payhip.com/UKProdigital` | The live Payhip product URL before the email goes into MailerLite |
| `site/PRS-KIT/selling/social-posts.md` | Price and link line in all ten posts | `https://payhip.com/UKProdigital` | The live Payhip product URL before any post goes out |

Already done today, so no change needed:

- `site/prs-deadline-checker.html` line 280, `.sample-line a` links to `prs-register-sample.html`.
- `site/index.html` has the PRS sample card, the `prs` option and the `samples.prs` entry.
- The footer "Payhip store" link in `index.html` and the checker page stays as it is.

After the edits, reload the checker on a phone, click the kit button and the sample line, and check the sample picker picks "prs".

## 4. Set up email capture and MailerLite

Checked on 25 December 2026. The MailerLite account `ukprodigital@gmail.com` (id 2872689) is on the Free plan: 250 active subscribers, 2,500 emails a month, 3 active automations and 5 steps per automation. All 3 automation slots are already enabled:

1. `01 Sample delivery and welcome` (3 emails: immediate, 2 days, 7 days)
2. `02 Post-purchase`
3. `03 Licence upgrade`

What is already in place in the files:

- The checker signup uses the existing embedded form "UK Pro Digital sample signup" (id `207081962225010418`, code `DFFWtF`), the group "UK Pro Digital buyers" (id `207023254875932540`) and automation 01. Double opt-in is on.
- The copy promises only what that series sends: a link to the free five-page sample, then two more emails over the next nine days about the packs, occasional updates, unsubscribe any time, no card details. It promises no 15% discount and no six-email sequence.
- Live test passed on 25 December 2026: the form accepted a test address, the confirmation email arrived, the subscriber became active, and the sample email "Your free UK Pro Digital sample" arrived. Its button redirected to `https://ukprodigital.github.io/prs-register-sample.html` with tracking parameters. The test subscriber was deleted.
- The sample link in that email only works after step 1. Test the signup again on the live site after the push, then delete that test subscriber.

Several email items still need a manual fix in the MailerLite dashboard. They cannot be edited from the repo or the connected tools:

- Automation 01, email 1: "The download is direct from the link above" and "Free sample" describe a download. The sample is a web page, not a PDF download. Change to "Open it from the link above" or make a PDF sample.
- Automation 01, email 2: the copy calls it a download link. Update it the same way.
- Automation 01, email 3: the pack range it lists does not include The PRS Database Landlord Kit. Add the kit when the Payhip listing is live.
- Automation 01, email 1: the copy says "If your sample is about a death or an estate, there is no rush." That line is aimed at the When Someone Dies sample and does not fit the PRS sample. Remove or make it sample-neutral.

The six-email sequence in `email-sequence.md` cannot go live on the Free plan because all 3 automation slots are in use. Do not promise it in signup copy. To use it later, start a paid plan with more automations and load the custom fields for region, open date, deadline and duty date.

If the form stops working, or MailerLite cannot send after the plan changes around 30 December 2026, replace the checker signup block with a clean fallback: a link to `prs-register-sample.html` and a mailto link to `UKProdigital@gmail.com`. Do not leave a form that looks live but sends nothing.

## 5. Place one real test order

- Buy the kit through the public product page as a customer, not through the Payhip admin preview. Pay £29.
- Download every file from the order email and the receipt page. Open the guide and calendar PDFs, the tracker in Excel or Google Sheets, and `Letters.md`. Check the files are complete and the links in the guide and letters work.
- Check the receipt email and the product download page. Then check the live checker button and sample line again. Only move on when all of this works.

## 6. Start the posts

- Start with the teaching posts (1, 3, 4, 5 and 6), then the rest, with post 10 (the kit) last in the first run. One post at a time, not all ten on one day.
- Pick one hook from the five for each post. Replace the store link with the product URL. Use the same text on X and Facebook; each version is 280 characters or fewer.
- Reply to questions with facts from `FACTS.md`, or point to GOV.UK. Do not give legal advice or promise that a landlord will not be fined.
