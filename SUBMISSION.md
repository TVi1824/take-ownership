# Take Ownership – Submission

## URL

[http://localhost:5173](http://localhost:5173)

Start the app with:

```
npm install
npm run dev
```

## Extras built

None. The required scope (store, cart, checkout, admin products, admin orders) was completed first. No items from the "Extras, if there's time" list were started.

## What isn't finished

- Sort by price or battery
- Cart persistence across browser refresh
- Phone and email format validation at checkout
- Delete product in admin
- Change order status in admin
- Order lookup by phone
- Admin overview dashboard

## Extra setup steps

None. `npm install` runs `uv sync` automatically via `postinstall`. The database is seeded automatically on first start if it is empty. To reset to sample data at any time:

```
npm run seed
```

## Test results

```
npm test
```

- Frontend (Vitest): 7 tests, all pass
- Backend (pytest): 15 tests, all pass — includes shipping and stock rules
- E2E (Playwright): 1 test (full purchase flow), passes
