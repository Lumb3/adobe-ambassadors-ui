# U of U Adobe Ambassadors

This project uses React with JavaScript and Vite. Use Node.js 20.19+ on the 20.x line or 22.12+.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with Oxlint. |
| `npm run build` | Write the production site to `dist/`. |
| `npm run preview` | Serve the production build locally. Run the build first. |

`index.html` is Vite’s HTML entry point. `src/main.jsx` mounts React and `src/App.jsx` assembles the site’s sections. Edit sample events, student work, and board members in `src/siteData.js`. The registration and project submission previews keep their state in the current page. The application, promotion, and feedback links go to the forms listed in the project brief.
