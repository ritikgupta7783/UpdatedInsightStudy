# Insight Study

Insight Study is an education and coding-preparation platform. The repository contains a React/Vite frontend and an Express/Mongoose API.

## Blog publishing

The blog is database-driven: publish and update posts from the website without editing source files or redeploying the frontend.

- Public blog: `/blog`
- Category pages: `/blog/category/:category`
- Article pages: `/blog/:slug`
- Admin workspace: `/admin/blog`

The four initial categories are Tech, Coding & Interviews, Careers & Internships, and Study & Exam Tips. Categories live in MongoDB; administrators can add more from the category control in the blog editor without changing code.

## Local setup

1. Copy `backend/.env.example` to `backend/.env` and set MongoDB, JWT, mail, Redis and Cloudinary credentials.
2. Copy `frontend/.env.example` to `frontend/.env`. Set `VITE_API_URL` to the backend origin. For local development use `VITE_ENVIRONMENT=development`.
3. Install dependencies in both folders with `npm install`.
4. Run the backend with `npm run dev` from `backend/` and the frontend with `npm run dev` from `frontend/`.

## Make an administrator

Create and verify your user normally, then run this from `backend/`:

```bash
node scripts/make-admin.js your-account-email@example.com
```

The script updates only the specified existing user. Never expose the admin role in public signup or profile forms.

## Publish and schedule

Sign in as an administrator and open `/admin/blog`. Add a title, slug, excerpt, category, author, tags, Markdown body and SEO fields. Upload an optional JPG, PNG or WebP cover image (maximum 2 MB). Save the draft, preview it, and publish. A future schedule date is published automatically by the backend scheduler.

Public endpoints expose only published posts whose publish date has arrived. Slug changes retain old slugs for permanent redirects.

## Deployment

### Backend

Deploy the `backend/` folder as the existing Node service. Set the Cloudinary variables from `backend/.env.example` in the host environment. Keep the existing MongoDB, JWT, Redis and mail settings. Ensure the frontend origin is included in the backend CORS configuration.

### Frontend on Vercel

Deploy `frontend/` with Vite's `dist` output. Set:

- `VITE_API_URL`: backend origin only, without `/api/v1`.
- `VITE_ENVIRONMENT`: set to `production` (or leave unset; only the exact value `development` selects localhost).
- `BACKEND_API_URL`: backend origin only, used by Vercel functions to render article metadata and serve RSS/sitemap.

The Vercel functions read the built `dist/index.html` and inject each article's metadata and content into the initial HTML. This supports link previews and crawler access while preserving the client-side React application. Dynamic endpoints are `/rss.xml` and `/sitemap.xml`.

## Checks

Frontend scripts: `npm run lint`, `npm run build`.

Backend tests: `npm test` (Node's built-in test runner).
