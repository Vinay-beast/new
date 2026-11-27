# BookNook

This repository contains the main React application (`frontend-react/`), the working legacy application (`frontend/`), and the Express API (`backend/`). All three directories are ordinary source folders in this repository.

## Development

Use Node.js 22. Install the applications' dependencies:

```sh
npm --prefix frontend-react ci
npm --prefix backend ci
```

Copy `frontend-react/.env.example` to `frontend-react/.env` for local API access. Keep your existing backend environment, or copy `backend/.env.example` to `backend/.env` and supply the real credentials. Run the API and frontend in separate terminals:

```sh
npm run dev:backend
npm run dev
```

The backend uses the existing Supabase PostgreSQL database through `DATABASE_URL`. Azure, Firebase Admin, payment, and AI credentials belong in the backend environment. Never put these secrets in `VITE_*` variables, which are embedded in the public frontend build.

The recommendation, shopping, image-search, and support agents use Groq. Their shared model defaults to `openai/gpt-oss-120b`; set `GROQ_MODEL` in Render to override it with a model available to your Groq account. Keep `GROQ_API_KEY` in the backend environment. The former `llama-3.3-70b-versatile` model is no longer available on standard Groq accounts.

## GitHub Pages

```sh
npm run build
npm run preview
```

The build creates only public static files in `dist/`:

- Main React app: `https://vinay-beast.github.io/new/`
- Legacy app: `https://vinay-beast.github.io/new/legacy/`

The preview serves the same paths at `http://127.0.0.1:4173/new/`. React uses hash routing, so refreshing application routes works on GitHub Pages.

In this repository's **Settings > Pages**, select **GitHub Actions** as the build source. The `Deploy BookNook frontends` workflow builds both frontends on pushes to `main`, and checks pull requests without publishing them. Its uploaded artifact is `dist/`, never the repository root or backend files.

The existing Firebase browser configuration is deliberately public in `frontend-react/src/config/firebase.json`, as it already is in the legacy HTML. Optional GitHub Actions repository variables named `VITE_FIREBASE_*` override it. `VITE_API_URL` defaults to `https://project-backend-zt54.onrender.com/api`. The production build does not require a committed `.env` file. Retain `vinay-beast.github.io` in Firebase Authentication's authorized domains.

If the repository is renamed later, update `VITE_BASE_PATH` in the workflow and the default in `frontend-react/vite.config.js` and `scripts/build-pages.mjs`. The current path is `/new/`.

## Existing Render backend service

Update the source of the **existing service** after the new frontends have been checked. Do not create a replacement backend or database just to change repositories.

| Setting | Value |
| --- | --- |
| Source repository | `Vinay-beast/new` |
| Branch | `main` |
| Root directory | `backend` |
| Build command | `npm ci` |
| Start command | `npm start` |
| Health check path | `/api/health` |
| Node version | `22` |
| `FRONTEND_URL` | `https://vinay-beast.github.io` |

Keep the service's current environment variables, particularly `DATABASE_URL`, `JWT_SECRET`, `GOOGLE_CREDENTIALS`, Azure settings, and payment credentials. `RAZORPAY_KEY_SECRET` is required; the embedded fallback secret has been removed. The same Render service continues providing `https://project-backend-zt54.onrender.com/api`.

CORS permits `https://vinay-beast.github.io`, which covers both new frontend paths and the old Pages sites. Add other origins through the comma-separated `FRONTEND_URLS` variable, or use `FRONTEND_URL` for a single additional origin. Origin values contain no repository path.

Changing repositories requires no SQL migration and no changes to the existing Azure or Firebase resources. Check API health, registration/password and Google login, catalog, admin access, uploads, PDF reading, AI features, and payments before retiring old deployments. Preserve the existing JWT signing secret so current app tokens remain valid.

## Repository migration and rollback

The old nested Git histories are backed up outside this working directory in a sibling directory named `new-migration-backup-<timestamp>`. It contains Git bundles and copies of each original `.git` directory. `node_modules`, local environment files, and generated builds are excluded from source control.

The old repositories are `Vinay-beast/frontend` (React), `Vinay-beast/project-frontend` (legacy), and `Vinay-beast/project-backend` (API). Keep them until the new Pages deployment and existing Render service are verified. They can then be archived and eventually deleted. Deleting the frontend repositories removes their old Pages URLs; this repository publishes the new URLs above.

For rollback before retiring those repos, restore the existing Render service's source to `Vinay-beast/project-backend` with its original root/build settings, and use the old Pages sites. Do not restore `.git` directories into the three source folders of this monorepo.
