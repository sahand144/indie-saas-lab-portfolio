# Indie SaaS Lab

A dead-simple Next.js static landing page showcasing a portfolio of 500+ AI-powered micro-SaaS tools.

## Features

- **Hero Section**: "Rapid SaaS Weaponization: 48-Hour MVPs → $50k Flips"
- **Product Grid**: 3 featured MVPs with fake MRR badges
- **Email Signup**: Static form integration (Formspree/EmailJS)
- **SEO Optimized**: Meta tags for "micro saas for sale 2025"
- **Static Export Ready**: Configured for GitHub Pages deployment
- **Monokai Dark Theme**: Professional dark theme, mobile-first design

## Quick Start

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Static Export

The site is configured for static export with `output: 'export'` in `next.config.js`.

## Email Form Setup

Replace `YOUR_FORM_ID` in `app/page.tsx` with your Formspree form ID:

1. Sign up at [Formspree.io](https://formspree.io)
2. Create a new form
3. Replace the action URL in the form element

Alternative: Use [EmailJS](https://www.emailjs.com/) for client-side email integration.

## Deployment

### GitHub Pages

1. Build the static site: `npm run build`
2. The output will be in the `out/` directory
3. Push the `out/` directory to your `gh-pages` branch
4. The `.nojekyll` file ensures proper routing

### Vercel

Simply connect your GitHub repo to Vercel - it will auto-detect Next.js and deploy.

### Netlify

Drag and drop the `out/` folder to Netlify after building.

## Project Structure

```
indie-saas-lab/
├── app/
│   ├── globals.css       # Global styles with Tailwind
│   ├── layout.tsx        # Root layout with SEO meta tags
│   └── page.tsx          # Main landing page
├── .gitignore
├── .nojekyll             # For GitHub Pages
├── next.config.js        # Static export configuration
├── package.json
├── postcss.config.js
├── tailwind.config.js    # Monokai theme colors
├── tsconfig.json
└── vercel.json           # Vercel configuration
```

## Tech Stack

- **Next.js 14** - React framework with static export
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling with custom Monokai theme
- **Formspree** - Static form handling (no backend needed)

## Customization

### Colors

Edit `tailwind.config.js` to modify the Monokai color palette.

### Products

Edit the `products` array in `app/page.tsx` to add/modify featured MVPs.

### SEO

Update meta tags in `app/layout.tsx` for your specific keywords and descriptions.

## License

MIT
