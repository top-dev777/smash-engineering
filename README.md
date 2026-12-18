# Smash Engineering Website

A one-page website in plain HTML, CSS and JavaScript. It needs no build step. To preview it, double-click `index.html`.

## Pages
| Page | Address |
|---|---|
| Home | `/` |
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
| Glossary | `/glossary/` |

Each page is a folder that contains an `index.html`, so web addresses stay clean (for example `smash-engineering.com/residential/`).

**Previewing on your computer:** links between pages open folders rather than pages when you double-click files. To preview the full site locally, open a terminal in this folder and run `python -m http.server`, then visit http://localhost:8000. On Render everything works automatically.

**Shared header and footer:** every page has its own copy of the menu and footer. If you change a menu item, change it in every page's `index.html`, or ask Claude to update them all.

## Files
- `css/style.css`: styling for all pages
- `js/main.js`: menu, animations, project filters and the contact form
- `assets/`: logos, icons, team photos, project images and the share image
- `robots.txt` and `sitemap.xml`: help search engines find every page

## Editing content
All text is written directly in `index.html`, so Google and Bing can read it:
- **Licensed states:** change three places together:
  1. The tile map (`class="tile on"` means licensed).
  2. The "States we serve" list.
  3. `areaServed` in the structured data at the top of the file.

  Also update the number in "licensed in 43 states" and in the FAQ answer.
- **Projects / team:** copy an `<article>` block and change the text. To add photos, see the comments in the HTML.
- **FAQ:** if you change a question or answer, change it in both the FAQ section and the `FAQPage` structured data at the top.

## SEO checklist before launch
1. The site address is `https://smash-engineering.com/` (domain registered at Namecheap, hosted on Render). The old `smash-engineering.onrender.com` address still works; every page tells search engines that the `.com` address is the main one.
2. Replace the placeholder stats, team names and project details with real ones, both in the page and in the structured data.
3. Add real project photos with descriptive `alt` text, for example `alt="Structural steel framing for warehouse expansion in Columbus, Ohio"`.
4. Use HTTPS. Most hosts provide it for free.
5. Add your site to **Google Search Console** (search.google.com/search-console) and **Bing Webmaster Tools** (bing.com/webmasters). Paste their verification codes into the commented lines in `<head>`, then submit `sitemap.xml` in both tools.
6. Create a **Google Business Profile** and a **Bing Places** listing with the same name, address and phone number as the website.
7. Test the page with Google's Rich Results Test (search.google.com/test/rich-results) and PageSpeed Insights (pagespeed.web.dev).

## Contact form
Quote requests are emailed through Web3Forms (web3forms.com). The free plan allows 250 submissions a month and needs no account.
1. Go to web3forms.com, enter the email address that should receive quote requests (for example kevin@smash-engineering.com) under "Create your Access Key", and submit.
2. Copy the access key from the email Web3Forms sends you.
3. In `index.html`, find `YOUR_WEB3FORMS_ACCESS_KEY` and replace it with your key. The key is safe to be public.
4. Upload the updated `index.html` to GitHub. Render redeploys automatically.

Each quote request arrives as an email with all the fields. Click Reply to answer the client directly.

## Team photos
Headshots are in `assets/team/`, cropped to 320×320 WebP. To add or replace a person:
1. Put a square photo in `assets/team/`, for example `sarah.webp`.
2. In `index.html`, copy a team `<article>` block and change the photo, name, role and license line.

## Notify Bing instantly (IndexNow)
The file `760a5792d6344338a02d0f0ba8cc33ff.txt` proves you own the site. After every update you upload, open this link once in your browser:

https://api.indexnow.org/indexnow?url=https://smash-engineering.com/&key=760a5792d6344338a02d0f0ba8cc33ff

A blank page or "200/202" means Bing (and Yandex) received the notice. To notify Bing about a specific page, replace the address after `url=` with that page's address.

## Google Analytics
- Every page loads Google Analytics 4 directly (Measurement ID `G-515WNG4JTL`), with no Tag Manager.
- When a quote request is sent successfully, the site sends a `generate_lead` event with `project_state` and `service_needed`. No names, emails or project details are sent.
- In Google Analytics, go to Admin → Events and mark `generate_lead` as a key event to count quote requests as conversions.
- The Privacy Policy page (`/privacy-policy/`) explains the analytics and form handling.
