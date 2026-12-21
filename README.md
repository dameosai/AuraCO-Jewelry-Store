# Aura & Co. Jewelry Store

![Aura & Co. jewelry collection](assets/images/hero-bg.png)

A frontend-only luxury jewelry storefront built with HTML, CSS, and vanilla JavaScript. No backend, login, or account setup is required.

## Features

- Storefront pages for the home page, collections, products, cart, and brand information
- Login, registration, and password recovery screens included as frontend-only visual templates
- Admin dashboard with product, order, and message views
- Customer support pages for shipping, returns, warranty, and private viewings
- Responsive styling and a jewelry hero image in `assets/images/`

## Run locally

No build step, package installation, or authentication is required. From the project directory, start a local static server:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

The storefront and admin dashboard use browser storage and sample data for frontend demonstrations only. They do not connect to a backend or process real orders.
Authentication screens are visual templates only; submitting them displays a demo notice and does not create accounts, sign users in, or send email.

## Project structure

```text
admin/       Admin dashboard pages and scripts
assets/      Images used by the storefront
auth/        Frontend-only authentication page templates
css/         Shared styles
js/          Storefront scripts
*.html       Storefront and customer information pages
```
