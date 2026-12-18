# Mounting خطة (Khuta) on the shared Node service

One file: `khuta.js`. It exports Mongoose models and an Express router, and it does not
depend on anything beyond `express` and `mongoose`, both already in the service.

## Option A — standalone (two small edits, no changes to models.js or routes.js)

`db.js`

```js
const APPS = ['wird', 'devvault', 'dukkan', 'masr', 'khuta'];
```

`server.js` (after the existing mounts)

```js
const { connection } = require('./db');
app.use('/api/khuta', require('./khuta').createRouter(connection('khuta')));
```

`connection('khuta')` gives it its own database (`khuta`) on the same cluster, the same
way the other four apps work.

## Option B — through the existing builder (adds `/api/khuta/auth` for free)

`models.js`

```js
const khuta = require('./khuta');
// ...
BUILDERS.khuta = khuta.models;
```

`routes.js`

```js
const khuta = require('./khuta');
// ...
BUILDERS.khuta = (models) => khuta.routes(models, { requireAuth, requireRole });
```

`db.js`: add `'khuta'` to `APPS`. `buildRouter('khuta')` then mounts `/auth` and the app
routes, and the admin routes use the service's JWT roles (`owner`, `admin`) instead of a
static token.

## Seed

```js
const { connection } = require('./db');
const { seed } = require('./khuta');
await seed(connection('khuta'));   // 6 services + 6 work cases, idempotent upserts
```

## Routes

Public

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/` | endpoint list |
| GET | `/services` | active services, ordered |
| GET | `/work` | published projects; `?category=`, `?limit=`, `?page=` |
| GET | `/work/:slug` | one project |
| GET | `/stats` | `{projects, enquiries}` |
| POST | `/contact` | see below |
| GET | `/contact/:ref` | `{request:{ref,status,createdAt}}` |
| POST | `/subscribe` | `{email, locale}` |

Admin (JWT `owner`/`admin`, or `x-admin-token: $KHUTA_ADMIN_TOKEN` in Option A)

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/messages` | `?status=new\|read\|replied\|archived`, `?q=` full-text, `?limit=&page=` |
| PATCH | `/messages/:id` | `{status, notes}`; `replied` stamps `repliedAt` |
| DELETE | `/messages/:id` | |
| GET | `/subscribers` | subscribed only |
| POST/PATCH | `/services`, `/services/:id` | |
| POST/PATCH/DELETE | `/work`, `/work/:id` | |

`POST /contact` body:

```json
{
  "name": "…", "email": "…", "phone": "…", "company": "…",
  "service": "identity", "budget": "50-150k", "message": "…",
  "consent": true, "locale": "ar", "source": "khuta-site", "page": "…",
  "website": ""
}
```

`website` is a honeypot: if it has a value the request answers 201 and stores nothing.
Responses: `201 {message:{ref,status,createdAt}}`, `422 {error:"validation_failed",fields}`,
`429 {error:"rate_limited"}`. Rate limit is 6 per IP per 10 minutes, in memory.

## Models

- **Service** — `slug`, `order`, `icon`, `titleAr/En`, `descAr/En`, `tagsAr/En`, `active`
- **Project** — `slug`, `clientAr/En`, `category` (identity | campaign | digital | content),
  `year`, `pattern`, `palette[]`, `titleAr/En`, `summaryAr/En`, `briefAr/En`,
  `approachAr/En`, `results[{value,labelAr,labelEn}]`, `tagsAr/En`, `featured`, `published`
- **Message** — `ref` (KH-XXXXXX), `name`, `email`, `phone`, `company`, `service`, `budget`,
  `message`, `locale`, `consent`, `status`, `source`, `page`, `ipHash` (sha256, never the raw IP),
  `userAgent`, `notes`, `repliedAt`
- **Subscriber** — `email`, `locale`, `status`, `source`

## Environment

Only `KHUTA_ADMIN_TOKEN` is new, and only for Option A admin routes. Everything else comes
from the service's existing `MONGODB_URI`. CORS already allows `*.github.io`.

## Front end

The site reads `GET /services` and `GET /work` on load and renders the bundled content
first, so a cold Render instance never blocks the page. Contact posts to `/contact`; if the
request cannot be delivered it is stored on the device and retried.
