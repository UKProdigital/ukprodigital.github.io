# Christmas Day build record: The PRS Database Landlord Kit

Date: 25 December 2026. Repo: `site/` on branch `main`, local commits only. Base commit before this job: `60384a2`.

The five approved calls were built and checked locally. Nothing was pushed to GitHub. `git push --dry-run` fails with `fatal: could not read Username for 'https://github.com': terminal prompts disabled`, so the changes are committed locally for the publish job on 26 December 2026 at 09:30.

## Skills used

Loaded and applied:

- `clean-code`: small, named helper functions in `prs-checker-signup.js`; existing form classes and site styles reused instead of new patterns.
- `cro-methodology`: the checker signup copy states what the user gets before the form; the kit CTA describes the actual contents; no unsupported discount or urgency.
- `made-to-stick`: concrete copy for the signup and sample page, with the date and the five-page offer up front.
- `influence-psychology`: honest social proof was not invented; trust is supported by the dated check and the separate checker page. No fake reviews, stars or countdowns.

Requested but unavailable:

- `ux-heuristics`: returned `Error: Cloud skill not found`.
- `refactoring-ui`: returned `Error: Cloud skill not found`.
- `plans/voice-guide.md` is still missing from the repo. House style was checked against `plans/avoid-ai-website-look.md` and the brief.

## What was built

1. About block on `index.html`: exact approved line, no "small shop in South Wales", "businesses" kept, no "firm" in the block. Link added to the checking page.
2. Free PRS sample page `prs-register-sample.html` with real pages 1 to 5 from the kit, navy paper-grain cover, UK PRO DIGITAL masthead, date stamp, England only, disclaimer, no download. Sample picker has a PRS card, option and `samples.prs` entry with no invented discount code.
3. Email signup on `prs-deadline-checker.html` using the existing MailerLite form and automation 01. Copy promises a link to the five-page sample, then two more emails over the next nine days about the packs, occasional updates, unsubscribe any time, no card details. No 15% promise and no six-email promise.
4. New `how-we-check-packs.html` describing the real process: government sources with the date recorded, separate checker, three human-style verification rounds, each pack dated. Linked from the About block and footer.
5. Approved launch wording in `PRS-KIT/selling/launch-wording.md`, fact-checked against `FACTS.md` and GOV.UK, with a separate checker sign-off recorded after two rounds. Listing, email and social copy overclaims fixed.

## MailerLite check and live test

Account checked on 25 December 2026: `ukprodigital@gmail.com`, id `2872689`, plan **Free**: 250 active subscribers, 2,500 emails a month, 3 active automations, 5 steps per automation. All 3 automation slots are already enabled: `01 Sample delivery and welcome` (3 emails, immediate, 2 days and 7 days), `02 Post-purchase`, `03 Licence upgrade`.

The six-email PRS sequence cannot go live on Free. Do not promise it in signup copy. The signup uses the existing form "UK Pro Digital sample signup" (id `207081962225010418`, code `DFFWtF`), group "UK Pro Digital buyers" (id `207023254875932540`), double opt-in on, and automation 01.

Live test 1 on 25 December 2026:

- Submitted the checker form with `ukprodigital+prstest20261225@gmail.com`. Success message shown.
- Subscriber created as `unconfirmed`; stored fields included `sample`, `sample_url` = `https://ukprodigital.github.io/prs-register-sample.html`, `sample_pack`, `sample_pack_url`, `signup_source` = `prs-deadline-checker`, `consent`, `consent_version` = `2026-12-25-v1`. `sample_code` was null because no discount code is set.
- Confirmation email arrived in Gmail ("Confirmation email"). Confirmation link opened and returned "Thank you! You've signed up for the newsletter!".
- Subscriber became `active`, `sent` = 1.
- Sample email arrived: "Your free UK Pro Digital sample". Its "Open your free sample" button redirected through MailerLite to `https://ukprodigital.github.io/prs-register-sample.html?ml_recipient=...&ml_link=...`.
- That live URL will be 404 until the site is pushed; the redirect target itself is correct.
- Test subscriber deleted; lookup then returned not found.

Live test 2 after the checker validation script was fixed: valid submission showed the success message again. The same test address was reused by MailerLite, then deleted again; delete returned `success: true`.

MailerLite copy defects found in automation 01 (not editable from the repo or the connected tools):

- Email 1 says "The download is direct from the link above" and "Free sample". The sample is a web page, not a PDF download.
- Email 2 calls it a download link.
- Email 1 includes "If your sample is about a death or an estate, there is no rush." That line is for the When Someone Dies sample and does not fit PRS.
- Email 3 lists the old pack range without The PRS Database Landlord Kit.

These are recorded in `PRS-KIT/selling/launch-checklist.md` as manual MailerLite fixes before the signup is promoted. The signup's own promise is true and does not mention a download or a discount.

## Three verification passes for each change

Each change had three separate passes: facts and copy, layout and links, and truth or end-to-end. All defects found were fixed and retested. Browser checks ran at 1280 px and 390 px in the preview browser. Screenshots are in `.build/christmas-tests/shots/` (local evidence, not tracked in `site/`).

### 1. About block

- Pass 1, facts and copy: approved line matches word for word. No "small shop in South Wales", no "small UK publisher", no "firm" in the About block, "businesses" kept. Finding: old index copy still had em dash entities and five em dash option labels, against the no em dash house style. Fixed all `&mdash;` in `index.html` to " - " and the en dash FAQ marker in `site.css` to "-". Retest: zero em dashes or en dashes in the changed files.
- Pass 2, layout: About block checked in the browser at 1280 px and 390 px. No sideways scroll. Approved line readable at both widths.
- Pass 3, links and surrounding copy: About block links to `how-we-check-packs.html`; footer link added. No AI-style banned phrases in the new copy. Body text contains no em dash.

### 2. PRS sample page and sample picker

- Pass 1, facts and copy: sample is real pages 1 to 5 from `guide.html`, dated 25 December 2026, checked against GOV.UK on 24 December 2026, England only, general guidance not legal advice, no download link, no fake reviews or stars. The sample page warns that no penalty applies before the duty date. Finding: `.sample-grid` was 5 columns for 6 cards, so the PRS card wrapped onto a second row alone. Changed to 3 columns so six cards sit in two rows. Retest: 6 cards, equal heights 232 px at 1280 px.
- Pass 2, layout: desktop screenshots of the hero, cover and page 3; mobile 390 px screenshots of hero, cover and page 3. No sideways scroll at 1280 px or 390 px. Cover width 375 px on mobile, table 341 px client and scroll width, no page overflow.
- Pass 3, picker and truth: `?sample=prs#signup` selected `prs` in the browser, filled hidden fields with `The PRS Database Landlord Kit (first five pages)`, the live sample URL, and an empty `sample_code`. 6 sample cards and 6 options present. No invented discount code. Sample page states "Pages 1 to 5 of 22". A search identified no download wording on the sample page; the word PDF only refers to the GOV.UK regions PDF that is a source.

### 3. Checker email signup

- Pass 1, MailerLite limits and copy: checked plan and automations on 25 December. Free plan, all 3 automation slots used. Six-email sequence cannot go live. Built the signup on the existing form and automation 01 and promised only three emails over nine days. No 15% discount. No region capture claimed. Sample link changed from a mailto link to `prs-register-sample.html`. Kit CTA overclaim "Everything for the registration itself" changed to an accurate description. Finding: the signup used to promise more than MailerLite can send on Free; this was corrected before launch.
- Pass 2, layout: desktop 1280 px and mobile 390 px screenshots. Signup block, consent text, privacy link and kit CTA show correctly. No sideways scroll; form is 620 px wide on desktop and full width on mobile.
- Pass 3, validation and end-to-end:
  - Found a defect: with an invalid email and consent ticked, the old script left the stale message "Please tick the consent box so we can email your sample." on screen. Fixed `prs-checker-signup.js` with named validation helpers and field-specific messages. Retest: empty submit says "Please enter your first name."; after a name is entered, an empty or invalid email says "Please enter a valid email address."; no success message shown for invalid input.
  - Two full live submissions passed as described above, including confirmation, sample email, redirect target and subscriber deletion.
  - Retest after the validation fix: valid submission still showed MailerLite success text. Subscriber deleted again.

### 4. How we check every pack page

- Pass 1, facts and copy: four process sections present as briefed. "Page last updated: 25 December 2026". Limits section says checks are not legal, tax or financial advice and promise no outcome. No invented numbers, awards, reviews or star ratings. Leads to the free samples and PRS sample.
- Pass 2, layout: full page screenshots at 1280 px and 390 px. No sideways scroll, no overflowing elements. Desktop and mobile layouts clean.
- Pass 3, links and style: internal links resolve to existing files (`index.html#samples`, `prs-register-sample.html`, `index.html`, mailto). No em dashes, curly quotes or emoji. No page defect was found in these passes. The automated test's false positives on the verb "reviews" and the phrase "not legal, tax or financial advice" were corrected in the test, not by changing page copy.

### 5. Launch wording and separate checker sign-off

- Pass 1, Buffy fact-check: the requested line "from 14 March 2027 councils can fine up to £7,000" failed the fact-check. 14 March 2027 is the West Midlands registration deadline; the legal duty starts 15 March 2027 and a penalty needs a duty in force. Used: "From 15 March 2027, when the legal duty starts in the West Midlands, councils can fine landlords up to £7,000 for not registering. Other regions follow on their own duty start dates. No fine can be issued before the duty starts in your region." The 28-day rule checked against FACTS section 4 and GOV.UK: 28 days beginning with the property entry date, day 1, and the same 28-day rule for changes or expiry. Finding: "puts the whole job" and "screen-by-screen" overstated the kit and GOV.UK does not publish exact screen titles; changed to "sets out the job" and "stage-by-stage". Finding: checker CTA said "Everything for the registration itself"; replaced with accurate wording.
- Pass 2, separate checker round 1: NOT SIGNED OFF. Core checks passed (no "fined now", fine date, 28-day rule, no overclaims, no invented stats or reviews). Defects: social posts said "by 15 November 2027" and stale "West Midlands opens"; email 2 said an inactive entry "can" be reactivated and the agent can see "not your other properties". Also raised traceability for two sample-page claims. Fixed all four copy items: "from 15 November 2027", "opened", the FACTS wording for reactivation, and "Your agent's link is for that property only." Checked the sample claims against FACTS section 9.1 and 9.2 (landlord privacy notice and organisation landlord functionality, read 24 December 2026).
- Pass 3, separate checker round 2: PASS on all four fixes, traceability confirmed, PASS on fine date, no "fined now", 28-day rule, overclaims, 30 social variants at 280 characters or fewer, and style scan. Final line: SIGNED OFF. Report recorded in `PRS-KIT/selling/launch-wording.md`. Finding from the re-check: local selling validator still expected the old checklist headings and line numbers after the checklist rewrite. Updated `.build/selling-tests/validate.py`; retest ALL PASS.

## Automated checks

- `python3 .build/christmas-tests/validate_christmas.py`: 421 PASS, 0 FAIL (`ALL PASS`). Covers About line and banned wording, style, sample page facts and structure, sample picker fields, checker signup fields and promises, how-we-check sections and claims, launch wording fine line and 28-day rule, selling copy fixes, internal links, sitemap entries, and `when-someone-dies.html` unchanged from HEAD.
- `python3 .build/selling-tests/validate.py`: 153 PASS, 0 FAIL (`ALL PASS`). Covers selling copy, social post lengths at 280 characters or fewer, email structure and one URL each, allowed money and dates, style scan, listing required elements and checklist order/places.
- Local HTTP server on port 3027: `index.html`, `prs-deadline-checker.html`, `prs-register-sample.html`, `how-we-check-packs.html`, `sitemap.xml`, `prs-checker-signup.js`, `prs-register-sample.css` all returned 200.
- `sitemap.xml` parsed as valid XML.
- GOV.UK landlord guidance URL opened on 25 December 2026 returned 200 and was used by the separate checker.
- Browser checks: preview browser at 1280 px and 390 px; zero sideways scroll on index, checker, sample and how-we-check pages; no em dash in rendered index body; sample picker preselect `prs` works; MailerLite form ready event present; signup success and error states checked.
- Protected page: `git diff --quiet HEAD -- when-someone-dies.html` returned 0 (unchanged).

## What failed or remains open

- Push access is not available in this chat, so nothing was published. This is expected for this job; publish is scheduled for 26 December 09:30.
- The requested 14 March 2027 fine line was rejected by the fact-check and replaced with the 15 March 2027 wording above. This is a deliberate deviation and is explained in the launch wording.
- MailerLite automation 01 copy defects above need a manual edit in the MailerLite dashboard. No tool here can edit automation emails. If they cannot be fixed, do not promote the signup until they are.
- The six-email sequence in `email-sequence.md` cannot go live on the MailerLite Free plan because all 3 automation slots are used. It needs a paid plan or a rebuilt shorter sequence, plus region/date custom fields.
- Payhip product link does not exist yet. The checker kit button and the sample page kit button still point to `https://payhip.com/UKProdigital`; swap in the live product URL after creating the £29 listing.
- `index.html` has no PRS card in the Packs section yet; that was not one of the five calls. The launch checklist keeps it as a launch step.
- The live sample URL will 404 until the site is pushed, so the sample link in the existing MailerLite welcome email will not open until then.
- `plans/voice-guide.md` is missing from the repo.
- `ux-heuristics` and `refactoring-ui` skills could not be loaded.

## Exactly what is left to publish tomorrow

Push `main` in the `site/` repository to `https://github.com/UKProdigital/ukprodigital.github.io.git`.

Files in that commit (site root paths):

- Modified: `index.html`, `site.css`, `sitemap.xml`, `prs-deadline-checker.html`, `prs-deadline-checker.css`, and the selling/reference files `PRS-KIT/selling/email-sequence.md`, `PRS-KIT/selling/launch-checklist.md`, `PRS-KIT/selling/payhip-listing.md`, `PRS-KIT/selling/social-posts.md`.
- New: `prs-register-sample.html`, `prs-register-sample.css`, `prs-checker-signup.js`, `how-we-check-packs.html`, `PRS-KIT/selling/launch-wording.md`, `bot-team/christmas-build-2026-12-25.md`.

After the push:

1. Open the live sample page, how-we-check page, checker and `index.html?sample=prs#signup` on a phone. Check the signup form again.
2. Create the £29 Payhip listing from `PRS-KIT/selling/payhip-listing.md`, upload the buyer zip, then replace the store URL with the live product URL in `prs-deadline-checker.html` line 278, `prs-register-sample.html` line 396, `email-sequence.md` Email 6 and `social-posts.md`.
3. Fix the four MailerLite automation 01 copy items in the dashboard before promoting the signup.
4. Run the real £29 test order and file check.
5. Start the posts in the order in `launch-checklist.md`.
