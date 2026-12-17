# Smash Engineering Website

A one-page website in plain HTML, CSS and JavaScript. It needs no build step. To preview it, double-click `index.html`.

## Files
- `index.html`: all page text, SEO tags and structured data
- `css/style.css`: styling (brand colors: navy `#0f1f3a`, orange `#ff5a1f`)
- `js/main.js`: menu, animations, project filters and the contact form
- `assets/`: logos, favicon, app icon and `og-image.png` (the preview image shown when the link is shared)
- `robots.txt` and `sitemap.xml`: files that help search engines find and read the site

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
1. The site address is set to `https://smash-engineering.onrender.com/`. If you buy a custom domain later, replace it everywhere in `index.html`, `robots.txt` and `sitemap.xml`.
2. Replace the placeholder stats, team names and project details with real ones, both in the page and in the structured data.
3. Add real project photos with descriptive `alt` text, for example `alt="Structural steel framing for warehouse expansion in Columbus, Ohio"`.
4. Use HTTPS. Most hosts provide it for free.
5. Add your site to **Google Search Console** (search.google.com/search-console) and **Bing Webmaster Tools** (bing.com/webmasters). Paste their verification codes into the commented lines in `<head>`, then submit `sitemap.xml` in both tools.
6. Create a **Google Business Profile** and a **Bing Places** listing with the same name, address and phone number as the website.
7. Test the page with Google's Rich Results Test (search.google.com/test/rich-results) and PageSpeed Insights (pagespeed.web.dev).

## Contact form (sends to kevinjameskenyon@gmail.com)
Quote requests are emailed through Web3Forms (web3forms.com). The free plan allows 250 submissions a month and needs no account.
1. Go to web3forms.com, enter kevinjameskenyon@gmail.com under "Create your Access Key", and submit.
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

https://api.indexnow.org/indexnow?url=https://smash-engineering.onrender.com/&key=760a5792d6344338a02d0f0ba8cc33ff

A blank page or "200/202" means Bing (and Yandex) received the notice.
