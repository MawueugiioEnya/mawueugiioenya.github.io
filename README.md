# Eugenia Mawuenya Akpo — Portfolio v2

Dependency-free static website. GitHub Pages publishes main/root.

## Preview
From repository root: `python -m http.server 8000`, then open http://localhost:8000. Stop with Ctrl+C.

## Editing
Edit the relevant JSON file in content/ for biography, experience, education, projects, selected publications, teaching, interests, skills and engagement. JSON is loaded when the site is served over HTTP. Static HTML is a fallback; update index.html and the corresponding project page for matching no-JavaScript and search-engine content. Existing project slugs are fixed; adding a new project requires a new card and page.

Images: place approved WebP files in assets/images and set src and alt in assets/js/media.js. CV: place a redacted public PDF in assets/documents and set cv in media.js. No private contact information or unapproved research files should be committed to any branch of this public repository.

## Deployment
Preview on development. Run git status, git diff, git add ., git commit -m "Refine portfolio v2", git push. Merge to main only after reviewing.

Publications are selected, not exhaustive. The 2026 entry links to the publisher's volume contents.
