# KRM FixDesk

**Smart Service & Repair Management**

A full-stack SaaS for service businesses: CCTV, RO purifier, AC repair, inverter battery, electronics repair, etc. Mobile-first UI with Angular + PHP API.

---

## Stack

- **Frontend:** Angular 17+, Tailwind CSS v4, standalone components, RxJS/signals, PWA-ready
- **Backend:** Core PHP (no framework), MySQLi, JSON API, JWT auth
- **Database:** MySQL (all tables use `tenant_id` for multi-tenancy)

---

## Quick Start

### 1. Database

```bash
# Create database and tables (XAMPP: start MySQL, then)
mysql -u root -p < database/schema.sql
```

Default tenant and user are created. **Default login:** `admin@krmfixdesk.com` / **password**

To set password to **admin123**, run once (browser or CLI):

```
http://localhost/KRM-FixDesk/api/setup/create_admin.php
```

### 2. PHP API (XAMPP)

- Place project under `C:\xampp\htdocs\KRM-FixDesk`
- API base: `http://localhost/KRM-FixDesk/api/`
- Ensure PHP has `mysqli` and `json` enabled

### 3. Angular

```bash
npm install
npm start
```

- App: **http://localhost:4200**
- Proxy forwards `/api` to `http://localhost/KRM-FixDesk/api`

### 4. Login

- Email: `admin@krmfixdesk.com`
- Password: `password` (or `admin123` after running `create_admin.php`)

---

## Project Structure

```
KRM-FixDesk/
├── api/                    # PHP API (no framework, no PDO)
│   ├── config/             # database, JWT, CORS, auth middleware
│   ├── auth/               # login.php
│   ├── customers/          # create, update, delete, list
│   ├── devices/            # list, create
│   ├── services/            # list, create, update-status
│   ├── technicians/        # list, create
│   ├── spareparts/         # list, create
│   ├── billing/            # list, create, update-status
│   ├── reminders/          # list, create, mark-completed
│   ├── dashboard/          # stats.php
│   └── setup/              # create_admin.php
├── database/
│   └── schema.sql          # Full MySQL schema (tenant_id on all tables)
├── src/
│   └── app/
│       ├── auth/           # login, auth guard
│       ├── dashboard/      # stats + charts
│       ├── layout/         # main layout, sidebar, header
│       ├── shared/         # services, models, toast, loading, sidebar, header
│       ├── customers/       # list (card + table)
│       ├── devices/        # list
│       ├── services/       # list
│       ├── technicians/    # list
│       ├── spare-parts/     # list
│       ├── billing/        # list
│       ├── reminders/      # list
│       └── reports/        # placeholder
├── proxy.conf.json         # Dev: /api -> PHP
└── angular.json, tailwind, etc.
```

---

## Features

- **Auth:** Login, JWT, localStorage, Admin / Technician roles
- **Dashboard:** Today/pending/completed services, customers, revenue, reminders, monthly charts
- **Customers:** CRUD, search, WhatsApp link
- **Devices:** Per-customer devices (name, brand, model, serial, warranty)
- **Services:** Request lifecycle (pending → assigned → in progress → completed), technician assignment
- **Technicians:** List, create
- **Spare parts:** List, create, price, stock
- **Billing:** Service charge + spare/custom items, paid/unpaid
- **Reminders:** AMC/periodic, upcoming list, mark completed
- **Reports:** Placeholder (service, technician, revenue, parts)
- **UI:** Mobile-first, light/dark theme, collapsible sidebar, toasts, loading states

---

## API Response Format

**Success:** `{ "status": true, "message": "...", "data": ... }`  
**Error:** `{ "status": false, "message": "..." }`

Auth: send `Authorization: Bearer <token>` for protected endpoints.

---

## Security

- JWT with expiry; token in `Authorization` header
- Auth middleware on all endpoints except `auth/login.php`
- Input sanitization and prepared statements (MySQLi)
- Tenant isolation via `tenant_id` on every table

---

## PWA

- `manifest.webmanifest` and service worker config included
- Production build is PWA-ready (installable from browser)

---

## Defaults

| Item        | Value                        |
|------------|------------------------------|
| DB name    | `krm_fixdesk`                |
| Admin user | `admin@krmfixdesk.com`       |
| Password   | `password` (schema) or run `api/setup/create_admin.php` for `admin123` |
| JWT secret | In `api/config/jwt.php` (change in production) |
