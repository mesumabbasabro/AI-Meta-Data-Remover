# AI Metadata Remover — website + blog CMS

This package includes the **existing working image metadata tool** plus a new responsive blog and Pages CMS setup. The original `app.js` metadata engine is not edited.

## Important: GitHub / Vercel setup

1. **Keep a backup** of your currently working GitHub version (you can restore a previous GitHub commit).
2. Unzip this package. Upload **all files and folders INSIDE** `ai-metadata-remover-with-blog` into the **root** of your existing GitHub repository on the `main` branch. Hidden files `.pages.yml` and `.gitignore` are important. Do not upload the outer folder as a folder.
3. In Vercel > Project > Settings > Build and Deployment, ensure framework is **Other** (or let Vercel detect Eleventy), Build Command = `npm run build`, Output Directory = `_site`, Install Command = `npm install` if a custom value is needed. `vercel.json` also declares build and output paths. A GitHub commit triggers deployment.
4. After deployment test `/`, `/blog/`, both blog articles, `/privacy.html`, and the full metadata scan/clean/download journey on Android and desktop.
5. Open https://app.pagescms.org and sign in with GitHub. Authorize the Pages CMS GitHub app for this repository. Open the repository and choose **Blog Articles**. Edit the starter articles, create a new post, add a featured image if wanted, then Save. Pages CMS commits to GitHub, Vercel redeploys, and the post appears on `/blog/`.

## How publishing works

- The CMS edits Markdown files in `content/posts/` and puts uploads in `public/uploads/`.
- Eleventy generates `/blog/` and `/blog/article-name/` during Vercel builds.
- The main metadata-remover app is copied to the deployed site unchanged.
- Each new post's filename is based on its article title. Choose a final, concise title before publishing to avoid broken old URLs.
- Publishing depends on successful GitHub and Vercel deployments. Pages CMS does not itself generate website pages.

## Costs

No AI API or content database is required. Pages CMS has a free option; your host plan and limits still apply. Vercel Hobby has commercial-use restrictions: upgrade or use a hosting service appropriate for your ad-supported business before monetizing.

## Run locally if a developer wants to test

`npm install`
`npm run build`
`npm run dev`

Note: opening `index.html` locally shows the original tool, but the blog's Nunjucks/Markdown pages require the build command.

## SEO and editorial

- Keep the brand and homepage focused on image metadata removal.
- Two original starter articles are included. Review their wording and date before public launch.
- Once your final domain is chosen, add canonical tags, a sitemap, social preview URLs and verify Search Console.
- Only publish accurate articles that address genuine user questions. Keep the core tool page prominent.
