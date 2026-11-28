# MD Fahim Portfolio

A responsive portfolio built with Next.js App Router, TypeScript, and Tailwind
CSS.

## Development

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — portfolio home
- `/about` — profile and skills
- `/projects` — projects
- `/resume` — experience
- `/certifications` — certificates
- `/activities` — activities and certificate posts
- `/contact` — contact form

## Validation

```bash
npm run lint
npm run build
```

The production build also runs the TypeScript checks.

## Contact form

Messages are sent through Formspree. The public form ID is configured in
`src/constants/contact.ts`; override it locally or in the deployment
environment with `NEXT_PUBLIC_FORMSPREE_FORM_ID` if the form changes. Ensure
the Formspree account has the intended notification email configured and
verified.

## Deployment

`vercel.json` configures this repository as a Next.js project for Vercel.
