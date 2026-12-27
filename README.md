# Portfolio

My personal website: <https://ismaeldlg.github.io>

Built with React and Tailwind CSS, and deployed to GitHub Pages with GitHub Actions.

## Run it locally

```bash
npm install
npm start
```

The site opens at <http://localhost:3000>. Run the tests with `npm test` and create a production build with `npm run build`.

## Where things are

- `src/features/projects/projects.js`: featured projects
- `src/features/experience/timeline.js`: work experience and education
- `src/features/hero/index.js`: introduction and main links
- `src/components/links.js`: email, GitHub, LinkedIn and CV
- `public/Ismael_de_la_Gracia_Cobos_CV.pdf`: the CV that visitors download
- `tailwind.config.js`: colors and fonts

## Deployment

Every push to the `prod` branch runs the tests, builds the site and publishes it.
