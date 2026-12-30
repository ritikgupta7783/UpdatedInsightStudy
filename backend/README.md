# Insight Study API

## Blog publishing setup

Configure these environment variables in the backend hosting dashboard: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and `PUBLIC_SITE_URL`. Blog posts are stored in MongoDB and cover images in Cloudinary. Uploads accept JPG, PNG and WebP up to 2 MB. Never commit credentials.

## Make an existing user an administrator

Create and verify the account through normal signup, then run from the backend directory:

```bash
node scripts/make-admin.js account-email@example.com
```

The script uses `MONGO_URI`. New users default to role `user`; signup never accepts a role from request data. Blog admin endpoints also check the role on the server.

## Publish a post

Sign in with the administrator account and visit `/admin/blog`. Create a draft, add Markdown and metadata, optionally upload a cover image, save and preview, then publish. Set a future schedule date to publish automatically. The scheduler checks every minute. Public API endpoints never return drafts or future posts.

## API

Public: `GET /api/v1/blog`, `GET /api/v1/blog/categories`, `GET /api/v1/blog/:slug`.

Admin: endpoints under `/api/v1/blog/admin`; require the existing JWT cookie and an administrator role.

## Deployment

Deploy the backend with the new Cloudinary variables and existing MongoDB/Redis configuration. Set the frontend Vercel environment variables `VITE_API_BASE_URL` (backend API origin including `/api/v1`) and `BACKEND_API_URL` (backend origin without `/api/v1`) for dynamic article metadata, sitemap and RSS. Keep CORS origins aligned, deploy the backend first, then the frontend.
