# Smash Engineering Website

A static website in plain HTML, CSS and JavaScript. It needs no build step: upload the folder to GitHub and Render publishes it.

## Pages
| Page | Address |
|---|---|
| Home | `/` |
| About | `/about/` |
| Architectural Services | `/architectural-services/` |
| Structural Engineering | `/structural-engineering/` |
| MEP Engineering | `/mep-engineering/` |
| Mechanical / HVAC | `/mechanical-engineering/` |
| Electrical Engineering | `/electrical-engineering/` |
| Plumbing Engineering | `/plumbing-engineering/` |
| PE Stamping & Sealing | `/pe-stamping/` |
| Permit Drawings | `/permit-drawings/` |
| Residential | `/residential/` |
| Commercial | `/commercial/` |
| Service Areas | `/service-areas/` |
| State pages (13) | `/service-areas/<state>/` |
| Guides (list) | `/guides/` |
| Guides (6 articles) | `/guides/<guide-name>/` |
| Glossary | `/glossary/` |
| Privacy Policy | `/privacy-policy/` |
| Page not found | `/404.html` (Render shows it for any address that doesn't exist) |

Each page is a folder that contains an `index.html`, so web addresses stay clean (for example `smash-engineering.com/residential/`).

**Previewing on your computer:** open a terminal in this folder, run `python -m http.server`, then visit http://localhost:8000.

**Shared header and footer:** every page has its own copy of the menu and footer. If you change a menu item, change it in every page's `index.html`, or ask Claude to update them all.

## Files
- `css/style.css`: the readable stylesheet. **Pages load `css/style.min.css`**, a compressed copy.
- `js/main.js`: the readable script (menu, animations, project filters, review slider, contact form, click tracking). **Pages load `js/main.min.js`**, a compressed copy.
- `assets/`: logos, icons, team photos, project drawings and the share image
- `robots.txt` and `sitemap.xml`: help search engines find every page
- `760a5792d6344338a02d0f0ba8cc33ff.txt`: the IndexNow key (see below)

**After editing `style.css` or `main.js`:** copy the edited file over its `.min` twin (for example copy `style.css` and name the copy `style.min.css`). The site works the same with an uncompressed copy; it is only a few kilobytes larger.

## Wording that must stay the same everywhere
- **States:** "40+ states" (header text, FAQs, footer, About, Service Areas, state pages).
- **Reply time:** "within one business day" (FAQs, quote sections, the form's thank-you message in `main.js`).

If either changes, search all files for the old wording and replace every copy, including the `FAQPage` structured data near the top of each page.

## Editing content
All text is written directly in the HTML, so Google and Bing can read it.
- **Licensed states:** on the home page change the tile map (`class="tile on"` means licensed), the "States we serve" list and `areaServed` in the structured data. Change the list on `/service-areas/` too.
- **Team:** the team cards are on the home page **and** on `/about/`. Change both. Each photo also has a description (`alt="..."`) that should match the name and role shown.
- **Projects:** copy an `<article>` block and change the text. Show city and state only, and crop title blocks, seals and names out of drawings.
- **FAQ:** if you change a question or answer, change it in both the visible FAQ and the `FAQPage` structured data at the top of the same page.
- **Dates in `sitemap.xml`:** when you change a page, set that page's `<lastmod>` to the day you changed it.

## Guides
Each guide is one folder in `/guides/`. To add one:
1. Copy an existing guide folder and rename it (lowercase words joined with dashes).
2. Change the title, description, heading, text, questions and the dates. The `Article`, `BreadcrumbList` and `FAQPage` blocks at the top must match the visible text.
3. Add a card for it on `/guides/` and a line in `sitemap.xml`.

Have a licensed architect or engineer on the team read each guide before it is published. The guides state general practice; rules differ by state and city.

## Client reviews
The home page contains a ready-made review slider that is switched off (`hidden`) and holds only bracketed placeholders. To use it, put in real reviews from real clients, in their own words and with their permission, then remove the word `hidden` from the `<section id="reviews">` tag. Invented reviews, and photos of people who are not the reviewer, are prohibited by the FTC's rule on fake reviews and by Google's policies.

## Contact form
Quote requests are emailed to kevin@smash-engineering.com through Web3Forms (web3forms.com). The access key is already in `index.html`. The free plan allows 250 submissions a month. Each request arrives as an email with all the fields; click Reply to answer the client.

## Google Analytics
- Every page loads Google Analytics 4 (Measurement ID `G-515WNG4JTL`) shortly after the page has finished loading.
- Events the site sends:

| Event | When | Details sent |
|---|---|---|
| `generate_lead` | a quote request is sent successfully | `project_state`, `service_needed` |
| `quote_button_click` | someone clicks a button or link that leads to the quote form | `link_text`, `link_location` |
| `email_click` | someone clicks the email address | `link_location` |
| `profile_click` | someone clicks the LinkedIn, Houzz or Archinect icon | `profile`, `link_location` |

  `link_location` is where on the page the click happened: `header`, `hero`, `sidebar`, `cta_band`, `footer`, or the name of the section. No names, emails or project details are sent.
- In Google Analytics, go to Admin → Events and mark `generate_lead` as a key event to count quote requests as conversions. New events can take up to a day to appear in the reports; Realtime shows them within a minute.
- The Privacy Policy page (`/privacy-policy/`) explains the analytics and form handling.

## After every upload
1. Wait for Render to finish deploying, then open the changed pages once to check them.
2. Notify Bing with IndexNow (the PowerShell command you used before, or open this link):
   https://api.indexnow.org/indexnow?url=https://smash-engineering.com/&key=760a5792d6344338a02d0f0ba8cc33ff
3. In Google Search Console, use URL Inspection → Request indexing for new or heavily changed pages. The sitemap does not need to be submitted again; Google re-reads it on its own.
