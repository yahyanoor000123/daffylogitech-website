# DaffyLogitech Premium Website

A complete, responsive portfolio website for DaffyLogitech, built with the Next.js App Router, TypeScript, Tailwind CSS and reusable components.

## Included pages

- Home
- Company / international presence
- Solutions
- Products
- Projects
- Contact
- Privacy template
- Terms template
- Custom 404 page
- XML sitemap and robots configuration
- SEO metadata and Organization structured data

## Included solution areas

- SaaS and custom software products
- ERP, CRM and HR platforms
- Transport Management System
- Carrier and trucker mobile applications
- Shipment and logistics operations
- B2B and B2C e-commerce
- Shopify and Stripe integrations
- Event technology and EventTribe
- Dash cams, ELD devices and fleet hardware
- APIs, workflow automation and cloud systems

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Brand and content settings

Update the main company settings in:

```text
src/lib/site.ts
```

Replace these placeholders before launch:

- `hello@daffylogitech.com`
- `+1 (000) 000-0000`
- Website URL in `.env`
- Verified international regions and office details
- Verified project names, client names, metrics and outcomes
- Privacy policy and terms approved by legal counsel

## Contact form delivery

The contact form validates requests and posts to:

```text
src/app/api/contact/route.ts
```

The included API route is the secure integration boundary, but it does **not** send email by itself. Connect it to your preferred production provider, such as:

- Resend
- Postmark
- HubSpot
- Zoho CRM
- Salesforce
- A Laravel or NestJS backend

Keep provider credentials server-side in environment variables.

## Visual assets

All showcase graphics are original SVG interface/device illustrations created for this website and stored in:

```text
public/visuals
```

Logo variants are stored in:

```text
public/brand
```

## Architecture

```text
src/
├── app/                    # Routes, metadata and API handler
├── components/
│   ├── contact/            # Contact workflow
│   ├── home/               # Home page sections
│   ├── layout/             # Header, footer and logo
│   └── ui/                 # Shared UI primitives
└── lib/                    # Site configuration, content and utilities
```

## Deployment

The project is ready for deployment to Vercel or any Node.js hosting environment that supports Next.js.

For Vercel:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_SITE_URL`.
4. Configure the contact form provider.
5. Point the verified domain to the deployment.
