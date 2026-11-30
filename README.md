# AI Metadata Remover — website release

Static, browser-only image metadata inspection and cleaning site.

## Running
Open `index.html` in a modern browser, or deploy the root folder to a static hosting service. No build step, API key, or database is required.

## Updating GitHub + Vercel
Upload all root files into the existing GitHub repository root, replacing previous files: `index.html`, `app.js`, `styles.css`, `favicon.svg`, `about.html`, `privacy.html`, `terms.html`, `robots.txt`, and this `README.md`. Commit to the branch connected to Vercel.

## Before commercial launch
- Pick your final domain and add a canonical URL, Open Graph image, and sitemap with its actual domain.
- Change the public GitHub support link if you prefer private customer support.
- Review legal pages for the company/operator's actual identity and applicable requirements.
- Add a real privacy/consent system before integrating analytics or ads.
- Test additional JPEG / PNG / WebP metadata samples, Android/iPhone, and different browsers.
- Verify commercial hosting terms (Vercel Hobby may not be suitable).
- No ads, subscriptions, analytics, or payments are configured in this release.

## Limitations
Removes supported file metadata sections; cannot guarantee removal of pixel-level watermarks, all specialized metadata, or AI-detectability. Preserves some image/display-related data.
