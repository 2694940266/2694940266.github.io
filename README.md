# Zijie Yu (于子杰)

[Academic homepage](https://2694940266.github.io/) · [Research](https://2694940266.github.io/#research) · [CV](https://2694940266.github.io/assets/Zijie-Yu-CV.pdf)

I am an undergraduate at Shanghai University of Finance and Economics. My main research interests are Information Systems, digital platforms, and technology adoption.

This repository contains the source of my personal website. GitHub Pages serves it directly from the root of `main`. HTML holds all the content. CSS controls layout and printing. A small script highlights the current navigation link. No build, package installation, external fonts, analytics or paid services are required.

## Preview

Double-click `index.html` or start a local server from the repository root.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [the local site](http://127.0.0.1:8000/) and stop the server with Ctrl+C. Test both a narrow phone window and a laptop window. Check the Home and Research anchors, both CV links, and the email address.

## Update the site

For a text-only change, edit [index.html on GitHub](https://github.com/2694940266/2694940266.github.io/edit/main/index.html) and commit to `main`. For multiple changes, work on a local copy.

```sh
git clone https://github.com/2694940266/2694940266.github.io.git
cd 2694940266.github.io
git pull --ff-only
# Edit, preview and regenerate the PDF if its content changed.
git add index.html assets/Zijie-Yu-CV.pdf
git diff --cached --stat
git commit -m "Update research experience and CV"
git push origin main
```

For an existing clone, start with `git pull --ff-only` in that folder. Stage only the public files you changed. Review the staged changes before pushing. The repository, its commit history and its downloadable files are public.

| File | Purpose |
| --- | --- |
| `index.html` | Biography, contact links, research, education, industry, page metadata and Person structured data |
| `assets/site.css` | Colors, type, navigation, columns and mobile breakpoints |
| `assets/cv.css` | A4 print layout, section order and CV-specific spacing |
| `assets/Zijie-Yu-CV.pdf` | Public CV opened by the navigation and downloaded from the profile column |
| `assets/navigation.js` | Current-section indicator. All links work without it. |
| `assets/shanghai.webp`, `assets/monogram.svg` | Shanghai illustration and browser icon |
| `robots.txt`, `sitemap.xml` | Search engine discovery |
| `.nojekyll` | Serves the static files without Jekyll processing |

### Content

- **Biography** — Edit `#about`, the affiliation and job title in the sidebar. Update the description, social preview, structured data and this introduction when the affiliation changes.
- **Research** — Edit the five interests in `#research` and methods in `#methods`. Duplicate an `article` inside `#experience` to add a position. Use a unique ID and keep `#hku` and `#sjtu` in sync with the links in the biography.
- **Papers** — Add a new `article` to `#independent`. Include a title, author list, accurate status and an authorized public paper or DOI link when available. A new navigation item is optional. Keep unpublished designs, datasets and findings out of public files.
- **Education** — Duplicate an `article` in `#education`. Change expected dates only when enrollment or graduation is confirmed. Keep the degree name distinct from the start date.
- **Experience** — Each employer and internship in `#industry` is a `dt` and `dd` pair. Keep descriptions brief and omit internal work.
- **Contact** — Update both the `mailto:` target and visible text of `.email`. Add verified LinkedIn, ORCID or Google Scholar links in `address`. For example, replace `PUBLIC_PROFILE_URL` with the actual profile URL before adding `<a href="PUBLIC_PROFILE_URL" rel="me">LinkedIn</a>`. Add the same personal profile URL to `sameAs` in the JSON-LD. Leave missing accounts out.
- **Footer** — Update the copyright year when revising the page.

### Portrait

Save a web-sized photo with location metadata removed as `assets/portrait.webp`. Replace both the image and the initials inside `.portrait` with the following element. Adjust the dimensions to the source image and use the actual extension if it is a JPEG.

```html
<img src="assets/portrait.webp" alt="Zijie Yu" width="800" height="800" fetchpriority="high">
```

Stage the new image with `git add assets/portrait.webp index.html`. The Shanghai illustration remains the social preview unless the `og:image` and `og:image:alt` values also change.

### CV

The website's print stylesheet turns the same HTML into a CV. The downloadable PDF is a snapshot, so refresh it when the content changes.

1. Open the local page in Chrome or Edge, press Ctrl+P or Cmd+P and choose **Save as PDF**.
2. Choose A4 portrait, default margins and 100% scale. Turn off browser headers and footers. Inspect the preview, especially Chinese characters, page breaks and contact details.
3. Save as `assets/Zijie-Yu-CV.pdf`, open the saved copy and verify the links. Commit the HTML and PDF together. An independently prepared public CV can replace this file under the same name.

When adding an entire section, set its print order in `assets/cv.css` or hide it there. If the interests change, review line breaks in the print version. The printed and online versions may differ in length.

## Deploy or restore GitHub Pages

1. Use a public repository named `USERNAME.github.io` under the target GitHub account. For this site the repository is [2694940266/2694940266.github.io](https://github.com/2694940266/2694940266.github.io).
2. Push the site files directly to the root of `main`. Include `index.html`, `.nojekyll`, the `assets` directory, `robots.txt` and `sitemap.xml`. Avoid an extra enclosing folder.
3. Open [Settings → Pages](https://github.com/2694940266/2694940266.github.io/settings/pages). Select **Deploy from a branch**, choose **main** and **/ (root)**, then save. Use HTTPS. A custom domain is optional.
4. Review [Actions](https://github.com/2694940266/2694940266.github.io/actions) for the Pages deployment. After it succeeds, check the homepage and PDF in a private browser window. Every push to `main` updates the site.
5. If the site returns 404, check the repository name, the publishing source, the case of filenames and the deployment log. If an update looks stale, confirm the latest deployed commit and hard-refresh. To undo an unwanted published change, revert its commit and push the revert.

See the [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart) and [publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Search and sharing

The page uses semantic HTML, a canonical URL, Open Graph tags, ProfilePage and Person structured data, a [sitemap](https://2694940266.github.io/sitemap.xml) and [robots.txt](https://2694940266.github.io/robots.txt). The sections share a single page URL. Add only distinct public pages to the sitemap. If moving the site, replace the old domain in the HTML, robots file, sitemap, public PDF and README.

Optionally verify the HTTPS URL-prefix property in [Google Search Console](https://search.google.com/search-console/) and submit `sitemap.xml`. A sitemap helps crawlers discover URLs. Search engines decide whether and when to index them.
