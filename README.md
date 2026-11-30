# NovaMind Genix Website

Professional startup website for NovaMind Genix - Child Safety AI Platform with Robotics Features.

## Features

- **Hero Section** - Animated phone mockup carousel, floating particles, CTAs
- **Features** - 7 feature cards with tier badges (Free/Premium)
- **Tech Stack** - 6 categories: AI/ML, Mobile, Backend, Robotics, Safety, Infrastructure
- **How It Works** - 3-step process with connecting timeline
- **Team** - 4 team members with hover social links
- **Pricing** - Free, Premium (₹199/mo), Lifetime (₹4,999)
- **Footer** - Newsletter signup, trust badges, social links

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Design System

- **Primary Color**: Dangerous Green (#00E676)
- **Dark Theme**: Near-black backgrounds with glass morphism
- **Animations**: fadeIn, slideUp, scaleIn, glowPulse, floatSlow
- **Typography**: Inter font with custom display headlines

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Manual Deploy

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page composing all sections
│   └── globals.css     # Global styles & animations
├── components/
│   ├── Navigation.tsx  # Responsive nav with mobile menu
│   ├── Hero.tsx        # Hero with phone carousel
│   ├── Features.tsx    # 7 feature cards
│   ├── TechStack.tsx   # 6 tech categories
│   ├── HowItWorks.tsx  # 3-step process
│   ├── Team.tsx        # Team members
│   ├── Pricing.tsx     # 3 pricing tiers
│   └── Footer.tsx      # Footer with newsletter
```

## Customization

### Colors

Edit `tailwind.config.js`:
- `primary`: Dangerous green palette
- `dark`: Dark theme colors

### Content

Update component data arrays:
- `features` in `Features.tsx`
- `techCategories` in `TechStack.tsx`
- `steps` in `HowItWorks.tsx`
- `teamMembers` in `Team.tsx`
- `pricingTiers` in `Pricing.tsx`

## Performance

- Static generation for all pages
- Optimized images with Next.js Image
- Code splitting by route
- Minimal JS bundle (~157kB first load)

## License

MIT License - Built for NovaMind Genix