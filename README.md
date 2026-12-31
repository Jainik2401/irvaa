# IRVAA website (web-1)

Next.js. IRVAA content with the "Idea Engine" 3D design from the Thinks Solutions site.
The 3D vector scene is drawn on a plain canvas, with no 3D library.

    npm install
    npm run dev      # http://localhost:3000

- Text, prices, links and legal copy: `lib/content/`, `lib/site-config.ts`
- 3D shapes: `lib/shapes.js`; 3D drawing and signals: `components/Engine.js`
- Colours and layout: `app/globals.css` (palette at the top)
- Inquiry forms post to `/api/user/...`, proxied to `API_BASE_URL` (see `.env.example`).
  It defaults to the live backend, so set it in `.env.local` before testing the forms.
