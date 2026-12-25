# 03. Website, SEO and discoverability

Status: diagnosis done on 25 December 2026. Search Console steps need Jamie's login. Two new free guides and the home page trust band were published in this job.
Date: 25 December 2026.

## 1. What the live site actually does today

I checked the live site, the repo and Googlebot access on 25 December 2026. Here is what I saw.

| Check | Result | Verdict |
| --- | --- | --- |
| `https://ukprodigital.github.io/` | HTTP 200, 60,410 bytes | Good |
| `https://ukprodigital.github.io/sitemap.xml` | HTTP 200, `content-type: application/xml`, 4,211 bytes, 29 URLs | Good |
| `https://ukprodigital.github.io/robots.txt` | HTTP 200, allows all, points to sitemap | Good |
| Googlebot user agent fetch of home page, sitemap, robots.txt and verification file | All 200 | Good. Not a user-agent block |
| `http://` home page | 301 to `https://ukprodigital.github.io/` | Good |
| Google site verification file `googled6a87017ec1f4e54.html` | Live, returns the correct token | Good |
| GitHub Pages | `status: built`, legacy build from `main` `/`, HTTPS enforced, latest build from commit `6af444c` | Good |
| Sitemap URLs exist in the repo | 29 of 29 exist, none missing | Good |
| HTML pages not in the sitemap | Only the Google verification file | Correct |
| Unique title, meta description and canonical | Every content page has all three, no duplicates | Good |
| Meta robots or noindex | None found | Good |
| Mobile viewport and stylesheet | Present on every page | Good |
| JSON-LD structured data | Home page only (Organization). The other 28 content pages have none | Gap |
| Sitemap `lastmod` dates | Stale. Home page said 22 December, yet it changed on 25 December. All pages changed on 25 December still showed 22 or 24 December | Gap. Fixed in this job |
| Google Analytics or other analytics | None in the repo | Gap. Jamie must supply a GA4 ID or approve an alternative |
| Internal broken relative links | 0 | Good |
| Titles over 60 characters | 22 of 28 content pages, mostly 75 to 104 characters | Gap. Shorten on next edit |

The sitemap I rebuilt now lists the new pages and current dates. The file is valid XML.

### What this means for "Couldn't fetch" and "not indexed"

The public files are fetchable. Googlebot gets 200 on the sitemap. So "Couldn't fetch" in Search Console is not caused by the site files. The usual causes are:

1. The sitemap was submitted to a different property, or with a typo, or with a trailing space.
2. The property is a URL-prefix property on `http://` instead of `https://`, or the wrong host format.
3. Google fetched at a moment when GitHub Pages was rebuilding after a push. GitHub Pages rebuilds take about 30 to 60 seconds after a commit, and can occasionally fail and recover.
4. The sitemap was submitted while the file was new and Google has not retried.
5. Google has fetched but chooses not to index thin or low-authority pages yet. That shows as "Crawled - currently not indexed" or "Discovered - currently not indexed", not "Couldn't fetch".

Third-party search results on 25 December 2026 did show several `ukprodigital.github.io` pages for a site-limited query. That suggests some crawling exists. Search Console remains the source of truth for Google.

## 2. The fix plan, in order

### P0. Do first (Day 1 to 2)

1. Open Search Console. Check the property selector at the top left. It must be the URL-prefix property `https://ukprodigital.github.io/`. If there is only a Domain property for `ukprodigital.github.io`, add the URL-prefix property as well. HTML file verification is already live for this URL.
2. Go to Indexing > Sitemaps. Note what is listed. Click the entry that says "Couldn't fetch". Open the "See page" or the sitemap link in a new tab. If it opens, Google can open it too.
3. Remove the failed sitemap entry. Wait one minute. Resubmit exactly `https://ukprodigital.github.io/sitemap.xml` with no trailing space.
4. Go to Settings > Crawl stats and Robots.txt report. Open `robots.txt` and confirm it fetches. It should show "Fetched".
5. Use URL Inspection on `https://ukprodigital.github.io/`. Click "Test live URL". Confirm "URL is available to Google" and "Crawling allowed". Then click "Request indexing".
6. Request indexing for these 10 URLs, one at a time, over two days:
   - `https://ukprodigital.github.io/`
   - `https://ukprodigital.github.io/guides/ai-policy-template-uk.html`
   - `https://ukprodigital.github.io/guides/aml-policy-letting-agents.html`
   - `https://ukprodigital.github.io/blog/your-team-is-already-using-ai.html`
   - `https://ukprodigital.github.io/blog/letting-agent-compliance-checks.html`
   - `https://ukprodigital.github.io/blog/money-laundering-checks-hmrc.html`
   - `https://ukprodigital.github.io/blog/new-subscription-rules-2027.html`
   - `https://ukprodigital.github.io/prs-deadline-checker.html`
   - `https://ukprodigital.github.io/how-we-check-packs.html`
   - `https://ukprodigital.github.io/guides/executor-tasks-in-order.html`
7. Open Indexing > Pages. Record the counts for "Indexed" and every "Not indexed" reason. The two reasons to watch are "Crawled - currently not indexed" and "Discovered - currently not indexed". Take a screenshot for the baseline.

### P1. Within Week 1 to 2

8. Check Indexing > Pages after 5 to 7 days. For any "Crawled - currently not indexed" page, make a real improvement: shorten the title, add internal links from the home page or a guide, add a dated source line and a clear answer in the first 100 words. Then request indexing again.
9. Add the new pages to internal links. Done for the guides index. Next, add a link from `blog/your-team-is-already-using-ai.html` to `../guides/ai-policy-template-uk.html` and from `blog/letting-agent-compliance-checks.html` to `../guides/aml-policy-letting-agents.html`, with the guide name as the link text. Do not stuff keywords.
10. Add JSON-LD `Article` and `BreadcrumbList` to the guides and blog posts on the next content pass. Use the real `datePublished` and `dateModified`. Do not add `FAQPage` unless the questions and answers are fully visible on the page. Google limits FAQ rich results to well-known government and health sites, so treat FAQ schema as machine-readability, not a rich-result promise.
11. Set up measurement. Either give the agent a GA4 measurement ID, or run on MailerLite link clicks and UTMs only. Add UTMs to every link you control:
    - `?utm_source=payhip&utm_medium=marketplace&utm_campaign=overhaul`
    - `?utm_source=pinterest&utm_medium=social&utm_campaign=guides`
    - `?utm_source=outreach&utm_medium=email&utm_campaign=letting_agents_wave1`
    Keep one spreadsheet tab: date, source, page, signups, sales. Without this you cannot tell which channel works.

### P2. Within 30 days

12. Get 5 real citations. Free and relevant: South Wales Chamber of Commerce directory, Cardiff Council business directory, one property or accountancy network profile, one funeral trade directory, one local news or blog mention. Use the same business name, Cardiff location, email and website URL everywhere.
13. Shorten titles on the top 10 pages to 55 to 60 characters. Keep the H1 as the human headline. Example for the home page: `UK Pro Digital | Checked plain-English packs for UK rules` (58 characters).
14. Add `Article` schema and `dateModified` to the existing blog posts with the real update date when they are next edited.
15. Keep publishing at two useful pages a month. One page a month that answers a real question beats four posts that say nothing.

What not to do:
- Do not buy backlinks, reviews or followers.
- Do not add hundreds of thin location pages such as "AI policy Cardiff", "AI policy Swansea". One Cardiff page is fine later if it has real local content.
- Do not change the domain or move off GitHub Pages during the overhaul. The history is still being built.
- Do not resubmit the sitemap daily. Once, then wait a week.

## 3. Search evidence: what buyers type and who wins today

Google autocomplete was checked on 25 December 2026 with UK settings. Autocomplete shows demand, not volume. No keyword tool is connected, so this file does not invent search volumes. Get real impressions and clicks from Search Console Performance after 7 days.

| Cluster | Real autocomplete phrases seen | Who ranks or gets cited today | What to do |
| --- | --- | --- | --- |
| AI policy | ai policy template uk, ai policy template uk free, ai policy template uk pdf, ai policy example uk, ai policy template | Free templates from Dizzy Otter, Inferred, AIBI, Shastra, Anyway Ventures, Nerdster. Paid: Atka Legal £9, Modern HR £9.97, Template Agreements £9.99, HRDocBox £4.99, Campfire Labs £9, AI PolicyHelm £49 and £199, Operating Bench £99 | The head term is a price war. Win specific questions: "AI policy for accountancy practices", "AI policy checklist UK", "what must an AI policy include ICO". New guide added for the head term with a free checklist and a pack CTA |
| AML policy | aml policy template, aml policy template uk, aml policy template free, aml policy and procedures, aml policy example | AML Buddy free templates, Certivus free template, Accountio $19 and $99 library, AML Consultancy Solutions £49, Legal Eye £65 to £295 | Win sector pages: "AML policy for letting agents", "AML policy for estate agents", "what HMRC expects in a letting agent AML file". New letting agent guide added |
| Estate and letting agents | aml requirements for letting agents, aml policy for estate agents, aml regulations for letting agents, money laundering regulations for letting agents, aml regulations for estate agents, estate agent aml checks, estate agent aml policy | AML Buddy, AgentComply £49, Legal Eye, HMRC guidance | Strongest commercial gap. Build the Letting Agent AML Add-on and the estate agent page next |
| Probate and executors | probate checklist uk, probate forms uk, executor checklist uk, free executor checklist uk, printable executor checklist uk, executor responsibilities uk, what to do when someone dies checklist uk, what to do when someone dies checklist pdf | Official HMCTS and GOV.UK pages, banks, insurers and large legal brands | Do not fight the head terms. Publish the checklist pages as guides with a printable checklist and link to the £19 packs. Sell to funeral directors through email, not search |
| Subscription rules | No autocomplete suggestions for "subscription rules 2027" on 25 December 2026 | Early coverage from law firms and guides such as FairRenew, Bratby Law, Recording Law | Early mover window before 1 January 2027. Keep the existing post updated with SI 2026/1365 commencement. Add a simple "Is your business ready for 1 January 2027?" checklist page |
| Companies House identity | Companies House identity verification searches sit with the accountancy AML cluster | GOV.UK and accountancy firms | Add a section to the accountancy AML guide and blog. Good hook for accountancy outreach |

## 4. On-page SEO: the template for every new page

Use this and the existing site style.

- One H1 that states the answer or the job. Plain words.
- Title tag 55 to 60 characters, including the brand at the end only if it fits.
- Meta description 140 to 155 characters. Say what the page gives and to whom.
- First 100 words answer the question directly. No warm-up.
- A dated check line near the top: "Checked against GOV.UK and ICO guidance on 25 December 2026."
- H2s as questions or actions a buyer would ask.
- One table or checklist that can be printed.
- A source list with real links and access dates.
- A short limits note: general guidance, not legal advice.
- One clear next step, repeated at the top, middle and end: free sample, then pack, or pack directly.
- Internal links: back to the guides index, to one related guide, and to the one matching pack. Two to four links, descriptive anchor text.
- Canonical to the live `https://ukprodigital.github.io/...` URL.
- Open Graph and Twitter tags copied from the existing page template.
- No em dashes, no curly quotes in body copy, no exclamation marks, no stock urgency.

## 5. New free guides published in this job

Two pages were added on 25 December 2026. They are live pages in the repo, written in the existing navy and cream style, and listed in `sitemap.xml` and `guides.html`.

### `guides/ai-policy-template-uk.html`

- Target: "AI policy template UK" and "AI policy template UK free".
- Angle: a free 12-point AI policy checklist and a plain answer to what a UK small business policy must cover. The reader can copy the 12 points for free. The paid pack gives the 20 editable documents, 4 workbooks and provenance.
- Dated facts used, each with a source link: ICO guidance on AI and data protection is under review after the Data (Use and Access) Act 2025; the ICO published final automated decision-making guidance in December 2026 and aims to consult on its AI and ADM code of practice in spring 2027; the UK has no AI-specific statute and uses existing law such as UK GDPR; the ICO data protection fee is £52 for tier 1 micro organisations.
- CTA: free preview on Payhip (`https://payhip.com/b/DFEbB`), the £99 pack (`https://payhip.com/b/PdVWa`), and the signup with the AI sample preselected (`index.html?sample=ai#signup`).
- Internal links: `guides/ai-governance-small-firm.html`, `blog/your-team-is-already-using-ai.html`, `how-we-check-packs.html`.

### `guides/aml-policy-letting-agents.html`

- Target: "AML policy for letting agents" and "AML regulations for letting agents".
- Angle: what HMRC expects in a letting agency AML policy and procedures after the 30 June 2026 changes. Includes a printable checklist and a plain table of what changed.
- Dated facts used, each with a source link: SI 2026/621 in force 30 June 2026; letting agency work in scope at £10,000 a month or more (was €10,000); MLR 2017 regulation 19 requires written policies, controls and procedures; HMRC AMLG2300 and AMLG3300 updated in the 8 July 2026 manual; mandatory EDD for high-risk third countries applies to FATF call-for-action countries only (ACCA, ICAEW, ICAS 2026); HMRC fees £300 application and £400 per premises, small business reduction under £5,000 turnover; records kept 5 years.
- CTA: the Letting Agency Pack (`https://payhip.com/b/05JsH`, £99, one branch, England) and the free letting agent compliance blog. It deliberately does not promise an AML add-on that does not exist yet.
- Internal links: `blog/letting-agent-compliance-checks.html`, `blog/money-laundering-checks-hmrc.html`, `how-we-check-packs.html`.

No free sample option was invented for the letting agent pack, because the existing sample list has no letting agent option. When the Letting Agent AML Add-on is built, add a sample option and a direct CTA.

## 6. Lead magnet page designs

The site has one working email form (MailerLite, form code `DFFWtF`, 6 sample options). The MailerLite Free plan has 3 automation slots, all in use (per the 25 December build record). So do not promise a new long email sequence. Send new lead magnets through the existing sample delivery and welcome automation, or send a one-off campaign.

### Lead magnet 1: The AI Policy 12-Point Check (one page, PDF)

Page route: `free/ai-policy-12-point-check.html` (to build).

Wireframe:
1. H1: "The AI Policy 12-Point Check" (short, printable).
2. Lede: "Use this one-page check before you send an AI policy to a client, insurer or tender panel. It takes ten minutes."
3. The 12 points as checkboxes, grouped in 4 pairs: Scope (who, which tools), Data (what never goes in, client data), Control (human review, incidents), Evidence (training record, review date).
4. "Want the 12 points as a PDF?" Existing signup form with hidden field `lead_magnet=ai-12-point-check`. One email, the PDF link, then the normal welcome series. No new automation needed.
5. "Want the whole set already written?" Link to the AI Governance Pack and free preview.
6. Provenance line: "Checked against ICO guidance and UK GDPR on [date]. General guidance, not legal advice."

Trial rule: build it only if the AI guide starts getting impressions or one sale. The guide itself is the lead magnet until then.

### Lead magnet 2: Letting Agent AML File Check (one page)

Page route: `free/letting-agent-aml-check.html` (to build).

Wireframe:
1. H1: "The Letting Agent AML File Check".
2. Lede: "Take five minutes with your AML file. Tick what you could show HMRC today."
3. 15 checkboxes in HMRC inspection order: risk assessment dated and specific, appointed senior manager and nominated officer, written policies approved by senior management, CDD before the letting starts, £10,000 threshold applied, overseas landlord checks, third-party payer checks, PEP and sanctions record, EDD reasons recorded, SAR procedure and nominated officer, training record, 5-year retention, annual review, register of lets in scope, evidence of changes made.
4. CTA: Letting Agency Pack £99, and the guide.
5. Provenance line with HMRC source links and date.

### Lead magnet 3: The "Is your business ready for 1 January 2027?" subscription check

One page on the existing Subscription Rules Pack. No new form. Link the free Pre-Launch Checklist (`https://payhip.com/b/uz6mU`) and the £49 pack. This is the strongest seasonal offer before 1 January 2027. Push it in the weeks of 26 December and 2 January only if Jamie wants seasonal posts. This job sends nothing.

## 7. Internal linking map

```
Home (index.html)
 ├─ Hero trust band ─────────────► how-we-check-packs.html
 ├─ Samples ─────────────────────► signup (MailerLite)
 ├─ Pack cards ──────────────────► Payhip / Gumroad
 ├─ Free checklists ─────────────► Payhip free
 ├─ Guides index ────────────────► 5 old guides + 2 new guides
 │                                  ├─ ai-policy-template-uk ──► AI Governance Pack, free preview, signup?sample=ai
 │                                  └─ aml-policy-letting-agents ──► Letting Agency Pack, blog posts
 ├─ Blog index ──────────────────► 15 posts ──► matching pack
 └─ Made to order ──────────────► mailto request
```

Next links to add on the next edit:
- `blog/your-team-is-already-using-ai.html` → `guides/ai-policy-template-uk.html`.
- `blog/letting-agent-compliance-checks.html` → `guides/aml-policy-letting-agents.html`.
- `guides/ai-governance-small-firm.html` → `../guides/ai-policy-template-uk.html` is already the same folder, so link `ai-policy-template-uk.html`.
- `guides/executor-tasks-in-order.html` → `../index.html#packs` for the Executor Pack. Check first; it may already link.

## 8. Content calendar for the next 12 weeks

| Week | Page or content | Target query or job | Format | CTA |
| --- | --- | --- | --- | --- |
| 1 | Site changes in this job go live | branded and guide queries | Guides, trust band, sitemap | Samples and packs |
| 2 | "Is your business ready for 1 January 2027?" checklist page | subscription rules 2027 | Free checklist page | Subscription Rules Pack £49 |
| 3 | "AML policy for estate agents: what HMRC checks" | aml policy for estate agents | Guide | AgentComply-style comparison, Letting pack and future add-on |
| 4 | "Executor checklist UK: printable list in order" | executor checklist uk, free executor checklist uk | Guide with printable checklist | Executor Pack £19 |
| 5 | "What to do when someone dies checklist" | what to do when someone dies checklist uk | Guide | Family Pack £19, free sample |
| 6 | "How much does HMRC AML supervision cost in 2026?" | HMRC AML fees | Short guide with fee table | Accountancy AML Pack £99 |
| 7 | "Companies House identity verification: what practices must record" | Companies House identity verification | Guide | Accountancy AML Pack and add-on |
| 8 | "What changed in the Money Laundering Regulations on 30 June 2026" | aml regulations 2026 | Guide with table | Letting and accountancy packs |
| 9 | "How to check an AI policy before you send it" | ai policy checklist | Guide | Free 12-point check, pack |
| 10 | "Funeral director guide: what to give families after a death" | funeral director family guide | Partner page, not SEO-first | Branched sample, partner rate card |
| 11 | "AI policy for accountancy practices: five clauses to add" | AI policy accountancy | Guide | AI Governance Pack, Consultant Licence |
| 12 | Review Search Console queries. Write the 4 pages the data asks for | whatever got impressions | Guides | Matching packs |

## 9. What changed on the site in this job

- Added `guides/ai-policy-template-uk.html`.
- Added `guides/aml-policy-letting-agents.html`.
- Updated `guides.html` to list both, with accurate card copy.
- Updated `index.html`: added a trust band under the hero with links to `how-we-check-packs.html` and the new guides, and added founder, location and social profiles to the Organization JSON-LD.
- Rebuilt `sitemap.xml` with 31 URLs and accurate `lastmod` dates. All URLs exist.

Nothing else was changed. Prices, licences, Payhip links, Gumroad links and the signup form are untouched.

## 10. Sources used in this file

All opened 25 December 2026, unless stated.

- Live site, sitemap, robots.txt and HTTP headers checked with curl on 25 December 2026.
- GitHub API, repo and Pages build status, checked on 25 December 2026.
- Google autocomplete, UK settings, checked on 25 December 2026.
- Atka Legal AI Acceptable Use Policy: https://atkalegal.co.uk/template-library/ai-acceptable-use-policy
- Modern HR AI Policy Template: https://www.modernhr.co.uk/collections/hr-compliance/products/ai-policy-template
- AML Buddy free AML policy templates: https://www.amlbuddy.com/templates
- AgentComply: https://agentcomply.co.uk/
- Accountio: https://accountio.co.uk/templates/aml-compliance
- Legal Eye estate agent AML templates: https://legal-eye.co.uk/estate-agents/estate-agent-policies-and-procedures/estate-agent-policies-procedures
- ICO guidance on AI and data protection: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/
- ICO AI and biometrics strategy update, December 2026: https://ico.org.uk/about-the-ico/our-information/our-strategies-and-plans/artificial-intelligence-and-biometrics-strategy/ai-and-biometrics-strategy-update-december-2026
- ICO data protection fee: https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee
- legislation.gov.uk, SI 2026/621: https://www.legislation.gov.uk/uksi/2026/621/made
- GOV.UK, AMLG2300 letting agent guidance: https://www.gov.uk/hmrc-internal-manuals/anti-money-laundering-guidance-for-supervised-businesses/amlg2300
- GOV.UK, Fees for money laundering supervision: https://www.gov.uk/guidance/money-laundering-regulations-registration-fees
- GOV.UK, Subscription contracts guidance, 10 December 2026: https://www.gov.uk/government/publications/subscription-contracts
- Data (Use and Access) Act 2025: https://www.legislation.gov.uk/ukpga/2025/18
