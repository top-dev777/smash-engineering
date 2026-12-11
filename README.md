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
Quote requests are emailed through FormSubmit (formsubmit.co), a free service for static websites. No account is needed.
1. Open the live site and send one test message from the form.
2. FormSubmit sends an **activation email** to kevinjameskenyon@gmail.com. Click **Activate Form** in it. Check your Spam folder if it doesn't arrive.
3. From then on, every quote request arrives as an email with all the fields in a table. Click Reply to answer the client directly.

Optional: the activation email also gives you a random alias string. If you replace the email address in `RECIPIENT` (in `js/main.js`) with that alias, your email address won't appear in the site's code.

To change the receiving address, edit `RECIPIENT` in `js/main.js` and the `action` address of the form in `index.html`.

## Team photos
The team avatars are illustrations (public-domain "Notionists" style), used as placeholders. To use a real headshot, put a square photo in `assets/team/` (for example `kevin-kenyon.jpg`) and change that member's `<img src="...">` in `index.html`.
