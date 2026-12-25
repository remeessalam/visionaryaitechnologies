# Visionary AI Technologies

Source for [visionaryaitechnologies.com](https://www.visionaryaitechnologies.com/).

The site is built with Next.js, React, Tailwind CSS and Motion, and is exported as plain static files. No Node process is needed in production: any web server (nginx, Apache, Caddy) can serve the `out/` folder.

## Develop

Requires Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

This writes the complete site to `out/`. Every route is a folder with its own `index.html` (for example `out/about/index.html`), so no rewrite rules are needed. `out/404.html` is the not-found page.

## Deploy

Copy the contents of `out/` to the web root of the server. A minimal nginx location:

```nginx
root /var/www/visionaryaitechnologies;
index index.html;
error_page 404 /404.html;

location /_next/static/ {
  add_header Cache-Control "public, max-age=31536000, immutable";
}
```

Vercel deployments from Git are switched off in `vercel.json`.

## Contact form

The form posts JSON (`name`, `email`, `phone`, `subject`, `message`) to the URL in `NEXT_PUBLIC_CONTACT_ENDPOINT`, read at build time:

```bash
NEXT_PUBLIC_CONTACT_ENDPOINT=https://example.com/api/contact npm run build
```

If the variable is not set, submitting the form opens the visitor's email app with the message filled in, addressed to the support mailbox.

## Where things are

- `lib/content.ts`: all copy and data (services, projects, process steps, testimonials, contact details).
- `app/`: one folder per page.
- `components/`: sections and interface pieces. `sightlines.tsx` is the animated hero graphic.
- `public/`: logo, favicons and project screenshots.
