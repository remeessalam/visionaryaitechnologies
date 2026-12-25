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

The site runs on our own server behind nginx. Copy the build to the web root:

```bash
npm run build
rsync -az --delete out/ USER@SERVER:/var/www/visionaryaitechnologies/site/
```

The server-side pieces are in `server/`:

- `nginx-site.conf`: the server blocks (HTTP to HTTPS, apex to `www`).
- `nginx-site-rules.conf`: the shared rules, installed as `/etc/nginx/snippets/vait-site.conf`. It sets the web root, caching, security headers, redirects for old addresses and the contact endpoint.
- `php-fpm-pool.conf`: a small on-demand PHP pool used only by the contact form.
- `contact.php`: the contact form endpoint, installed at `/var/www/visionaryaitechnologies/api/contact.php`, outside the web root.

Vercel deployments from Git are switched off in `vercel.json`.

## Contact form

The form posts JSON (`name`, `email`, `phone`, `subject`, `message`) to `/api/contact` on the same host. `server/contact.php` validates it and delivers it to the support mailbox through the server's own mail system. A hidden honeypot field and an nginx rate limit keep most automated spam out.

To build a copy with no endpoint (for a host that cannot run it), set the variable to an empty string. The form then opens the visitor's email app with the message filled in:

```bash
NEXT_PUBLIC_CONTACT_ENDPOINT= npm run build
```

## Where things are

- `lib/content.ts`: all copy and data (services, projects, process steps, testimonials, contact details).
- `app/`: one folder per page.
- `components/`: sections and interface pieces. `sightlines.tsx` is the animated hero graphic.
- `public/`: logo, favicons and project screenshots.
- `server/`: nginx, PHP and contact endpoint files for the production server.
