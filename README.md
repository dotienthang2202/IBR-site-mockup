# IBR website, Version 2 mock-up

Plain HTML, CSS and JavaScript. There is nothing to install or build. Open `index.html` to view it on your computer.

## Put it online with GitHub Pages

1. On GitHub, create a new repository. On the free plan it must be public for Pages to work.
2. Choose **Add file > Upload files** and drag in everything inside this folder, including the `assets` folder. `index.html` must sit at the top level of the repository.
3. Select **Commit changes**.
4. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then the branch `main` and the folder `/ (root)`, and select **Save**.
5. After a few minutes, the same page shows the address of your site.

Anyone with the address can open the site, even though it is hidden from search engines.

## What is where

- `*.html`: one file per page. The header, menu and footer are repeated in each file.
- `assets/css/site.css`: shared styles and the phone layout.
- `assets/js/site.js`: menus, sliders and the advisory form.
- `assets/img`: pictures.

## Before it replaces the real site

- Every page has a `noindex` line that keeps it out of search engines. Delete that line from each page.
- The advisory form opens an email to vnckd@ueh.edu.vn in the visitor's own email app. To collect requests online, connect it to a form service.
- News articles and side-menu pages that are not in this folder link to https://ibr.ueh.edu.vn/english/.
- The Poppins font loads from Google Fonts.
