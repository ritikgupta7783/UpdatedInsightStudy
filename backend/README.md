# Backend deployment

Node.js 20.19 or newer, Express, MongoDB. Redis is optional.

## 1. Rotate the leaked secrets first

A Gemini API key and a Redis password were committed to this **public** repository. They are no longer in the code, but they remain in the git history, so anyone can still read them.

1. Gemini: delete the old key in Google AI Studio and create a new one.
2. Redis Cloud: change the database password.
3. If `JWT_SECRET`, the Gmail app password or the MongoDB password were ever shared or committed elsewhere, change them too.

## 2. Set environment variables

Copy `.env.example` and set these in your host's dashboard. Never commit `.env`.

| Variable | Required | Notes |
|---|---|---|
| `MONGO_URI` | yes | The server exits if missing |
| `JWT_SECRET` | yes | Long random string. The server exits if missing |
| `NODE_ENV` | yes | `production` |
| `CORS_ORIGIN_PROD` | yes | `https://www.insightstudy.in,https://insightstudy.in` |
| `EMAIL`, `EMAIL_PASSWORD` | yes | Gmail address and app password (OTP and contact form) |
| `GEMINI_API_KEY` | for chatbot | The new key |
| `GEMINI_MODEL` | no | Default `gemini-3.8-flash` |
| `COOKIE_SAMESITE` | see below | Default `strict` |
| `TRUST_PROXY` | no | Number of proxies in front of the app, default `1`. Used for rate limiting |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_TLS` | no | Without `REDIS_HOST` the deletion queue is off |
| `PORT` | no | Default `5003`; most hosts set it |

**Cookies:** if the API runs on a subdomain such as `api.insightstudy.in`, keep `strict`. If it runs on another domain (for example `*.onrender.com`), set `COOKIE_SAMESITE=none`, or login will not survive a page refresh. Some browsers block such third-party cookies, so a subdomain is the better choice.

## 3. Deploy

- Root directory: `backend`
- Install: `npm ci`
- Start: `npm start`
- Health check path: `/api/v1/health`

The backend no longer serves the frontend. The frontend is deployed separately (Vercel).

## 4. Point the frontend at it

In Vercel set `VITE_API_URL` to the backend origin only, with no `/api/v1` (for example `https://api.insightstudy.in`), then redeploy. Do not set `VITE_ENVIRONMENT=development` there.

## 5. Check after deploying

1. `GET <backend>/api/v1/health` returns `{"status":"ok"}`.
2. Sign up, receive the OTP, verify it, refresh the page: you stay logged in.
3. Send a chatbot message and an image.
4. Send the contact form.

## Behaviour changes in this version

- Signup, login, OTP, contact and chatbot endpoints are rate limited (in memory, per instance).
- Logging in to an unverified account returns `403` with `needsVerification`.
- Uploaded images are processed in memory and not saved to disk.
- Major dependency upgrades: Mongoose 9, Multer 2, and newer Nodemailer, BullMQ and Cloudinary.

## Still open

- `src/uploads/` contains two screenshots committed to the public repository. Delete them if they are private.
- Chat history and rate limits reset on restart.
- `@google/generative-ai` is Google's older SDK; plan a move to `@google/genai`.
