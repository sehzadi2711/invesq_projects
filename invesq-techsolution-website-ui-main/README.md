# InvesQ - Premium Landing Page

Modern, responsive landing page built with Next.js 16 + TypeScript + Tailwind CSS v4.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Structure

```
app/              # Pages and layouts
components/       # Reusable components
  ├── ui/         # Button, Container, SectionLabel, StatCard
  ├── layout/     # Header
  └── sections/   # HeroSection, LogoCarousel, SolutionsSection
lib/              # Types and constants
public/assets/    # Images and logos
```

## Customize Content

Edit `lib/constants.ts`:
- Navigation items
- Hero content
- Solutions content  
- Brand logos

## Customize Styles

Edit `app/globals.css`:
```css
:root {
  --color-primary: #1e40af;
  --color-secondary: #7c3aed;
}
```

## Add Images

Place images in `public/assets/` and use:
```tsx
<Image src="/assets/image.jpg" alt="..." width={800} height={600} />
```

## Deploy

```bash
npm run build
npm start
```

Or deploy to Vercel with one click.
