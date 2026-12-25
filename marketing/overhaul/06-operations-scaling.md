# 06. Operations, delivery and scaling

Status: process and templates ready. No new paid tools. Fits the current MailerLite Free plan and a one-person business.
Date: 25 December 2026.

## 1. The operating rule

The trust layer only works if it is small enough to keep doing on a bad week. Keep three rhythms:

- **Weekly, 30 minutes:** check the inbox, the sales and signup numbers, and any error report.
- **Monthly, 2 hours:** Rule Watch. Check the named official sources, log what changed, write the update note.
- **Twice a year, half a day per priority pack:** deep re-check, reissue the version, notify subscribers.

If a task does not fit one of those three, do not promise it.

## 2. Who does what

| Role | Who | Owns |
| --- | --- | --- |
| Owner and sign-off | Jamie | Prices, guarantees, final sign-off on every pack, partner deals, Terms, refund decisions |
| Builder | Agent or Jamie | Writes the pack, completes the provenance page, keeps the source list |
| Separate checker | A different agent or person who did not build the pack | Checks facts, numbers, links, dates, overclaims. Signs the check record |
| Named external reviewer (future) | Accountant, solicitor or other qualified person | Reviews one pack against named sources. Paid per review or revenue share. Named only with written agreement |
| Customer replies | Jamie first. Agents draft when given a rule | Replies within one working day |

Never let the builder mark their own work as checked. If Jamie builds a pack, a separate checker checks it. If an agent builds it, Jamie signs the final record.

## 3. The Pack Register and source watch

Keep one spreadsheet, four tabs. Free to run in Excel or Google Sheets.

### Tab 1: Pack Register

Columns: Check ID, Pack, Version, Status, Checked date, Next check due, Builder, Checker, Sign-off date, Update subscribers, Provenance page in file (Y/N), File location, Notes.

### Tab 2: Source Watch

Columns: Source ID, Pack, Publisher, Page title, URL, Page date, Last opened, Last changed (as shown on page), What it supports, Change found (Y/N), Action, Next open due.

Open each source once a month. If the page shows a new "last updated" date, open it and compare.

### Tab 3: Change Log

Columns: Date, Pack, From version, To version, Source, What changed, Sections edited, Checker, Subscribers emailed, Date emailed.

### Tab 4: Update Subscribers

Columns: Name, Email, Pack, Plan, Price paid, Start date, End date, Reminder sent (14 days before), Renewed (Y/N), Last email sent, Notes.

Keep one more small sheet for **Error Reports**: Date, Buyer, Pack, Page, What they reported, Source checked, Outcome (corrected / no change / refund), Date resolved.

### File naming

`UKPD-[PACK CODE]-[YYYY-MM-DD]-v[X.Y]-[CHECKED|DRAFT].pdf`

Examples: `UKPD-AIG-2026-12-25-v1.0-CHECKED.pdf`, `UKPD-LET-2026-12-25-v1.0-CHECKED.zip`.
Pack codes: AIG (AI Governance), ACC (Accountancy AML), LET (Letting Agency), SUB (Subscription Rules), WSD (When Someone Dies), EXE (Executor), TFC (First Conversation), SHF (Shift Manager), PRS (PRS Database).

Archive every signed-off version in a folder by pack. Never overwrite a released file.

## 4. The checking routine

### Monthly Rule Watch (2 hours)

1. Open Tab 2: Source Watch. Sort by Next open due.
2. Open each due source. Compare the page date and the key facts against the pack's source note.
3. Mark Change found Y or N. If Y, write what changed in one line and set Action.
4. Triage changes (see section 5).
5. Write the monthly note for the list: 3 to 5 dated changes from the official sources, one practical action each, one link to the most relevant pack. Keep it under 250 words. Send it as a MailerLite campaign.
6. Set Next open due for each source to one month ahead.

Time budget: about 6 minutes per source. A pack with 8 sources takes under an hour. Three priority packs fit in 2 hours.

### Twice-yearly deep re-check (half a day per subscribed pack)

1. Open the pack and its provenance page.
2. Check every source, every date, fee, threshold, page count and reference to a form.
3. Check every internal link and file name.
4. Check every claim against the limits statement. Remove anything that overstates.
5. Update the version: minor change = v1.1. Big change = v2.0.
6. A separate checker checks the changed pages and signs the check record.
7. Jamie signs off.
8. Upload the new files to Payhip and Gumroad. Do not replace the old version in the buyer's download history. Send the new files to subscribers.
9. Email subscribers the dated update note. Tell them plainly what changed and what did not.
10. Update the Pack Register and the provenance page on the website.

### The release gate (every pack, every version)

Do not release until all 12 are true:

- [ ] Provenance page is page 1 or 2, with all 12 fields.
- [ ] Every source link opens and shows the fact claimed.
- [ ] Every source has a page date or "No date shown" and an access date.
- [ ] Checked date, next check date and version number appear on the cover and in the footer.
- [ ] A separate checker has signed the check record.
- [ ] Exact counts in the listing match the files.
- [ ] Limits and "not legal advice" statement is present.
- [ ] Accuracy Promise wording is present and matches the approved text.
- [ ] Licence scope is stated in the file and on the listing.
- [ ] Refund line and Terms link are on the listing.
- [ ] No em dashes, no overclaims, no invented reviews or numbers.
- [ ] Old version archived.

## 5. Change triage

Use this decision tree when a source changes.

```
Official source publishes a change
        |
        v
Does the pack state a fact, date, fee, threshold, form or duty that the change affects?
        |                                   |
       NO                                  YES
        |                                   |
Log it. Check within 5 working days.   Does the change alter what the buyer must do or write?
Say so in the next update note.              |                         |
                                            NO                        YES
                                             |                         |
                                   Note it in the change log.   Update the pack.
                                   Update the next re-check.     Checker signs off.
                                                                 Email subscribers.
```

### Service levels

| Event | First response | Full outcome |
| --- | --- | --- |
| Buyer reports a possible error | 1 working day | Source checked and answer in 2 working days |
| Named source publishes a relevant change | 5 working days to triage | Update emailed within 20 working days of the official publication |
| Scheduled re-check | On the date shown on the pack | Updated files and note within 10 working days |
| Update subscriber asks a question about a changed rule | 1 working day | Written answer or a pointer to the official source |
| Tailored Edition inquiry | 2 working days | Written scope, fee and date in 3 working days |
| Pack Check order | On the day | Written gap list in 3 working days |
| Refund request | 1 working day | Resolved within 3 working days, refund within 14 days of agreement |

If UK Pro Digital misses the 20 working day update target, give affected subscribers a 50% credit off their next year without being asked.

### If a change is large

Example: HMRC rewrites the letting agent AML guidance. Do not patch 40 pages. Write a new edition (v2.0), give it free to Update subscribers for the rest of their year, and sell it to non-subscribers at the normal price. Existing buyers can upgrade for the price difference, not the full price.

## 6. Error and Accuracy Promise process

1. Log the email in the Error Reports tab the day it arrives.
2. Reply within one working day: "Thank you. I am checking this against [source] and will come back within two working days."
3. Open the official source. Decide: is the buyer right, partly right, or is the pack correct?
4. If the buyer is right: update the pack, run the checker, issue the new version to all buyers of that pack at no cost, and note it in the change log. Offer the buyer a full refund of that pack. If they accept, refund within 14 days of agreement using the same payment method. If they decline, thank them and keep the corrected pack in place.
5. If the buyer is partly right: correct what is wrong, explain the rest in plain words with the source, send the corrected file.
6. If the pack is correct: explain with the source and date. Offer a refund if the buyer is still unhappy and it is within 30 days of purchase under the existing "put it right or refund" line.
7. Record the outcome. Publish a short note in the change log. Never argue.

Refunds do not need Jamie's approval up to the price of the pack. Anything above, or any partner refund, goes to Jamie.

## 7. Keep It Current fulfilment

### On-cycle check email to subscribers (template)

Subject: "Your [Pack name] pack has been re-checked: [date]"

> Hello [First name],
>
> We re-checked your [Pack name], version [v1.1], on [date] against [list of sources, short].
>
> What changed: [one to three plain lines. Or: "Nothing in this pack changed."]
> What it means for you: [one line. Or: "No action needed."]
> Your updated files: [link or attached files]. The old version is still in your download history.
>
> Your next check is due on [date].
>
> If you spot anything that looks wrong, reply to this email and we will check it against the official source.
>
> Jamie Fitton
> UK Pro Digital, Cardiff

### Renewal reminder, 14 days before the end date (template)

Subject: "Your Keep It Current year ends on [date]"

> Hello [First name],
>
> Your Keep It Current plan for [Pack name] ends on [date]. Nothing renews automatically and no card is on file.
>
> Here is what we checked this year: [two lines]. Next check due: [date].
>
> To keep it going, the next year is £[price]: [link]. If you do nothing, your pack stays yours and stays usable for the version you have.
>
> Jamie

### Selling Keep It Current without a subscription tool

Sell it as an annual one-off Payhip product. One product per plan, with a drop-down for the pack name. When an order comes in:
1. Add the buyer to the Update Subscribers tab with the start and end dates.
2. Add a reminder to the calendar 14 days before the end date.
3. Put the buyer's pack and next check date on the next checking window.
4. No card is stored. No auto-renewal. No subscription management tool.

Move to a recurring billing tool only when there are 25 or more active subscribers and the manual admin takes more than an hour a month. Even then, keep the no-auto-renewal option.

## 8. Tailored Edition and Pack Check delivery

### Tailored Edition steps

| Step | Owner | Time | Output |
| --- | --- | --- | --- |
| 1. Inquiry arrives | Jamie or agent | 5 min | Log in outreach sheet |
| 2. Send scope note | Agent | 20 min | One page: which pack, changes, licence, fee, delivery date |
| 3. Buyer pays and returns the intake form | Buyer | Nil | Paid order plus 6 answers and logo |
| 4. Build the tailored version | Agent | 2 to 3 hours | Pre-filled pack, branded cover, change log entry |
| 5. Separate check | Checker | 45 min | Signed check record |
| 6. Delivery | Agent | 15 min | Files plus a 1-page "what changed from the standard pack" note |
| 7. One revision round | Agent | 45 min | Final files |

Rules that keep it profitable:
- One pack only. No new documents unless quoted as a separate made-to-order job.
- Written intake only. No calls.
- One revision round included. Further rounds at £49.
- Do not promise legal advice. Do not review the buyer's own contracts.

### Pack Check steps

1. Buyer pays £79 and emails the completed pack or the answers to the checklist.
2. Agent checks it against the matching pack's dated checklist and the named official sources. About 1 hour.
3. Agent writes a 2 to 4 page gap list: missing items, contradictions, wrong facts, what to fix first.
4. Jamie reads the draft for tone and any overclaim. 15 minutes.
5. Send within 3 working days. Include the limits line: document checking, not legal advice.

## 9. Tools and costs

| Need | Tool | Cost | Note |
| --- | --- | --- | --- |
| Website and file storage | GitHub Pages, this repo | £0 | Already live |
| Checkout and delivery | Payhip | 5% per sale on Free plan | Main checkout |
| Second checkout | Gumroad | 10% + $0.50 direct, 30% Discover | Mirror only |
| Email | MailerLite Free | £0 | 250 subscribers, 2,500 emails a month, 3 automations, 5 steps per automation, as checked on 25 December 2026. All 3 automation slots are in use. Use campaigns for Rule Watch and updates |
| Inbox | Gmail | £0 | Add labels: Error report, Tailored, Partner, Update subscriber |
| Register and source watch | Excel or Google Sheets | £0 | Four tabs in section 3 |
| Calendar | Phone calendar | £0 | Reminders: 14 days before each update end date; monthly Rule Watch on the first Monday |
| Analytics | Search Console plus GA4 or MailerLite clicks | £0 | GA4 ID still needed from Jamie |

No paid tools. No paid ads. No new domains.

## 10. Legal and admin checklist before the new offers go live

Jamie owns these. Agents draft the words, Jamie publishes them on Payhip and the site.

- [ ] Update the Terms of sale on Payhip to cover Keep It Current (annual one-off, no auto-renewal, what is included, 20 working day update target, 50% credit if missed), Tailored Edition (fixed scope, one revision round, 10 working days) and Pack Check (document checking only, not legal advice).
- [ ] Add the Accuracy Promise to the Terms of sale and the site FAQ. Make sure the wording is identical everywhere.
- [ ] Update the site footer from "One-off payment; no subscription, no account and no recurring charge" to keep that line for packs and add: "Keep It Current is a separate yearly service with no auto-renewal." Do this only when Keep It Current is live.
- [ ] Add the new offers to `privacy.html` if a new data flow is added, for example a file upload for Pack Check. Email is simplest: no new form, no new processor.
- [ ] Check the UK VAT threshold once a year. Prices currently include VAT. Speak to an accountant before crossing the threshold.
- [ ] Keep the ICO data protection fee registration up to date. Tier 1 for a micro organisation is £52.
- [ ] Keep partner agreements short and written: what is licensed, to whom, for how long, who is the publisher, who holds the update duty, how either side ends it.
- [ ] Check the Consumer Subscription Contracts rules for any consumer-facing recurring offer. The one-off yearly design avoids auto-renewal complexity for consumer contracts entered into on or after 1 January 2027.
- [ ] Keep a record of every published version for six years.
- [ ] Never call an external reviewer "independent" unless they have no financial tie. Say how they are paid.

## 11. Capacity: how this scales without becoming a full-time job

| Active update subscribers | Monthly time on trust layer | What to change |
| --- | --- | --- |
| 0 to 10 | About 2 hours | Jamie does Rule Watch. Agents draft updates. No help needed |
| 10 to 30 | About 4 hours | Fixed calendar: first Monday for Rule Watch, third Monday for updates and emails. Batch all subscriber emails |
| 30 to 60 | About 8 hours | Add a part-time virtual assistant for subscriber admin and reminder emails. Budget from update revenue, not before |
| 60 to 100 | About 10 hours plus build | Move to a recurring billing tool with no-auto-renewal option kept. Give each pack a named checking window |
| 100 or more | A day a week or a partner checker | Pay the external reviewer per pack. Consider a second checker agent |

Cost rule: hire help only from collected update revenue. At 25 Update Core subscribers, the yearly income is about £900. That covers a few hours a month of admin.

## 12. Failure modes to watch

| Failure | Early warning | Fix |
| --- | --- | --- |
| Update service sold before the routine exists | New subscriber with no next check date | Do not sell until the Pack Register is filled for that pack |
| Pack grows stale | Next check due date passes | Calendar reminder 7 days before. Miss it and tell subscribers before they notice |
| Guarantee abused | Repeated refund requests from the same buyer | Refund once, politely. Log it. Terms cover misuse without affecting statutory rights |
| Jamie becomes the bottleneck | Sign-off waits more than 3 working days | Agents prepare a sign-off pack: provenance page, check record, changed pages only |
| Too many packs to maintain | More than 8 packs with update subscribers | Put a yearly maintenance fee on every new pack, or retire the weakest pack from sale |
| Copy-paste clone undercuts price | A buyer says "I saw this cheaper elsewhere" | Do not cut price. Use the comparison table and the Accuracy Promise. Ask what they need to be sure of |
| Fake urgency creeps in | "Only today" or countdown timers appear | Remove. This brand sells certainty, not pressure |

## Sources used in this file

- MailerLite plan limits and automation use, from the 25 December 2026 build record in `bot-team/christmas-build-2026-12-25.md`.
- Payhip pricing: https://payhip.com/pricing
- Gumroad fees: https://gumroad.com/help/article/66-gumroads-fees
- Consumer Rights Act 2015, digital content: https://www.legislation.gov.uk/ukpga/2015/15/section/42
- Consumer Subscription Contracts (Cancellation and Information) Regulations 2026, SI 2026/1275: https://www.legislation.gov.uk/uksi/2026/1275/made
- ICO data protection fee: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee
- ACCA, Updated anti-money laundering guidance, 15 September 2026: https://www.accaglobal.com/uk/en/technical-activities/uk-tech/in-practice-ezine-archive/In-Practice-archive-2026/september/Updated-anti-money-laundering-guidance.html
- ICAS, Money Laundering Regulations 2026, 28 September 2026: https://icas.com/news-insights-events/news/practice/money-laundering-regulations-2026-what-accountants-need-to-know
