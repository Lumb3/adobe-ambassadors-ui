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

Add staff entries to the `board` array in `src/siteData.js`. Give each entry a unique `id` and add its name, role, and major. For portraits, put the image in `public/assets/images/` and set the member’s `photo` to the corresponding `/assets/images/` URL. Use a centered head-and-shoulders portrait with room around the face. The layout cycles portrait treatments for new entries and uses initials until a portrait is available.

Add entries to the `projects` array in `src/siteData.js` to expand the gallery. Set each image’s native `width` and `height` and write descriptive `alt` text. Set `featured: true` on the project that should lead. The homepage shows up to five pieces and opens the archive when more are available. For video, add a `video` URL, use `image` for the poster, and provide a WebVTT URL under `captions` when the video includes dialogue or meaningful audio.

## Hero photography

The Photoshop artwork combines two public-domain Utah landscapes. The Lightroom artwork uses a public-domain fall photograph.

- Delicate Arch at sunset by Abastias. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SunsetDelicateArch.JPG)
- The Milky Way over Buck Canyon by Rhodes Smartt, National Park Service. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Buck_Canyon_Milky_Way_(51395812634).jpg)
- Fall colors at Box Creek by John Zapell, U.S. Forest Service. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fall_colors_at_Box_Creek_(11737646204).jpg)
