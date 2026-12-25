# 10. Pack wording defects

Prepared for Jamie Fitton, 25 December 2026.

Status: closed in v2.1, 25 December 2026. Jamie approved corrections to both packs and both editions. Both defects below were fixed in the v2.1 build and passed the final master audit and separate checker sign-off on 25 December 2026. The rebuilt zips are in `output/`. The live Payhip and Gumroad files were not replaced because sign-in is needed. No live prices, MailerLite settings or social accounts were changed.

## 1. Letting Agency Pack v2.0: annual licence and free updates promise

- **Pack:** Letting Agency Pack v2.0 (single branch and ten-branch licence).
- **Files:** `word/13-Sources-and-Dates.docx` and `word/14-Change-Log.docx`.
- **Exact quote (v2.0, now removed):**

> We check the pack twice a year and send licence holders a new version when the law or the register changes. Updates are free for the 12 months your licence runs.

**Why this was a defect**

- It describes a 12-month licence with updates included. The pack is sold as a one-off licence: buy once, keep the files, and use them under the licence that came with them. There is no annual licence and no renewal.
- It promises free updates for 12 months. Keep It Current is the separate yearly service that gives dated checks and updated files. It is not included with any pack, it is not live yet, and it is not sold as part of the pack.
- It clashes with Keep It Current, which is one plan per pack or edition named at purchase, one payment a year, no auto-renewal, and only for buyers who choose it.
- It clashes with the Letting Agency Pack card, which shows a one-off £99 price and no update promise, and with the Accuracy Promise, which promises correction of a wrong or missed fact while the buyer owns the pack, not free updates for a year.
- It conflicts with the rule in `09-keep-it-current.md`: no updates are included with a pack, and a new version is issued only when a fact changes.
- If a buyer relies on the quote, UK Pro Digital could be held to free updates for 12 months, or asked why the pack is sold as a one-off licence.

**Fixed in v2.1, 25 December 2026**

- **Editions:** One Branch and Ten-Branches, both rebuilt from the untouched v2.0 sources without changing non-licence content.
- **Wording now used:** "This pack is a one-off licence. It states the date its facts were checked and the next review date. Updates are not included with this licence. This licence covers version 2.1 only." Corrections to version 2.1 remain free under the Accuracy Promise.
- **Files changed:** all PDF parts and licence PDF; all Word part files and licence Word files, including their footers and end lines; all Excel headers; READMEs; the complete pack. The annual licence and free updates promise is removed. The v2.1 change-log entries in `14-Change-Log.pdf` and `14-Change-Log.docx` and the complete pack record the wording correction and that no legal facts changed.
- **Renamed:** folders, zips and licence files now carry 99 and 299: `UK-Pro-Digital-Letting-Agency-Pack-Branch-99-v2.1.zip`, `UK-Pro-Digital-Letting-Agency-Pack-Ten-Branches-299-v2.1.zip`, `Branch-licence-99.pdf` and `Ten-branch-licence-299.pdf`. Licence names are unchanged.
- **Historical references left on purpose:** the "Annual renewal" fee heading in `13-Sources-and-Dates` is legal content, and the neutral 18 December 2026 correction entry and the v2.1 change-log block quote the removed "future updates or annual renewals" promise as history. Neither promises updates.
- **Evidence:** zero old-price hits; zero stale current-version header or footer labels; old-promise hits are the legal heading and historical correction notes above only. Historical version 2.0 rows stay in the Letting change log and complete pack as history. 226 deep checks PASS, 0 FAIL; 840 PDF pages rendered with 0 flags; three test rounds recorded in `plans/audit-records/2026-12-25-v2.1-pack-corrections.md`.

**What to say if a buyer quotes the old v2.0 wording**

- The pack is a one-off licence. Updates are not included. The Accuracy Promise covers a wrong or missed fact while the buyer owns the pack. Keep It Current is a separate yearly plan when it is live.
- Ask Jamie before any refund or exception. Until the live Payhip or Gumroad files are replaced, the buyer may still download v2.0; replace it with the v2.1 zip as soon as Jamie uploads it.

## 2. Accountancy AML Pack v2.0: stale prices in every part header or footer

- **Pack:** Accountancy AML Pack v2.0 (One Practice and Firm Licence).
- **Files:** all 12 parts in PDF and Word, plus the complete pack, sample and licences. The Part 12 file is `12-sources-and-changelog.pdf` and `12-sources-and-changelog.docx`.
- **Exact quote (v2.0, now replaced):**

> Version 2.0 · All sources checked 16 December 2026 · £149 one practice · £399 firm licence, up to ten offices

**Why this was a defect**

- The live prices are £99 for One Practice and £299 for Firm Licence, up to ten offices. Existing one-off prices are not changing.
- A buyer who opens any part sees £149 and £399, which do not match the price paid on Payhip or Gumroad.
- The wording is not about updates or the licence term, so it does not clash with Keep It Current. It is a price error inside the pack record and is listed here because Buffy asked for other clauses found in the pack records.

**Fixed in v2.1, 25 December 2026**

- **Editions:** One Practice and Firm Licence. Both are the v2.0 sources with the header/footer, version and change-log corrections; legal content is unchanged.
- **Wording now used in every part header or footer:** "Version 2.1 · All sources checked 16 December 2026 · £99 one practice · £299 firm licence, up to ten offices".
- **Part 12 change-log row added:** "2.1 | 25 December 2026 | Price and wording correction: £99 one practice, £299 firm licence (up to ten offices). No legal facts changed; sources remain checked on 16 December 2026." Next review stays 16 June 2027.
- **Other files changed:** policy template version cells and adoption line now say 2.1; sample and licence price lines updated; README updated; complete pack metadata title updated to v2.1.
- **Renamed:** folders, zips and licence files now carry 99 and 299: `UK-Pro-Digital-Accountancy-Pack-One-Practice-99-v2.1.zip`, `UK-Pro-Digital-Accountancy-Pack-Firm-Licence-299-v2.1.zip`, `licence-one-practice-99.pdf` and `licence-firm-299.pdf`. Licence names stay "One Practice Licence" and "Firm Licence".
- **Evidence:** zero stale old-price hits across PDFs, Word files, Excel, text and README; historical 2.0 and 1.0 changelog rows and the Accountancy README's "WHAT IS NEW IN VERSION 2.0" section remain by design. 226 deep checks PASS, 0 FAIL; 840 PDF pages rendered with 0 flags; all 18 official URLs resolved on 25 December 2026 (17 by direct request, the NCA SAR Portal by browser fetch after a bot-block 403); three test rounds recorded in `plans/audit-records/2026-12-25-v2.1-pack-corrections.md`.

**What to say if a buyer quotes the old prices**

- The live prices are £99 for One Practice and £299 for Firm Licence, up to ten offices. The header error was fixed in v2.1 on 25 December 2026. Ask Jamie before any refund or exception.

## 3. Other wording checked and clear

The Accountancy Part 12 text was checked in v2.0, and both v2.1 packs were searched again on 25 December 2026. These lines match the one-off licence rules:

- "Next review: 16 June 2027, or sooner if a source changes materially." The source line reads: "Review date set by UK Pro Digital. The pack is dated on the cover of every part." This matches the six-month rule and gives the next review date the site now shows.
- "If you find a page that contradicts this pack, email ukprodigital@gmail.com with the page and the date. We will correct the pack and note it in the changelog. That is how a dated product stays honest." This matches the Accuracy Promise. It does not promise free updates for a set period.
- "If a file will not open, or something in the pack is wrong, email ukprodigital@gmail.com. We will fix it or refund you." This matches the Accuracy Promise and the refund route for a wrong pack.

No other clause in either v2.1 pack promises free updates or an annual licence. The Subscription Rules Pack and AI Governance Pack files were not part of this review.

## 4. Check cycle rule

At every check cycle, the check lead reads each covered pack's own wording: the licence pages, Sources and Dates, Change Log, provenance page and front matter. If any clause promises updates, free versions or a 12-month licence, the check lead does not change the pack during the cycle. The check lead records the exact quote, file name and pack version here and tells Jamie. The same step is in `09-keep-it-current.md`, section 7.2, step 3.
