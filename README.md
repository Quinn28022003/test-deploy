# Test Deploy

Minimal Next.js 14 app scaffolded for Vercel deployment.

Getting started:

1. Install dependencies

   ```bash
   npm install
   ```

2. Run development server

   ```bash
   npm run dev
   ```

3. Build for production

   ```bash
   npm run build
   npm start
   ```

Deploy to Vercel:

- Push to a Git repository and import the project in Vercel.
- Or use the Vercel CLI:

  ```bash
  npm i -g vercel
  vercel login
  vercel --prod
  ```

Vercel notes and recommended settings:

- This project uses the Next.js App Router and is compatible with Vercel's Next.js platform.
- When importing the Git repository in Vercel, use the default build command `npm run build` and output directory `.next`.
- If you need environment variables, add them in the Vercel dashboard under Project Settings → Environment Variables or use a `.env.production` file locally (not committed).
- A `vercel.json` is included to set the Next.js builder; you normally don't need to edit it.

Troubleshooting:

- If Vercel fails a build due to Node.js version differences, set the Node.js version in the Vercel project settings or add an `engines` field in `package.json`.
- To deploy a specific branch with the Vercel CLI: `vercel --prod --git-branch=main` (replace branch name as needed).
