'use client'

import { Search, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import logo from '@/components/images/logo.png'
import { useRef, useState, useEffect } from 'react'
import FloatingComponentGallery from '@/components/FloatingComponentGallery'
import TrustBar from '@/components/TrustBar'
import WhatIsFramix from '@/components/WhatIsFramix'
import image1 from '@/components/images/image1.png'
import image2 from '@/components/images/image2.png'
import image3 from '@/components/images/image3.png'
import image4 from '@/components/images/image4.png'
import image5 from '@/components/images/image5.png'
import image6 from '@/components/images/image6.png'
import image7 from '@/components/images/image7.png'
import image8 from '@/components/images/image8.png'
import image9 from '@/components/images/image9.png'
import image10 from '@/components/images/image10.png'
import image11 from '@/components/images/image11.png'
import image12 from '@/components/images/image12.png'
import image13 from '@/components/images/image13.png'
import image14 from '@/components/images/image14.png'
import image15 from '@/components/images/image15.png'
import image16 from '@/components/images/image16.png'
import image17 from '@/components/images/image17.png'
import image18 from '@/components/images/image18.png'
import image19 from '@/components/images/image19.png'
import image20 from '@/components/images/image20.png'

// Component images array using images 1-20
const componentImages = [
  { src: image1, alt: 'UI Component 1' },
  { src: image2, alt: 'UI Component 2' },
  { src: image3, alt: 'UI Component 3' },
  { src: image4, alt: 'UI Component 4' },
  { src: image5, alt: 'UI Component 5' },
  { src: image6, alt: 'UI Component 6' },
  { src: image7, alt: 'UI Component 7' },
  { src: image8, alt: 'UI Component 8' },
  { src: image9, alt: 'UI Component 9' },
  { src: image10, alt: 'UI Component 10' },
  { src: image11, alt: 'UI Component 11' },
  { src: image12, alt: 'UI Component 12' },
  { src: image13, alt: 'UI Component 13' },
  { src: image14, alt: 'UI Component 14' },
  { src: image15, alt: 'UI Component 15' },
  { src: image16, alt: 'UI Component 16' },
  { src: image17, alt: 'UI Component 17' },
  { src: image18, alt: 'UI Component 18' },
  { src: image19, alt: 'UI Component 19' },
  { src: image20, alt: 'UI Component 20' },
]

export default function Home() {
  const homeRef = useRef<HTMLDivElement>(null)
  const componentsRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const blogsRef = useRef<HTMLDivElement>(null)
  const pricingRef = useRef<HTMLDivElement>(null)
  
  const [activeNav, setActiveNav] = useState('home')
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 79 })
  const [scrollY, setScrollY] = useState(0)
  const navButtonRefs = {
    home: useRef<HTMLButtonElement>(null),
    components: useRef<HTMLButtonElement>(null),
    projects: useRef<HTMLButtonElement>(null),
    blogs: useRef<HTMLButtonElement>(null),
    pricing: useRef<HTMLButtonElement>(null),
  }
  const navContainerRef = useRef<HTMLDivElement>(null)
  const buttonPositionsRef = useRef<Record<string, { left: number; width: number }>>({})
  const isProgrammaticScrollRef = useRef(false)

  const calculateButtonPosition = (navKey: string): { left: number; width: number } | null => {
    const buttonRef = navButtonRefs[navKey as keyof typeof navButtonRefs]
    const container = navContainerRef.current
    
    if (buttonRef.current && container) {
      const buttonRect = buttonRef.current.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()
      const left = buttonRect.left - containerRect.left
      const width = buttonRect.width
      return { left, width }
    }
    return null
  }

  const updateSliderPosition = (navKey: string) => {
    // Update active nav for text color change
    setActiveNav(navKey)
    
    // Calculate and update position based on scroll
    const position = calculateButtonPosition(navKey)
    if (position) {
      buttonPositionsRef.current[navKey] = position
      setSliderStyle(position)
    }
  }

  useEffect(() => {
    // Initialize slider position and cache all button positions
    const navKeys = ['home', 'components', 'projects', 'blogs', 'pricing'] as const
    
    const initializePositions = () => {
      navKeys.forEach((key) => {
        const position = calculateButtonPosition(key)
        if (position) {
          buttonPositionsRef.current[key] = position
        }
      })
      
      // Set initial slider position
      const homePosition = buttonPositionsRef.current['home']
      if (homePosition) {
        setSliderStyle(homePosition)
        setActiveNav('home')
      }
    }
    
    // Wait for DOM to be ready
    requestAnimationFrame(initializePositions)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update active nav based on scroll position and track scroll for navbar effects
  useEffect(() => {
    const handleScroll = () => {
      // Early return if programmatic scroll is active
      if (isProgrammaticScrollRef.current) {
        setScrollY(window.scrollY)
        return
      }
      
      setScrollY(window.scrollY)
      
      const sections = [
        { ref: homeRef, key: 'home' },
        { ref: componentsRef, key: 'components' },
        { ref: projectsRef, key: 'projects' },
        { ref: blogsRef, key: 'blogs' },
        { ref: pricingRef, key: 'pricing' },
      ]

      const scrollPosition = window.scrollY + 150 // Offset for sticky header

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.ref.current) {
          const sectionTop = section.ref.current.offsetTop
          if (scrollPosition >= sectionTop) {
            updateSliderPosition(section.key)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const scrollToSection = (ref: React.RefObject<HTMLDivElement>, navKey: string) => {
    // Set flag to disable scroll-based nav updates during programmatic scroll
    isProgrammaticScrollRef.current = true
    
    // Update slider position smoothly on click (will transition via transform)
    updateSliderPosition(navKey)
    
    if (ref.current) {
      const headerOffset = 100 // Account for sticky header
      const elementPosition = ref.current.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset

      // Use requestAnimationFrame for smoother animation
      const startPosition = window.scrollY
      const distance = offsetPosition - startPosition
      const duration = 800 // 800ms animation
      let start: number | null = null

      const step = (timestamp: number) => {
        if (!start) start = timestamp
        const progress = timestamp - start
        const percentage = Math.min(progress / duration, 1)
        
        // Easing function for smooth animation
        const ease = percentage < 0.5 
          ? 2 * percentage * percentage 
          : 1 - Math.pow(-2 * percentage + 2, 2) / 2

        window.scrollTo(0, startPosition + distance * ease)

        if (percentage < 1) {
          requestAnimationFrame(step)
        } else {
          // Re-enable scroll listener after animation completes
          isProgrammaticScrollRef.current = false
        }
      }

      requestAnimationFrame(step)
    } else {
      // If ref is not available, re-enable immediately
      isProgrammaticScrollRef.current = false
    }
  }

  return (
    <main className="min-h-screen bg-white" style={{ scrollBehavior: 'smooth' }}>
      {/* Header */}
      <header className="w-full pt-6 px-5 lg:px-20 sticky top-0 z-50" style={{ background: 'transparent' }}>
        <nav 
          className="mx-auto flex items-center justify-between transition-all duration-300 relative"
          style={{
            maxWidth: '1280px',
            width: '100%',
            height: '56px',
            borderRadius: '48px',
            padding: '12px 24px',
            gap: '10px',
            background: 'linear-gradient(135deg, rgba(243, 243, 243, 0.4) 0%, rgba(255, 255, 255, 0.35) 100%)',
            backdropFilter: 'blur(20px) saturate(150%)',
            WebkitBackdropFilter: 'blur(20px) saturate(150%)',
            border: '1px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0px 8px 32px 0px rgba(0, 0, 0, 0.1), 0px 2px 8px 0px rgba(0, 0, 0, 0.05)',
          }}
        >
          {/* Noise texture overlay */}
          <div
            className="absolute inset-0 rounded-[48px] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.4'/%3E%3C/svg%3E")`,
              opacity: 0.15,
              mixBlendMode: 'overlay',
            }}
          />
          {/* Logo */}
          <div className="flex items-center relative z-10">
            <Image
              src={logo}
              alt="Framix Logo"
              width={161}
              height={24}
              className="object-contain"
            />
          </div>
          
          {/* Navigation Links */}
          <div ref={navContainerRef} className="hidden md:flex items-center gap-2.5 relative z-10">
            {/* Sliding Background Indicator */}
            <div
              className="absolute bg-[#5B94FF] rounded-[15px] transition-all duration-300 ease-out"
              style={{
                width: `${sliderStyle.width}px`,
                height: '30px',
                transform: `translateX(${sliderStyle.left}px)`,
                zIndex: 0,
                willChange: 'transform, width',
              }}
            />
            
            <button
              ref={navButtonRefs.home}
              onClick={() => scrollToSection(homeRef, 'home')}
              className="relative z-10 px-4 py-2 transition-colors"
              style={{
                width: '79px',
                height: '30px',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'home' ? 'white' : '#0B0B0B',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== 'home') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== 'home') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
            >
              Home
            </button>
            <button
              ref={navButtonRefs.components}
              onClick={() => scrollToSection(componentsRef, 'components')}
              className="relative z-10 px-4 py-2 transition-colors"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'components' ? 'white' : '#0B0B0B',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== 'components') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== 'components') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
            >
              Components
            </button>
            <button
              ref={navButtonRefs.projects}
              onClick={() => scrollToSection(projectsRef, 'projects')}
              className="relative z-10 px-4 py-2 transition-colors"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'projects' ? 'white' : '#0B0B0B',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== 'projects') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== 'projects') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
            >
              Projects
            </button>
            <button
              ref={navButtonRefs.blogs}
              onClick={() => scrollToSection(blogsRef, 'blogs')}
              className="relative z-10 px-4 py-2 transition-colors"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'blogs' ? 'white' : '#0B0B0B',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== 'blogs') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== 'blogs') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
            >
              Blogs
            </button>
            <button
              ref={navButtonRefs.pricing}
              onClick={() => scrollToSection(pricingRef, 'pricing')}
              className="relative z-10 px-4 py-2 transition-colors"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'pricing' ? 'white' : '#0B0B0B',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== 'pricing') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== 'pricing') {
                  e.currentTarget.style.color = '#0B0B0B'
                }
              }}
            >
              Pricing
            </button>
          </div>
          
          {/* Search and CTA */}
          <div className="flex items-center gap-4 relative z-10">
            {/* Search icon with dashed line */}
            <div className="relative flex flex-col items-center">
              <Search className="w-5 h-5 text-gray-600 cursor-pointer relative z-10" />
            </div>
            <button 
              className="flex items-center justify-center text-white transition-all duration-250 ease-out hover:opacity-90"
              style={{
                width: '158px',
                height: '32px',
                borderRadius: '16px',
                padding: '4px 4px 4px 10px',
                gap: '8px',
                background: '#5B94FF',
                boxShadow: '0px 2px 4px 0px rgba(22, 22, 22, 0.4)',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
              }}
            >
              Get Started
              <ArrowUpRight className="w-4 h-4" />
            </button>
        </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div ref={homeRef} className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                fontSize: '80px',
                lineHeight: '88px',
                letterSpacing: '-0.01em',
                color: '#000000',
              }}
            >
              Build faster with{' '}
              <span style={{ color: '#669BFF' }}>premium components</span>
            </h1>
            
            <p 
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '20px',
                lineHeight: '24px',
                letterSpacing: '-0.01em',
                color: '#6B6B6B',
              }}
            >
              Access <span style={{ color: '#5B94FF' }}>27,000+</span> meticulously crafted UI components, design systems, and templates. Ship exceptional products faster than ever before.
            </p>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-[17px] top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10 pointer-events-none" />
              <input
                type="text"
                placeholder="Search 27,000+ components, ui kits, and more"
                className="w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 placeholder-gray-400"
                style={{
                  maxWidth: '641px',
                  height: '58px',
                  borderRadius: '1000px',
                  border: '1px solid #E0E0E0',
                  paddingTop: '17px',
                  paddingRight: '37px',
                  paddingBottom: '17px',
                  paddingLeft: '50px',
                  background: '#FFFFFF',
                }}
              />
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="text-white transition-all duration-250 ease-out hover:opacity-90 font-medium"
                style={{
                  width: '202px',
                  height: '50px',
                  borderRadius: '100px',
                  padding: '15px 31px',
                  gap: '10px',
                  background: '#5B94FF',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                Start Building Now
              </button>
              <button 
                className="text-blue-500 transition-all duration-250 ease-out hover:bg-blue-50 font-medium bg-white whitespace-nowrap"
                style={{
                  width: '202px',
                  height: '50px',
                  borderRadius: '100px',
                  border: '2px solid #5B94FF',
                  padding: '15px 21px',
                  gap: '10px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  whiteSpace: 'nowrap',
                }}
              >
                Browse Live Previews
              </button>
            </div>
          </div>

          {/* Right Content - Component Grid */}
          <div className="relative">
            <FloatingComponentGallery 
              images={componentImages} 
              columns={4}
              speed={1.2}
            />
            
          </div>
        </div>
      </div>

      {/* Trust Strip */}
      <TrustBar />

      {/* What is FRAMIX Section */}
      <WhatIsFramix />

      {/* Components Section */}
      <div ref={componentsRef} className="min-h-screen container mx-auto px-6 lg:px-12 py-12 lg:py-16 flex items-center">
        <div>
          <h2 className="text-4xl font-bold text-black mb-8">Components</h2>
          <p className="text-gray-600 text-lg">Browse our collection of premium UI components.</p>
        </div>
      </div>

      {/* Projects Section */}
      <div ref={projectsRef} className="min-h-screen container mx-auto px-6 lg:px-12 py-12 lg:py-16 flex items-center">
        <div>
          <h2 className="text-4xl font-bold text-black mb-8">Projects</h2>
          <p className="text-gray-600 text-lg">Explore our featured projects and templates.</p>
        </div>
      </div>

      {/* Blogs Section */}
      <div ref={blogsRef} className="min-h-screen container mx-auto px-6 lg:px-12 py-12 lg:py-16 flex items-center">
        <div>
          <h2 className="text-4xl font-bold text-black mb-8">Blogs</h2>
          <p className="text-gray-600 text-lg">Read our latest articles and tutorials.</p>
        </div>
          </div>

      {/* Pricing Section */}
      <div ref={pricingRef} className="min-h-screen container mx-auto px-6 lg:px-12 py-12 lg:py-16 flex items-center">
        <div>
          <h2 className="text-4xl font-bold text-black mb-8">Pricing</h2>
          <p className="text-gray-600 text-lg">Choose the plan that works for you.</p>
        </div>
      </div>
    </main>
  )
}

