# Wedding Website Backend

Express + MongoDB backend that powers both the public wedding site and the admin dashboard. Key capabilities:

- JWT auth with bcrypt password hashing and 24h expiry
- Role-based access (admin vs user) plus fine-grained feature permissions
- CRUD for events, gallery, page content, and site settings
- Contact form submission storage
- Security headers + rate limiting + anti-download image responses

## Getting Started

1. Copy `.env.example` to `.env` (create it manually if needed) and fill:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/wedding_app
   JWT_SECRET=change-me
   JWT_REFRESH_SECRET=change-me-too
   ADMIN_SETUP_CODE=create-admin-code
   FRONTEND_URL=http://localhost:3000
   ADMIN_URL=http://localhost:5173
   ```
2. Install deps:
   ```
   npm install
   ```
3. Run in dev:
   ```
   npm run dev
   ```
4. Build for prod:
   ```
   npm run build && npm start
   ```

## API Overview

| Route | Description |
| --- | --- |
| `POST /api/auth/register` | Create admin (needs `ADMIN_SETUP_CODE`) or public user |
| `POST /api/auth/login` | Email/mobile + password login |
| `GET /api/auth/me` | Current profile |
| `GET /api/public/content/:slug` | Public page sections (home/about/etc) |
| `GET /api/public/events` | Public events |
| `GET /api/public/gallery` | Public gallery (download disabled headers) |
| `POST /api/public/contact` | Submit contact form |
| `GET /api/public/permissions/me` | Fetch user permissions (requires login) |
| `GET /api/admin/users` | Admin-only user list |
| `PATCH /api/admin/users/:id/permissions` | Update per-user permissions |
| `GET/POST/PATCH/DELETE /api/admin/events` | Manage events |
| `GET/POST/PATCH/DELETE /api/admin/gallery` | Manage gallery |
| `PUT /api/admin/content/:slug` | Save page builder data |
| `PUT /api/admin/site-settings` | Branding/security/privacy settings |

All admin routes require Bearer tokens from the login endpoint. Frontend should store the access token (expires in 24h) and refresh when needed.

## Anti-download Strategy

- Media endpoints return `Cache-Control: no-store`, `Content-Disposition: inline`, and disable `display-capture` via `Permissions-Policy`
- Site settings include `disableDownloads` and `disableScreenshotHints` flags so the frontend can mirror restrictions
- Note: screenshots cannot be fully prevented—frontend should also overlay invisible divs / disable context menu for best effort enforcement.

