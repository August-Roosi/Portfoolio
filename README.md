# August Roosi: portfoolio

Personal portfolio at https://portfoolio.augustroosi.ee. React, TypeScript and Vite.

The default view is a centered canvas: drag the background to pan, drag individual cards to rearrange them, and click a card for details. Zoom with the controls or Ctrl/Command + scroll. Arrow keys pan; +/− zoom; Home returns to the overview. A list view provides the same content without spatial navigation.

- `npm run dev`: development server
- `npm test`: canvas geometry checks (Node 22.6+)
- `npm run build`: production build, including the GitHub Pages fallback
- `npm run preview`: preview the production build

Project and personal content: `src/content.ts`. Canvas coordinates and zoom: `src/canvas.ts`. Existing personal source images remain in `src/assets/`; the page uses optimized copies in `public/photos/`.

Private prelive: https://pisuhand.tail92e670.ts.net:10000 (Tailscale required).

Commit changes on `prelive`, then run `npm run deploy:prelive`. This builds a clean archive of the commit with locked dependencies, uploads a separate release to the always-on pisuhand VPS over SSH and rsync, and atomically switches the private preview. Tailscale Serve handles HTTPS and persists across VPS restarts. The studio link points to its matching private preview at https://pisuhand.tail92e670.ts.net:8443.

The preview's `/deployment.json` records its full Git revision. Previous releases remain in `/srv/augustroosi-prelive/portfolio/releases`. The company repository's `ops/check-prelive.py` verifies both private sites and public-port isolation.

Pushes to `main` and `prelive` run build checks only. After reviewing prelive, explicitly publish the full reviewed revision:

```sh
gh workflow run deploy.yml --repo August-Roosi/Portfoolio --ref main -f revision=FULL_REVIEWED_SHA
```

Production builds retain the public domains; prelive builds keep cross-site links within Tailscale.

Analytics: self-hosted Umami on pisuhand. The private production dashboard is https://pisuhand.tail92e670.ts.net:10001/share/portfoolio and the separate prelive dashboard is https://pisuhand.tail92e670.ts.net:10001/share/portfoolio-prelive. Both require Tailscale. The tracker records pageviews and card/project/contact actions without cookies or personal identifiers, excludes URL queries/fragments, and respects Do Not Track. Card dragging does not count as opening a card. Session recording and heatmaps are not enabled. Tracking is added only to builds, with different profile IDs for production and prelive. See the company repository's `ops/analytics/README.md` for server setup and verification.
