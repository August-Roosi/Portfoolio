# August Roosi: portfoolio

Personal portfolio at https://portfoolio.augustroosi.ee. React, TypeScript and Vite.

The default view is a centered canvas: drag the background to pan, drag individual cards to rearrange them, and click a card for details. Zoom with the controls or Ctrl/Command + scroll. Arrow keys pan; +/− zoom; Home returns to the overview. A list view provides the same content without spatial navigation.

- `npm run dev`: development server
- `npm test`: canvas geometry checks (Node 22.6+)
- `npm run build`: production build, including the GitHub Pages fallback
- `npm run preview`: preview the production build

Project and personal content: `src/content.ts`. Canvas coordinates and zoom: `src/canvas.ts`. Existing personal source images remain in `src/assets/`; the page uses optimized copies in `public/photos/`.
