# Eugenia Mawuenya Akpo — personal portfolio

A dependency-free, responsive static website, hosted on GitHub Pages. All files are editable and owned/controlled by the repository owner. No framework, external fonts, analytics, build tools, package installation or paid services are required.

## Publish from GitHub

1. Create the public repository `mawueugiioenya.github.io` under your GitHub account (`MawueugiioEnya`). If it already exists, use it; do not overwrite unrelated work.
2. Extract this ZIP locally. Upload the **contents** of the extracted folder, not the enclosing folder, to the repository root. Include `.nojekyll` (use Git/VS Code if your browser hides dotfiles). `index.html` must be at the root.
3. Commit to `main`. In repository **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. Once GitHub reports a successful deployment, visit https://mawueugiioenya.github.io/ .

### Alternative: Git in VS Code / PowerShell

Clone the repository first, copy the extracted files into the cloned folder (not into a subfolder), and open that folder in VS Code. Inspect the changes before committing:

```sh
git status
git add .
git commit -m "Add initial personal portfolio"
git push origin main
```

## Preview locally

From the website folder, run `python -m http.server 8000` (or `py -m http.server 8000` on Windows). Open http://localhost:8000/ . Stop the server with Ctrl+C. No generated build directory is needed.

## Upload photos or project illustrations later

1. Save your own approved images in `assets/images/`. WebP or JPEG is recommended, approximately 1200 pixels wide and ideally below 300 KB per image. Do not upload sensitive or unapproved clinical imagery.
2. Open `assets/js/media.js`. For example, change `portrait: { src: '', alt: 'Eugenia Mawuenya Akpo' }` to `portrait: { src: 'assets/images/profile.webp', alt: 'Eugenia Mawuenya Akpo' }`.
3. Update other entries similarly. Use accurate alt text describing the actual image. Save and preview. Commit and push when satisfied.

The abstract illustrations are original inline SVG, not photographs or experimental results. They stay visible until an image successfully loads.

## Update CV and contact information

- Upload a public, redacted CV to `assets/documents/cv.pdf`. Do not include your personal telephone number or information you do not wish to publish.
- In `assets/js/media.js`, set `cv: 'assets/documents/cv.pdf'`. The download links will appear automatically.
- Optionally set `email: 'your-public-professional-email@example.com'` with a real address you approve. The email link will appear automatically.
- The initial version intentionally contains neither a CV PDF nor an email address. LinkedIn is available for contact.

## Edit content and design

| File | Purpose |
| --- | --- |
| `index.html` | Biography, research, education, experience, teaching, publication link and navigation |
| `assets/css/site.css` | Colours, typography, spacing, responsive layouts and dark theme |
| `assets/js/media.js` | Optional images, CV and email |
| `assets/js/site.js` | Theme switch, mobile navigation and media loading |
| `assets/js/theme.js` | Initial theme preference |
| `assets/favicon.svg` | Browser icon |

To add a publication, edit the publications section in `index.html` and add verified citation and DOI links. The site links to Google Scholar rather than inventing a bibliography. To add a project, duplicate an existing `<article class="project">` and change its text; if adding a photograph, use a unique `data-media` value and matching entry in `media.js`. To change colours, edit the CSS variables at the start of `site.css`.

## Pre-publication checklist

- Review the first-person biography and dates, project descriptions and institutional affiliations.
- Only publish approved research descriptions and images. No dataset listing or link is included.
- Verify publication details before adding them; no metrics or unverified citations are included.
- Keep private files out of the public repository, including Git history.
- Test on desktop and mobile, check links and review your Git diff.

This package contains no third-party assets or runtime dependencies. No licence is assigned to your personal content or code; you may choose one if desired. GitHub Pages makes the website and public repository accessible to others. Nothing is published until you deploy it yourself.
