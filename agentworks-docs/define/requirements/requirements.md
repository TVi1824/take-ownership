# Requirements

## Intent Check

- **User Request**: Build the Take Ownership web shop for a 90-minute hackathon using Kiro + AgentWorks
- **Request Type**: New Project (greenfield)
- **Scope Estimate**: System-wide (frontend + backend + e2e tests)
- **Complexity Estimate**: Moderate
- **Detail Level**: Lean (requirements fully specified in docs/requirements.md)

---

## Functional Requirements

### Store (Customer-facing)

1. **Home page**: grid of products with photo, name, price, condition grade badge and battery % as a number. Search by name (case-insensitive), filter by category and grade. Sold-out shows "Sold out".
2. **Product page**: photo, description, price, condition grade + meaning, battery bar, stock count, quantity picker, add to cart.
3. **Cart**: item count in header (every unit). Change quantities, remove lines, see subtotal + shipping + total.
4. **Checkout**: name, phone, email, address (all required, show error if empty). No online payment. Confirmation page shows order code and total.

### Admin (Owner-facing)

5. **Products**: table with grade and battery. Add and edit products. New product can have no photo or use existing seed/images/.
6. **Orders**: table newest-first with order code, customer, total, status.

### Data Model

- **Product**: name, category (Laptop/Phone/Tablet/Accessory), condition grade (A/B/C/Parts), battery % (0–100, required for Laptop/Phone/Tablet), price (VND integer), stock, description, photo path.
- **Order**: order code, customer details, lines (product + qty + unit price), shipping fee, total, status (New/Shipping/Completed/Cancelled), created date.

### Business Rules

- Shipping: free if subtotal ≥ 500,000 VND, otherwise 30,000 VND.
- Stock: cannot buy sold-out or above-stock quantity. Placing order decreases stock.
- Grade badge colors: A (like new), B (light wear), C (visible wear), Parts (for parts).
- Money: integer VND, formatted as `190.000 ₫`.

### Extras (if time allows, in priority order)

1. Sort products by price or battery
2. Cart persists on browser refresh
3. Phone/email validation at checkout (phone: 10 digits starting with 0; email: name@domain.com)
4. Delete product in admin (with confirmation)
5. Change order status (Cancelled restores stock)
6. Order lookup by phone number
7. Admin overview: revenue, order count, low-stock devices (stock ≤ 3)
8. One extra feature of team's choosing

---

## Non-Functional Requirements

- Runs locally (`npm run dev`), no internet needed (except Google Fonts).
- Data persists after restart. `npm run seed` resets to sample data.
- `npm test` must pass: Vitest (frontend), pytest (backend incl. shipping+stock), Playwright e2e.
- Brand from docs/BRAND.md: Instrument Sans, Sea Green primary, correct badge colors.
- No login, no online payment, no dark mode, no mobile layout required.

---

## Success Criteria (from docs/requirements.md)

1. `npm install` + `npm run dev` → home page shows all 10 sample devices with correct photo, price, grade, battery.
2. Search by name, filter by category and grade work correctly.
3. Full purchase flow: add to cart → change qty → place order → see order code. Stock decreases, order shows in admin.
4. Shipping and total follow rules. Sold-out / over-stock blocked.
5. Owner can add/edit products including grade and battery. Store updates immediately.
6. All changes survive restart. `npm run seed` restores sample data.
7. `npm test` passes. Tests for shipping and stock exist. No browser console errors.
8. Interface follows brand in docs/BRAND.md.

---

## Addons

| Addon | Enabled |
|---|---|
| Security Essentials | No (hackathon/prototype) |
| Property Testing | No (simple CRUD) |
