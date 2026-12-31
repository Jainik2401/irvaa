# IRVAA website (web-2: neural night)

Next.js. A dark AI theme with hand-built line art. No 3D or animation libraries.

    npm install
    npm run dev      # http://localhost:3000

- Text, prices, links and legal copy: `lib/content/`, `lib/site-config.ts`
- 3D AI head: `components/art/AiHead.tsx`; illustrations: `components/art/illustrations.tsx`
- Neural background: `components/art/NeuralSky.tsx`; scroll and hover effects: `components/Fx.tsx`
- Colours, layout and animation: `app/globals.css`
- Inquiry forms post to `/api/user/...`, proxied to `API_BASE_URL` (see `.env.example`).
  It defaults to the live backend, so set it in `.env.local` before testing the forms.

The earlier light design is on the `web-1` branch.
