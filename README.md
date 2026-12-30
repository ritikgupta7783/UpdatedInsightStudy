# Insight Study

Insight Study is an education and coding-preparation platform. The repository contains a React/Vite frontend and an Express/Mongoose API for the existing application features.

## Blog

The public blog is a **frontend-only static React experience**. Articles are written directly in the frontend source and deployed with the website.

- Blog index: `/blog`
- Demo article: `/blog/science-backed-study-focus-techniques`

There is no blog database, blog API, admin dashboard, scheduling worker or Cloudinary dependency for blog publishing. To add an article, update the static blog content and its route metadata, then deploy the frontend.

## Local setup

1. Copy `backend/.env.example` to `backend/.env` and configure the existing API credentials.
2. Copy `frontend/.env.example` to `frontend/.env`.
3. Install dependencies in both folders with `npm install`.
4. Run the backend with `npm run dev` from `backend/` and the frontend with `npm run dev` from `frontend/`.

## Deployment

Deploy the `frontend/` directory to Vercel using the Vite build command and `dist` output directory. Deploy the existing backend separately if the application's authentication and chatbot features require it.

The frontend includes route-specific title/description metadata, canonical URLs, Open Graph metadata, structured data, a static XML sitemap and a robots.txt file. Submit `https://www.insightstudy.in/sitemap.xml` in Google Search Console after deployment.

## Checks

Frontend: `npm run build` and `npm run lint` from `frontend/`.

Backend: `npm test` from `backend/` when backend tests are available.
