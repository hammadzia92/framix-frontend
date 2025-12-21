'use client'

import { Search, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import logo from '@/components/images/logo.png'
import { useRef, useState, useEffect, useCallback } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [activeNav, setActiveNav] = useState('home')
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 79 })
  const [scrollY, setScrollY] = useState(0)
  
  const navButtonRefs = {
    home: useRef<HTMLDivElement>(null),
    components: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    blogs: useRef<HTMLDivElement>(null),
    pricing: useRef<HTMLDivElement>(null),
  }
  const navContainerRef = useRef<HTMLDivElement>(null)
  const buttonPositionsRef = useRef<Record<string, { left: number; width: number }>>({})
  const isNavigatingRef = useRef(false)
  const isInitializedRef = useRef(false)

  const calculateButtonPosition = useCallback((navKey: string): { left: number; width: number } | null => {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const updateSliderPosition = useCallback((navKey: string) => {
    // Update active nav state immediately
    setActiveNav(navKey)
    
    // Use cached position if available for instant smooth transition
    const cachedPosition = buttonPositionsRef.current[navKey]
    if (cachedPosition) {
      setSliderStyle(cachedPosition)
    } else {
      // Fallback: calculate position (should only happen on initial mount)
      const position = calculateButtonPosition(navKey)
      if (position) {
        buttonPositionsRef.current[navKey] = position
        setSliderStyle(position)
      }
    }
  }, [calculateButtonPosition])

  // Initialize all button positions once on mount
  useEffect(() => {
    if (isInitializedRef.current) return
    
    const navKeys = ['home', 'components', 'projects', 'blogs', 'pricing'] as const
    
    const initializePositions = () => {
      // Measure all button positions
      navKeys.forEach((key) => {
        const position = calculateButtonPosition(key)
        if (position) {
          buttonPositionsRef.current[key] = position
        }
      })
      
      // Set initial active nav and slider position based on current route
      const pathToNav: Record<string, string> = {
        '/': 'home',
        '/components': 'components',
        '/projects': 'projects',
        '/blogs': 'blogs',
        '/pricing': 'pricing',
      }
      const navKey = pathToNav[pathname] || 'home'
      const cachedPosition = buttonPositionsRef.current[navKey]
      
      if (cachedPosition) {
        setActiveNav(navKey)
        setSliderStyle(cachedPosition)
      }
      
      isInitializedRef.current = true
    }
    
    // Wait for DOM to be ready
    requestAnimationFrame(initializePositions)
  }, [pathname, calculateButtonPosition])

  // Sync with pathname changes ONLY when not navigating via click
  useEffect(() => {
    // Skip if we're in the middle of a click navigation
    if (isNavigatingRef.current) {
      isNavigatingRef.current = false
      return
    }
    
    // Skip if not initialized yet
    if (!isInitializedRef.current) return
    
    const pathToNav: Record<string, string> = {
      '/': 'home',
      '/components': 'components',
      '/projects': 'projects',
      '/blogs': 'blogs',
      '/pricing': 'pricing',
    }
    const navKey = pathToNav[pathname] || 'home'
    
    // Only update if different from current active nav
    if (navKey !== activeNav) {
      const cachedPosition = buttonPositionsRef.current[navKey]
      if (cachedPosition) {
        setActiveNav(navKey)
        setSliderStyle(cachedPosition)
      }
    }
  }, [pathname, activeNav])

  // Track scroll for navbar effects
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (navKey: string) => {
    // Set flag to prevent pathname useEffect from interfering
    isNavigatingRef.current = true
    
    // Update slider position immediately using cached position
    updateSliderPosition(navKey)
    
    // Reset flag after a short delay to allow route change to complete
    setTimeout(() => {
      isNavigatingRef.current = false
    }, 100)
  }

  return (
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
          background: scrollY > 50 
            ? 'linear-gradient(135deg, rgba(243, 243, 243, 0.7) 0%, rgba(255, 255, 255, 0.6) 100%)'
            : 'linear-gradient(135deg, rgba(243, 243, 243, 0.4) 0%, rgba(255, 255, 255, 0.35) 100%)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          boxShadow: scrollY > 50 
            ? '0px 8px 32px 0px rgba(0, 0, 0, 0.1), 0px 2px 8px 0px rgba(0, 0, 0, 0.05)'
            : '0px 8px 32px 0px rgba(0, 0, 0, 0.1), 0px 2px 8px 0px rgba(0, 0, 0, 0.05)',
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
        <Link href="/" className="flex items-center relative z-10">
          <Image
            src={logo}
            alt="Framix Logo"
            width={161}
            height={24}
            className="object-contain"
          />
        </Link>
        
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
          
          <div
            ref={navButtonRefs.home}
            className="relative z-10"
            style={{
              width: '79px',
              height: '30px',
            }}
          >
            <Link
              href="/"
              onClick={() => handleNavClick('home')}
              className="px-4 py-2 transition-colors block"
              style={{
                width: '100%',
                height: '100%',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'home' ? 'white' : '#0B0B0B',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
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
            </Link>
          </div>
          <div
            ref={navButtonRefs.components}
            className="relative z-10"
          >
            <Link
              href="/components"
              onClick={() => handleNavClick('components')}
              className="px-4 py-2 transition-colors block"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'components' ? 'white' : '#0B0B0B',
                textDecoration: 'none',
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
            </Link>
          </div>
          <div
            ref={navButtonRefs.projects}
            className="relative z-10"
          >
            <Link
              href="/projects"
              onClick={() => handleNavClick('projects')}
              className="px-4 py-2 transition-colors block"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'projects' ? 'white' : '#0B0B0B',
                textDecoration: 'none',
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
            </Link>
          </div>
          <div
            ref={navButtonRefs.blogs}
            className="relative z-10"
          >
            <Link
              href="/blogs"
              onClick={() => handleNavClick('blogs')}
              className="px-4 py-2 transition-colors block"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'blogs' ? 'white' : '#0B0B0B',
                textDecoration: 'none',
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
            </Link>
          </div>
          <div
            ref={navButtonRefs.pricing}
            className="relative z-10"
          >
            <Link
              href="/pricing"
              onClick={() => handleNavClick('pricing')}
              className="px-4 py-2 transition-colors block"
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '100%',
                letterSpacing: '0.02em',
                color: activeNav === 'pricing' ? 'white' : '#0B0B0B',
                textDecoration: 'none',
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
            </Link>
          </div>
        </div>
          
        {/* Search and CTA */}
        <div className="flex items-center gap-4 relative z-10">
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
  )
}
