# Setup Instructions

## Step 1: Install Dependencies

Navigate to the project directory and install all required packages:

```bash
cd /Users/moudipajana/Desktop/framix-landing
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- All necessary type definitions

## Step 2: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the landing page.

## Step 3: Customize Images

Edit `app/page.tsx` and replace the `sampleImages` array with your own image URLs or local image paths.

For local images, place them in the `public/` folder and reference them like:
```typescript
{ src: '/images/component1.jpg', alt: 'Component 1' }
```

## Project Structure

```
framix-landing/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page with hero section
│   └── globals.css         # Global styles with Tailwind
├── components/
│   └── ParallaxCarousel.tsx # The reusable carousel component
├── public/                 # Static assets (create this folder for images)
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Component Usage

The `ParallaxCarousel` component accepts:

```typescript
interface ParallaxCarouselProps {
  images: CarouselImage[]  // Array of image objects
  className?: string       // Optional additional CSS classes
}

interface CarouselImage {
  src: string              // Image URL or path
  alt: string              // Alt text for accessibility
  width?: number           // Optional width
  height?: number          // Optional height
}
```

Example:
```tsx
import ParallaxCarousel, { CarouselImage } from '@/components/ParallaxCarousel'

const images: CarouselImage[] = [
  { src: '/image1.jpg', alt: 'UI Component 1' },
  { src: '/image2.jpg', alt: 'UI Component 2' },
]

<ParallaxCarousel images={images} className="my-custom-class" />
```

## Features Implemented

✅ 4 vertical columns (responsive: 2 mobile, 3 tablet, 4 desktop)  
✅ Infinite vertical auto-scrolling  
✅ Different scroll speeds per column (parallax effect)  
✅ Pause animation on hover  
✅ Smooth linear animation  
✅ Built with Framer Motion  
✅ TypeScript support  
✅ Tailwind CSS styling  

