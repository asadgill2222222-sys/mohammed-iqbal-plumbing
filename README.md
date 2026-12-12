# Mohammed Iqbal Plumbing & Sanitary Repairs

Static website for plumbing and sanitary repairs, electrical work and water pumps in Al Rawda 3, Ajman.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Services | `services.html` |
| Plumbing & sanitary repairs | `services/plumbing-sanitary.html` |
| Electrical work | `services/electrical-work.html` |
| Water pumps | `services/water-pumps.html` |
| How a job works | `how-a-job-works.html` |
| Describe the problem | `describe-the-problem.html` |
| Job notes | `job-notes.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Deploy on Vercel

Import the repository root with the **Other** framework preset. Leave the install and build commands empty. Set the output directory to `.`. The site runs directly from the static files. Vercel serves `404.html` at missing URLs. The error page requests `noindex` and is excluded from the sitemap.

The current origin is `https://mohammed-iqbal-plumbing.vercel.app`. To switch domains, run this command from the repository root with the new origin, then redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script accepts an HTTP or HTTPS origin without a path, query or fragment. It updates canonical and social URLs in the HTML, `sitemap.xml`, `robots.txt` and this README. Repeating the command with the current origin leaves the files untouched. Internal links keep their relative paths and `.html` extensions.

## Mobile loading

- Photos use responsive WebP variants with `srcset`, `sizes`, `width`, `height` and descriptive alt text. Each photo hero and its matching preload use `fetchpriority="high"`. Images below it use `loading="lazy"` and `decoding="async"`.
- The single stylesheet, `site.css`, uses self-hosted WOFF2 fonts with `font-display: swap`. Each page preloads the display and body fonts used above the fold. Home also preloads the Arabic subset. Contact preloads it on phone screens tall enough to show the Arabic name below the hero.
- The browser defers `site.js`. The 1200×630 JPEG in `images/whatsapp-preview.jpg` is the sharing preview.

## Local checks

With Node.js, Chrome, the shared QA dependencies, Hallmark and Python 3 with Pillow and NumPy available, run the following from the repository root.

```sh
node qa/sloplint.mjs
node qa/check.mjs
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
python3 qa/contrast.py
node qa/lh.mjs
```

The scripts start and stop local servers as needed. The mobile Lighthouse summary covers the 11 content pages and includes cumulative layout shift. Repeat the mobile checks on the deployed domain before launch.

## Contact and images

The owner still needs to confirm the WhatsApp number **055 838 6461**. The Google rating was not read live, so the closing section links to “Read our reviews on Google” without showing a star rating.

The photographs are **Style inspiration**. They illustrate fittings and repair scenarios and do not document the client’s work.
