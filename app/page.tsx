'use client'

import { Search, Download, Star, Users, Code, BookOpen, Heart } from 'lucide-react'
import Image from 'next/image'
import FloatingComponentGallery from '@/components/FloatingComponentGallery'
import TrustBar from '@/components/TrustBar'
import WhatIsFramix from '@/components/WhatIsFramix'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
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
import userLoveIcon from '@/components/images/iconoir_user-love.png'
import author1 from '@/components/images/author1.jpg'
import author2 from '@/components/images/author2.jpg'
import vectorIcon from '@/components/images/lucide/Vector.png'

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

  return (
    <>
    <main className="min-h-screen bg-white" style={{ scrollBehavior: 'smooth' }}>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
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

      {/* Everything You Need Section */}
      <section className="w-full py-20 lg:py-32" style={{ background: '#262626' }}>
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          {/* Main Heading */}
          <div className="text-center mb-16">
            <h2 
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                fontSize: '36px',
                lineHeight: '100%',
                letterSpacing: '0%',
                color: '#FFFFFF',
                marginBottom: '24px',
              }}
            >
              Everything you need to{' '}
              <span style={{ color: '#5B94FF' }}>build faster</span>
            </h2>
            <p 
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '-1%',
                color: '#BFBFBF',
                textAlign: 'center',
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              From initial concept to production deployment, Framix provides the tools, components, and guidance to streamline every step of your design and development process.
            </p>
          </div>

          {/* Feature Row 1: Premium Component Library */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 lg:mb-32">
            {/* Left: Text Content */}
            <div className="space-y-6">
              <h3 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#FFFFFF',
                }}
              >
                Premium Component Library
              </h3>
              <p 
                style={{
                  fontFamily: 'Rubik, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '30px',
                  letterSpacing: '-1%',
                  color: 'rgba(255, 255, 255, 0.8)',
                }}
              >
                Access over <span style={{ color: '#5B94FF' }}>600+ meticulously crafted components</span> built with modern frameworks. Each component is production-ready, accessible, and follows industry best practices.
              </p>
              <ul className="space-y-3" style={{ listStyle: 'none', padding: 0 }}>
                <li 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 400,
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '-1%',
                    color: 'rgba(255, 255, 255, 0.7)',
                    paddingLeft: '24px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  React, Vue, Angular, and Svelte support
                </li>
                <li 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 500,
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '-1%',
                    color: 'rgba(255, 255, 255, 0.7)',
                    paddingLeft: '24px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  Fully customizable with CSS variables
                </li>
                <li 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 500,
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '-1%',
                    color: 'rgba(255, 255, 255, 0.7)',
                    paddingLeft: '24px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  WCAG AA accessibility compliance
                </li>
              </ul>
        </div>
            {/* Right: Video 1 */}
            <div className="relative overflow-hidden" style={{ width: '519px', height: '402px', borderRadius: '32px' }}>
              <video
                src="/videos/video1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full"
                style={{ objectFit: 'cover', borderRadius: '32px' }}
              />
            </div>
          </div>

          {/* Feature Row 2: Lightning-Fast Development */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Video 2 */}
            <div className="relative overflow-hidden lg:order-1" style={{ width: '519px', height: '402px', borderRadius: '32px' }}>
              <video
                src="/videos/video2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full"
                style={{ objectFit: 'cover', borderRadius: '32px' }}
              />
            </div>
            {/* Right: Text Content */}
            <div className="space-y-6 lg:order-2">
              <h3 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#FFFFFF',
                }}
              >
                Lightning-Fast Development
              </h3>
              <p 
                style={{
                  fontFamily: 'Rubik, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '30px',
                  letterSpacing: '-1%',
                  color: 'rgba(255, 255, 255, 0.8)',
                }}
              >
                Reduce development time by up to <span style={{ color: '#5B94FF' }}>80%</span> with our optimized build tools, intelligent code generation, and seamless integration workflows.
              </p>
              <ul className="space-y-3" style={{ listStyle: 'none', padding: 0 }}>
                <li 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 400,
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '-1%',
                    color: 'rgba(255, 255, 255, 0.7)',
                    paddingLeft: '24px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  One-click component installation
                </li>
                <li 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 500,
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '-1%',
                    color: 'rgba(255, 255, 255, 0.7)',
                    paddingLeft: '24px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  Auto-generated TypeScript definitions
                </li>
                <li 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 500,
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '-1%',
                    color: 'rgba(255, 255, 255, 0.7)',
                    paddingLeft: '24px',
                    position: 'relative',
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  Hot reload with style preservation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Framix Resources Section */}
      <section className="w-full bg-white py-20 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                fontSize: '36px',
                lineHeight: '100%',
                letterSpacing: '0%',
                color: '#000000',
                marginBottom: '16px',
              }}
            >
              Explore <span style={{ color: '#5B94FF' }}>Framix Resources</span>
            </h2>
            <p 
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '-1%',
                color: '#464646',
                textAlign: 'center',
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              Dive deeper into our comprehensive collection of design systems, case studies, and workflow optimization tools that power the world&apos;s best digital products.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: UI Kit Collections */}
            <div className="space-y-6">
              <h3 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#000000',
                }}
              >
                Complete UI Kit Collections
              </h3>
              <p 
                style={{
                  fontFamily: 'Rubik, sans-serif',
                  fontWeight: 400,
                  fontSize: '20px',
                  lineHeight: '30px',
                  letterSpacing: '-1%',
                  color: '#6B6B6B',
                }}
              >
                Our UI kits are more than just collections of components—they&apos;re complete design languages that tell cohesive stories. Each kit includes comprehensive documentation, usage guidelines, and real-world implementation examples from successful products.
              </p>
              
              {/* UI Kit Grid */}
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#000000',
                      marginBottom: '8px',
                    }}
                  >
                    SaaS Dashboard Kit
                  </h4>
                  <p 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 600,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#6B6B6B',
                    }}
                  >
                    120+ components, 15 page templates
                  </p>
                </div>
                <div>
                  <h4 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#000000',
                      marginBottom: '8px',
                    }}
                  >
                    Mobile App Kit
                  </h4>
                  <p 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 600,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#6B6B6B',
                    }}
                  >
                    150+ components, 30 screens
                  </p>
                </div>
                <div>
                  <h4 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#000000',
                      marginBottom: '8px',
                    }}
                  >
                    E-commerce Kit
                  </h4>
                  <p 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 600,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#6B6B6B',
                    }}
                  >
                    200+ components, 25 page templates
                  </p>
                </div>
                <div>
                  <h4 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#000000',
                      marginBottom: '8px',
                    }}
                  >
                    Marketing Site Kit
                  </h4>
                  <p 
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 600,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '0%',
                      color: '#6B6B6B',
                    }}
                  >
                    80+ components, 12 landing pages
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Statistics Cards */}
            <div className="flex flex-col gap-6">
              <div 
                className="flex items-center gap-4 p-6"
                style={{
                  width: '519px',
                  height: '160px',
                  background: '#1A1A1A',
                  borderRadius: '32px',
                  boxShadow: '0px 4px 8px 0px rgba(0, 0, 0, 0.25)',
                }}
              >
                <div className="flex items-center justify-center flex-shrink-0" style={{ width: '24px', height: '24px' }}>
                  <Download className="w-6 h-6 text-white" />
                </div>
                <span 
                  style={{
                    width: '238px',
                    height: '38px',
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 700,
                    fontSize: '28px',
                    lineHeight: '100%',
                    letterSpacing: '2%',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  2.1M+ Downloads
                </span>
              </div>
              <div 
                className="flex items-center gap-4 p-6"
                style={{
                  width: '519px',
                  height: '160px',
                  background: '#1A1A1A',
                  borderRadius: '32px',
                  boxShadow: '0px 4px 8px 0px rgba(0, 0, 0, 0.25)',
                }}
              >
                <div className="flex items-center justify-center flex-shrink-0" style={{ width: '24px', height: '24px' }}>
                  <Image 
                    src={userLoveIcon}
                    alt="User Love"
                    width={24}
                    height={24}
                    style={{ filter: 'brightness(0) invert(1)', objectFit: 'contain' }}
                  />
                </div>
                <span 
                  style={{
                    width: '238px',
                    height: '38px',
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 700,
                    fontSize: '28px',
                    lineHeight: '100%',
                    letterSpacing: '2%',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  4.7/5 Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose your Framix Plan Section */}
      <section 
        className="w-full flex items-center justify-center"
        style={{ 
          background: '#262626',
        }}
      >
        <div 
          className="mx-auto px-6 lg:px-12"
          style={{
            width: '100%',
            maxWidth: '1440px',
            minHeight: '813px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Header */}
          <div className="text-center mb-16 w-full">
            <h2 
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                fontSize: '48px',
                lineHeight: '56px',
                letterSpacing: '-0.01em',
                color: '#FFFFFF',
                marginBottom: '16px',
              }}
            >
              Choose your <span style={{ color: '#5B94FF' }}>Framix Plan</span>
            </h2>
            <p 
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '28px',
                letterSpacing: '-0.01em',
                color: 'rgba(255, 255, 255, 0.8)',
                maxWidth: '700px',
                margin: '0 auto',
              }}
            >
              Start free and upgrade as your team grows. All plans include our core component library.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="flex gap-8 justify-center items-start w-full">
            {/* Free Plan */}
            <div 
              className="relative p-8 flex flex-col"
              style={{
                width: '411px',
                height: '574px',
                background: '#FFFFFF',
                borderRadius: '40px',
                boxShadow: '0px 0px 36px 2px rgba(91, 148, 255, 0.29)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <h3 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#000000',
                  marginBottom: '8px',
                }}
              >
                Free
              </h3>
              <div 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#000000',
                  marginBottom: '16px',
                }}
              >
                $0<span style={{ fontSize: '20px', fontWeight: 400 }}>/month</span>
              </div>
              <p 
                style={{
                  fontFamily: 'Rubik, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '36px',
                  letterSpacing: '-1%',
                  color: '#6B6B6B',
                  marginBottom: '24px',
                }}
              >
                Perfect for individual designers and developers getting started with modern UI development. Access essential components and basic design systems to kickstart your projects.
              </p>
              <ul className="space-y-3 mb-8" style={{ listStyle: 'none', padding: 0 }}>
                {['100+ basic components', '3 UI kit downloads per month', 'Community support', 'Basic documentation'].map((feature) => (
                  <li 
                    key={feature}
                    style={{
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      letterSpacing: '-0.01em',
                      color: '#6B6B6B',
                      paddingLeft: '24px',
                      position: 'relative',
                    }}
                  >
                    <span style={{ position: 'absolute', left: 0 }}>•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex justify-center">
                <button 
                  className="transition-all duration-250 ease-out hover:opacity-90"
                  style={{
                    width: '315px',
                    height: '32px',
                    background: 'transparent',
                    color: '#000000',
                    border: '1px solid #E0E0E0',
                    cursor: 'pointer',
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '18px',
                    letterSpacing: '-1%',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  Get Started for free
                </button>
              </div>
            </div>

            {/* Pro Plan */}
            <div 
              className="relative p-8 flex flex-col"
              style={{
                width: '411px',
                height: '574px',
                background: '#FFFFFF',
                borderRadius: '40px',
                boxShadow: '0px 0px 36px 2px rgba(91, 148, 255, 0.29)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Most Popular Badge */}
              <div 
                className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full"
                style={{
                  background: '#5B94FF',
                  borderRadius: '20px',
                }}
              >
                <span 
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 600,
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#FFFFFF',
                  }}
                >
                  Most Popular
                </span>
              </div>
              <h3 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#000000',
                  marginBottom: '8px',
                }}
              >
                Pro
              </h3>
              <div 
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '28px',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  color: '#000000',
                  marginBottom: '16px',
                }}
              >
                $29<span style={{ fontSize: '20px', fontWeight: 400 }}>/month</span>
              </div>
              <p 
                style={{
                  fontFamily: 'Rubik, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '36px',
                  letterSpacing: '-1%',
                  color: '#6B6B6B',
                  marginBottom: '24px',
                }}
              >
                Designed for professional teams and growing companies who need advanced components, premium support, and unlimited access to our complete design system library.
              </p>
              <ul className="space-y-3 mb-8" style={{ listStyle: 'none', padding: 0 }}>
                {['500+ premium components', 'Unlimited UI kit downloads', 'Priority support & feedback', 'Advanced customization tools', 'Team collaboration features', 'Commercial license included'].map((feature) => (
                  <li 
                    key={feature}
                    style={{
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '24px',
                      letterSpacing: '-0.01em',
                      color: '#6B6B6B',
                      paddingLeft: '24px',
                      position: 'relative',
                    }}
                  >
                    <span style={{ position: 'absolute', left: 0 }}>•</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex justify-center" style={{ paddingBottom: '32px' }}>
                <button 
                  className="transition-all duration-250 ease-out hover:opacity-90"
                  style={{
                    width: '315px',
                    height: '32px',
                    background: '#5B94FF',
                    color: '#FFFFFF',
                    border: '1px solid',
                    borderColor: 'rgba(91, 148, 255, 0.3)',
                    cursor: 'pointer',
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '18px',
                    letterSpacing: '-1%',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  Upgrade to PRO
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Framix Community Section */}
      <section className="w-full bg-white py-20 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          {/* Header Block - Full width, centered */}
          <div className="text-center mb-16">
            <h2 
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 700,
                fontSize: '48px',
                lineHeight: '56px',
                letterSpacing: '-0.01em',
                color: '#000000',
                marginBottom: '16px',
              }}
            >
              Join the <span style={{ color: '#5B94FF' }}>Framix Community</span>
            </h2>
            <p 
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '18px',
                lineHeight: '28px',
                letterSpacing: '-0.01em',
                color: '#6B6B6B',
                maxWidth: '800px',
                margin: '0 auto',
              }}
            >
              Framix is more than a product—it&apos;s a thriving ecosystem of creators, innovators, and problem-solvers who are shaping the future of digital design.
            </p>
          </div>

          {/* Main Content Grid - 2 columns with left wider than right */}
          <div 
            className="grid"
            style={{
              gridTemplateColumns: 'repeat(12, 1fr)',
              gap: '0',
              columnGap: '120px',
            }}
          >
            {/* Left Column: Paragraphs + Feature Cards (wider - 7 columns) */}
            <div 
              className="col-span-12 lg:col-span-7"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              {/* Paragraphs */}
              <div className="space-y-6">
                <p 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '28px',
                    letterSpacing: '-0.01em',
                    color: '#6B6B6B',
                  }}
                >
                  Our community represents the heart of what makes Framix special. When you join Framix, you&apos;re not just getting access to components—you&apos;re becoming part of a global network of <span style={{ color: '#5B94FF', fontWeight: 600 }}>600+ designers and developers</span> who share knowledge, collaborate on projects, and push the boundaries of what&apos;s possible in digital design.
                </p>
                <p 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 400,
                    fontSize: '18px',
                    lineHeight: '28px',
                    letterSpacing: '-0.01em',
                    color: '#6B6B6B',
                  }}
                >
                  From weekly design challenges to monthly virtual meetups, from open-source contributions to mentorship programs, the Framix community is where careers are accelerated and lifelong connections are made.
                </p>
              </div>

              {/* Feature Cards - 4 columns grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: '10px', width: '100%' }}>
                {[
                  { icon: Users, title: 'Active Discord', description: '8,200+ daily active members' },
                  { icon: Code, title: 'Open Source', description: '45+ community projects' },
                  { icon: BookOpen, title: 'Learning Resources', description: '150+ tutorials and guides' },
                  { icon: Heart, title: 'Monthly Events', description: 'Workshops & networking' },
                ].map((feature, index) => {
                  const IconComponent = feature.icon
                  return (
                    <div 
                      key={index}
                      className="rounded-2xl flex flex-col items-center justify-center"
                      style={{
                        width: '100%',
                        maxWidth: '204px',
                        height: '116px',
                        background: '#EAEAEA',
                        borderRadius: '20px',
                        paddingTop: '20px',
                        paddingRight: '31px',
                        paddingBottom: '20px',
                        paddingLeft: '31px',
                        gap: '10px',
                      }}
                    >
                      <IconComponent 
                        className="text-[#5B94FF]" 
                        style={{ 
                          width: '32px',
                          height: '32px',
                          margin: 0,
                          flexShrink: 0,
                        }} 
                      />
                      <h4 
                        style={{
                          fontFamily: 'Manrope, sans-serif',
                          fontWeight: 700,
                          fontSize: '16px',
                          lineHeight: '100%',
                          letterSpacing: '2%',
                          textAlign: 'center',
                          color: '#000000',
                          margin: 0,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {feature.title}
                      </h4>
                      <p 
                        style={{
                          fontFamily: 'Rubik, sans-serif',
                          fontWeight: 400,
                          fontSize: '12px',
                          lineHeight: '100%',
                          letterSpacing: '2%',
                          textAlign: 'center',
                          color: '#6B6B6B',
                          margin: 0,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Testimonials (narrower - 5 columns, pushed right) */}
            <div 
              className="col-span-12 lg:col-span-5 flex flex-col"
              style={{ 
                gap: '10px',
                paddingLeft: '0',
              }}
            >
              {/* Testimonial 1 */}
              <div 
                className="rounded-3xl flex flex-col"
                style={{
                  width: '100%',
                  maxWidth: '411px',
                  minHeight: '172px',
                  background: '#242424',
                  borderRadius: '20px',
                  padding: '16px',
                  gap: '10px',
                }}
              >
                {/* Title */}
                <h4 
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '2%',
                    color: '#FFFFFF',
                    margin: 0,
                  }}
                >
                  Framix transformed our workflow
                </h4>
                
                {/* Quote */}
                <p 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 300,
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '3%',
                    color: '#D3D3D3',
                    margin: 0,
                    flex: 1,
                  }}
                >
                  &quot;We reduced our design-to-development handoff time by 70%  and <br/> our customers love the consistent experience across all <br/> touchpoints.&quot;
                </p>
                
                {/* Footer: Avatar + Author Details */}
                <div className="flex items-center gap-3" style={{ marginTop: 'auto' }}>
                  <div 
                    className="rounded-full overflow-hidden flex-shrink-0"
                    style={{ 
                      width: '39px',
                      height: '39px',
                      borderRadius: '50%',
                    }}
                  >
                    <Image 
                      src={author1}
                      alt="Sarah Chen"
                      width={39}
                      height={39}
                      className="w-full h-full object-cover"
                      style={{ borderRadius: '50%' }}
                    />
                  </div>
                  <div>
                    <div 
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 700,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '2%',
                        color: '#5B94FF',
                      }}
                    >
                      Sarah Chen
                    </div>
                    <div 
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 500,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '2%',
                        color: '#D3D3D3',
                      }}
                    >
                      Lead Designer at Stripe
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div 
                className="rounded-3xl flex flex-col"
                style={{
                  width: '100%',
                  maxWidth: '411px',
                  minHeight: '172px',
                  background: '#242424',
                  borderRadius: '20px',
                  padding: '16px',
                  gap: '10px',
                }}
              >
                {/* Title */}
                <h4 
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '2%',
                    color: '#FFFFFF',
                    margin: 0,
                  }}
                >
                  Best investment we&apos;ve made
                </h4>
                
                {/* Quote */}
                <p 
                  style={{
                    fontFamily: 'Rubik, sans-serif',
                    fontWeight: 300,
                    fontSize: '12px',
                    lineHeight: '100%',
                    letterSpacing: '2%',
                    color: '#D3D3D3',
                    margin: 0,
                    flex: 1,
                  }}
                >
                  &quot;The component quality and documentation is unmatched. Our <br/> entire team was productive within days of adopting Framix.&quot;
                </p>
                
                {/* Footer: Avatar + Author Details */}
                <div className="flex items-center gap-3" style={{ marginTop: 'auto' }}>
                  <div 
                    className="rounded-full overflow-hidden flex-shrink-0"
                    style={{ 
                      width: '39px',
                      height: '39px',
                      borderRadius: '50%',
                    }}
                  >
                    <Image 
                      src={author2}
                      alt="Marcus Rodriguez"
                      width={39}
                      height={39}
                      className="w-full h-full object-cover"
                      style={{ borderRadius: '50%' }}
                    />
                  </div>
                  <div>
                    <div 
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 700,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '2%',
                        color: '#5B94FF',
                      }}
                    >
                      Marcus Rodriguez
                    </div>
                    <div 
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 500,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '2%',
                        color: '#D3D3D3',
                      }}
                    >
                      CTO at Linear
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strap Section */}
      <section 
        className="w-full py-20 lg:py-32 flex items-center justify-center relative"
        style={{
          background: '#262626',
        }}
      >
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.4'/%3E%3C/svg%3E")`,
            opacity: 0.15,
            mixBlendMode: 'overlay',
            zIndex: 0,
          }}
        />
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl text-center relative z-10">
          <h2 
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 700,
              fontSize: '36px',
              lineHeight: '100%',
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
              marginBottom: '16px',
            }}
          >
            Start Creating with <span style={{ color: '#5B94FF' }}>Framix</span> Today
          </h2>
          <p 
            style={{
              fontFamily: 'Rubik, sans-serif',
              fontWeight: 400,
              fontSize: '20px',
              lineHeight: '30px',
              letterSpacing: '-0.01em',
              color: '#BFBFBF',
              marginBottom: '32px',
              maxWidth: '800px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            Join 600+ designers & developers who are already accelerating their workflow, shipping faster, and building better products with Framix.
          </p>
          <div className="flex justify-center mb-6">
            <button 
              className="transition-all duration-250 ease-out hover:opacity-90"
              style={{
                width: '158px',
                height: '32px',
                background: '#5B94FF',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '16px',
                cursor: 'pointer',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Get Started
              <Image 
                src={vectorIcon}
                alt="Arrow"
                width={10}
                height={10}
                style={{
                  width: '10px',
                  height: '10px',
                  marginLeft: '8px',
                  border: '2px solid',
                  borderColor: 'transparent',
                }}
              />
            </button>
          </div>
          <p 
            style={{
              fontFamily: 'Rubik, sans-serif',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '20px',
              letterSpacing: '-0.01em',
              color: 'rgba(255, 255, 255, 0.6)',
            }}
          >
            No credit card required • Start building in minutes • Cancel anytime
          </p>
        </div>
      </section>

    </main>
    <Footer />
    </>
  )
}

