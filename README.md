# InterviewX React demo

Interview practice studio built with React 18, Tailwind CSS 3 and Lucide React icons. The existing responsive design, Thai / English content, themes, practice flow, profile, history, and saved drafts are preserved.

## Run locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173. Changes to React components and styles rebuild automatically; refresh the browser to see them. Restart the server after changing the HTML template or font license file. Tailwind scans JSX files during builds and development rebuilds. All generated styles and icons are bundled locally; no CDN is required.

## Production build

```sh
npm run build
```

Deploy the `dist/` directory to a static host, or open `dist/index.html` directly. The generated JavaScript, CSS and embedded fonts work without a network connection. The root `index.html` is a build template; use the development server or the built page to view the application.

## GitHub Pages deployment

The workflow `.github/workflows/deploy-pages.yml` installs locked dependencies with `npm ci`, runs tests, builds the application and deploys `dist/` after a push to `main`. Pull requests targeting `main` run tests and builds without publishing. You can also run the workflow manually from the Actions tab on `main`.

1. Push this project, including `package-lock.json` and `.github/workflows/deploy-pages.yml`, to a GitHub repository with a `main` branch.
2. In the repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Push to `main`, or open **Actions → Deploy React to GitHub Pages → Run workflow** and select `main`.
4. Open the site URL from the successful deployment in the Actions run or Settings → Pages.

The HTML uses relative `./assets/` paths, so both `https://OWNER.github.io/REPOSITORY/` and a root Pages site work without changing a base URL. Navigation stays in React state, so no server route fallback is required. Deployment uses GitHub's built-in token; no personal access token or additional secret is needed. If your deployment branch has another name, replace `main` in both triggers and job/step conditions in the workflow.

Reference: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Source files

- `src/main.jsx`: React mounting and stylesheet import.
- `src/App.jsx`: application state and page selection.
- `src/pages/`: Home, Practice, Session, Busy, Review, Result, History and Account screens.
- `src/components/`: header, confirmation dialog, category and answer cards, interview list, progress steps, practice statistics and empty states.
- `src/context/InterviewContext.jsx`: shared application state and actions.
- `src/Art.jsx`: animated artwork.
- `src/content.js`: Thai and English interface content.
- `src/styles.css`: Tailwind layers, reusable component recipes, theme tokens and animation effects.
- `tailwind.config.cjs`: content scanning and semantic theme colors.
- `src/components/Icons.jsx`: named Lucide imports and shared icon mapping.
- `src/styles/fonts.css`: embedded fonts.
- `src/licenses.html`: font attribution and licenses, included in the built HTML.
- `build.cjs`: esbuild production build and local development server, with Tailwind and Autoprefixer processed through PostCSS.

Language, theme, profile, history and draft data use the existing `ix-demo-v1` local storage key. Scores and feedback are demo examples.

## Validation

`npm run build` checks that the React application bundles successfully. `npm test` renders all eight screens in Thai and English, in both themes, plus empty and filtered history (40 cases). These rendering checks do not verify browser interactions, canvas animation, dialog focus or visual appearance. The legacy `tests/localization.py` script targets global functions from the previous standalone implementation and must be migrated to browser interactions before it can validate React. It is not a passing React regression suite.

## Dependency installation in restricted environments

This migration adds `tailwindcss`, `postcss`, `autoprefixer` and `lucide-react`. Run `npm ci` to install the locked dependencies before starting, building or testing. The local test suite and production build pass; the GitHub Actions deployment must be run in your repository after enabling Pages.
