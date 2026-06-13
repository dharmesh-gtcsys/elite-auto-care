# Elite Auto Care — Premium Car Garage Website

Modern, mobile-first marketing website for **Elite Auto Care**, a premium car garage in **Iskon, Ahmedabad, Gujarat**.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** + Shadcn-style UI components
- **Framer Motion** animations
- **React Hook Form** + **Zod** validation
- **PostgreSQL** + **Prisma 7**
- **Nodemailer** email notifications (admin + customer confirmation)
- **Google Analytics 4** + **Google Tag Manager**
- Full **SEO** (metadata, schema, sitemap, robots)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Update `.env` with database URL, SMTP credentials, GA/GTM IDs, Google Maps embed URL, and admin secret.

### 3. Start PostgreSQL (Docker)

```bash
docker compose up postgres -d
```

Default connection:
`postgresql://elite:elite_secret@localhost:5434/elite_auto_care`

### 4. Run migrations & seed

```bash
npm run db:push
npm run db:seed
```

### 5. Start dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, trust, services, reviews, gallery, service process, inquiry, map, FAQ |
| `/services` | All 12 services with booking form |
| `/about` | About Nihar Patel & Elite Auto Care |
| `/contact` | Contact info + inquiry form |
| `/gallery` | Work portfolio with category filters |
| `/blog` | SEO blog with 20 sample posts |
| `/blog/[slug]` | Individual blog post |
| `/locations/iskon` | Local SEO — Iskon Ahmedabad |
| `/locations/ahmedabad` | Local SEO — Ahmedabad |
| `/locations/sg-highway` | Local SEO — SG Highway |
| `/privacy` | Privacy Policy |
| `/terms` | Terms & Conditions |
| `/thank-you` | Post-inquiry success + WhatsApp redirect |
| `/admin` | Admin login |
| `/admin/inquiries` | View & manage inquiries |
| `/admin/blogs` | Manage blog posts |
| `/admin/testimonials` | Manage testimonials |
| `/admin/gallery` | Manage gallery images |

## Admin Dashboard

1. Set `ADMIN_SECRET` in `.env`
2. Visit `/admin` and enter the secret
3. Manage inquiries, blogs, testimonials, gallery
4. Export inquiries as CSV

## Lead Generation Features

- Floating WhatsApp button
- Sticky call button (mobile)
- Quick inquiry popup (15s delay)
- Exit-intent modal
- Service booking forms on multiple pages
- WhatsApp redirect after form submit
- Customer confirmation email

## SEO Features

- Dynamic metadata, OpenGraph, Twitter Cards, canonical URLs
- `robots.txt` & `sitemap.xml`
- LocalBusiness / AutoRepair / AutomotiveBusiness schema
- FAQ, Breadcrumb, Article, Review schema
- 7 local SEO landing pages (Iskon, Ahmedabad, SG Highway, Satellite, Prahlad Nagar, Bodakdev, Jodhpur)
- 20 SEO-optimized blog posts across 6 categories

## Production Deployment

### Docker (recommended)

```bash
docker compose up -d --build
```

### AWS ECS / EC2

1. Build the Docker image from the included `Dockerfile`
2. Push to ECR
3. Deploy on ECS Fargate or EC2 with environment variables:
   - `DATABASE_URL`
   - `ADMIN_SECRET`
   - `SMTP_*` credentials
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - `NEXT_PUBLIC_GTM_ID`
4. Use RDS PostgreSQL for production database
5. Put ALB + ACM certificate in front for HTTPS

### Vercel

1. Connect GitHub repo
2. Set environment variables in Vercel dashboard
3. Use external PostgreSQL (Neon, Supabase, or RDS)
4. Deploy — Next.js standalone output supported

## Project Structure

```
src/
├── app/                  # Next.js App Router pages & API routes
│   ├── actions/          # Server Actions (inquiry, admin CRUD)
│   ├── admin/            # Admin dashboard
│   ├── api/              # API routes (CSV export)
│   ├── blog/             # Blog pages
│   ├── locations/        # Local SEO landing pages
│   ├── privacy/          # Privacy Policy
│   └── terms/            # Terms & Conditions
├── components/
│   ├── admin/            # Admin components
│   ├── analytics/        # GA4 + GTM
│   ├── forms/            # Inquiry form
│   ├── home/             # Home page sections
│   ├── layout/           # Header, Footer
│   ├── lead-gen/         # WhatsApp, call, popups
│   └── ui/               # Shadcn-style UI
├── data/                 # Static content & blog posts
├── generated/prisma/     # Prisma client
└── lib/                  # Utils, SEO, email, auth
prisma/
├── schema.prisma         # Database schema
└── seed.ts               # Seed script
```

## Business Contact

- **Owner:** Nihar Patel
- **Phone:** +91 92658 75300
- **Location:** Iskon, Ahmedabad, Gujarat, India
