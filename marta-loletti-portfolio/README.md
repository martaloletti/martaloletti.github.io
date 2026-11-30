# Marta Loletti — Personal Portfolio

A static, responsive personal portfolio built with plain HTML, CSS and JavaScript. No build step, framework, database or paid hosting is required.

## Preview locally

Open `index.html` in a browser. For the best experience, run a small local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish for free with GitHub Pages

1. Create a **public** GitHub repository named `YOUR-USERNAME.github.io`. With GitHub Free, GitHub Pages is available for public repositories; private-repository Pages requires an eligible paid plan. (Official docs: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
2. Upload the contents of this folder, keeping the directory structure intact.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. GitHub Pages will publish the site at `https://YOUR-USERNAME.github.io/` (or the matching project URL).

## Updating content

- Main text, timeline, publications and links: edit `index.html`.
- Colors, typography, spacing and responsive behavior: edit `style.css` (CSS variables are at the top).
- Project pop-up copy and filtering: edit `projectDetails` in `script.js`.
- Profile image: replace `assets/profile.jpg` with a new image using the same filename.
- Project visuals: replace the SVG files in `assets/projects/` or update their paths in `index.html`.
- CV: replace `documents/marta-loletti-cv.pdf` with an updated public version, keeping the same filename.
- JPhD event photos: add the chosen images under `assets/` and update the JPhD card in `index.html`.

## Privacy note

The included PDF is a public-facing CV generated from the supplied June 2026 CV. It intentionally omits the private street address, date of birth and personal phone numbers. The portfolio only displays the supplied professional email, LinkedIn and public research-profile links. Review all information before publishing.

## Publication links checked for this build

- GeO2, *Advanced Functional Materials* (2026): https://doi.org/10.1002/adfm.76723
- TMD four-phonon preprint (2026): https://arxiv.org/abs/2609.17270
- MoS2/TiO2, *Solar RRL* (2026): https://doi.org/10.1002/solr.70483
- CrSBr, *Advanced Physics Research* (2026): https://doi.org/10.1002/apxr.70123
- CaTiO3, *European Physical Journal B* (2025): https://doi.org/10.1140/epjb/s10051-025-00918-1

The Google Scholar profile is linked in the site but Google may rate-limit automated access to the profile. Check it periodically and update the publication list if new records appear.
