# Framix Landing Page

A modern landing page built with Next.js, TypeScript, Tailwind CSS, and Framer Motion featuring a parallax auto-scrolling carousel component.

## Features

- **ParallaxCarousel Component**: A reusable React component with:
  - 4 vertical columns (responsive: 2 on mobile, 3 on tablet, 4 on desktop)
  - Infinite vertical auto-scrolling
  - Different scroll speeds per column (parallax effect)
  - Pause on hover
  - Smooth linear animations
  - Built with Framer Motion

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
framix-landing/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   └── ParallaxCarousel.tsx  # Carousel component
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Usage

```tsx
import ParallaxCarousel, { CarouselImage } from '@/components/ParallaxCarousel'

const images: CarouselImage[] = [
  { src: '/image1.jpg', alt: 'Description 1' },
  { src: '/image2.jpg', alt: 'Description 2' },
  // ... more images
]

<ParallaxCarousel images={images} />
```

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

