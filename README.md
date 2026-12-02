# karim-dev.com

My personal site: a short about page and a place for writing.

**[karim-dev.com](https://karim-dev.com)**

## Stack

React 19, TypeScript, Vite, Emotion, React Query, and Sanity. Deployed on Vercel.

## Local development

Requires Node 24 (see `.nvmrc`).

```sh
npm install
npm start
```

Posts come from Sanity, so `.env` needs `VITE_PUBLIC_SANITY_PROJECT_ID`, `VITE_PUBLIC_SANITY_DATASET`, and `VITE_SANITY_API_TOKEN`. Without them, `/posts` shows the not-found page.

Checks: `npm run check-types`, `npm run lint`, `npm run build`.

Feel free to take inspiration from the code.
