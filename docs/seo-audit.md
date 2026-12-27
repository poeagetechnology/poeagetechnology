# Technical SEO audit: previous website

Checked on 28 December 2026 at https://www.poeagetechnology.com/.

| Problem found | Why it matters | In the new website |
|---|---|---|
| The canonical tag on the page points to `https://www.poeage.com` | Tells Google that a different domain is the real one, which can keep this website out of results | Each page names its own address |
| The HTML contains no text, only an empty container filled by JavaScript | Google has to render it later, and many AI crawlers see nothing | All 60 pages contain their full text in the HTML |
| `robots.txt` and `sitemap.xml` return the homepage HTML | Search engines receive no valid instructions or page list | Real files, generated at each build |
| The served HTML has one title and description for every address | Pages compete with each other and look identical | Unique title, description and main heading on every page, checked by `npm test` |
| Unknown addresses return "200 OK" | Creates endless low-quality pages in the index | Proper 404 page |
| Structured data lists placeholder profiles (`facebook.com/yourpage`) | Confuses Google about who the company is | Real profiles, address, founder and founding year |
| The domain without `www` uses a temporary redirect (307) | Weaker signal than a permanent one | Change in Vercel, see the launch checklist |
| Legal text contains "[Insert Registered Office Address]" | Looks unfinished to customers | Rewritten; needs legal review |
| Short addresses such as `/ai`, `/digi`, `/soft` | Give no information to people or search engines | Descriptive addresses, with permanent redirects from the old ones |

## Priorities for the first six months

1. Get the new pages indexed and watch Search Console for errors.
2. Complete the Google Business Profile. It is likely to bring local enquiries sooner than page rankings will.
3. Publish two verified case studies. Evidence is the biggest gap on the site now.
4. Add product screenshots and the rest of the confirmed products.
5. Publish two articles a month from questions customers actually ask.

The keywords in the brief have not been checked for search volume. Do that in Google Keyword Planner before writing more pages. No position on Google or in AI answers can be guaranteed.
