'use client'

import { useState, useEffect, useRef } from 'react'

export default function WhatIsFramix() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const directionRef = useRef(1)
  const animationRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    const texts = ['600+ creators', '27000+ components', 'faster development']
    const lastIndex = texts.length - 1
    const stepDuration = 1000 // 1 second per step

    const animate = () => {
      setCurrentIndex((prevIndex) => {
        // Check if we need to reverse direction at boundaries
        if (prevIndex >= lastIndex && directionRef.current === 1) {
          directionRef.current = -1
          return lastIndex - 1
        } else if (prevIndex <= 0 && directionRef.current === -1) {
          directionRef.current = 1
          return 1
        }

        // Normal progression
        return prevIndex + directionRef.current
      })

      animationRef.current = setTimeout(animate, stepDuration)
    }

    // Start animation
    animationRef.current = setTimeout(animate, stepDuration)

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current)
      }
    }
  }, [])

  const translateY = -currentIndex * 40

  return (
    <section className="w-full bg-white py-16 lg:py-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="flex flex-col gap-6">
            {/* Heading */}
            <h2 
              className="text-4xl lg:text-5xl font-bold"
              style={{
                fontFamily: 'var(--font-manrope), Manrope, sans-serif',
              }}
            >
              <span className="text-black">What is </span>
              <span className="text-[#5B94FF]">FRAMIX</span>
              <span className="text-black"> ?</span>
            </h2>
            
            {/* Paragraph 1 */}
            <p 
              style={{
                fontFamily: 'var(--font-rubik), Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '-0.01em',
                color: '#333333',
              }}
            >
              Framix bridges the gap between creative vision and technical execution. We&apos;re not just another component library—we&apos;re a comprehensive ecosystem that empowers teams to build extraordinary digital experiences with unprecedented speed and quality.
            </p>
            
            {/* Paragraph 2 */}
            <p 
              style={{
                fontFamily: 'var(--font-rubik), Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '-0.01em',
                color: '#333333',
              }}
            >
              Our platform combines carefully crafted UI components, battle-tested design systems, and real-world project templates. Whether you&apos;re prototyping the next unicorn startup or scaling an enterprise application, Framix provides the foundation you need to succeed.
            </p>
            
            {/* Paragraph 3 */}
            <p 
              style={{
                fontFamily: 'var(--font-rubik), Rubik, sans-serif',
                fontWeight: 500,
                fontSize: '20px',
                lineHeight: '30px',
                letterSpacing: '-0.01em',
                color: '#333333',
              }}
            >
              Join a community of <span style={{ color: '#5B94FF' }}>600+</span> creators who have already accelerated their workflow and elevated their craft with Framix.
            </p>
          </div>
          
          {/* Right Column - Visual Element */}
          <div className="flex items-center justify-center">
            <div 
              className="relative"
              style={{
                width: '519px',
                height: '433px',
                backgroundColor: '#262626',
                borderRadius: '32px',
              }}
            >
              {/* Fixed viewport in center - only shows 40px height */}
              <div 
                className="absolute overflow-hidden"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '405px',
                  height: '40px',
                }}
              >
                {/* Animated text stack */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    transform: `translateY(${translateY}px)`,
                    transition: 'transform 0.6s ease-in-out',
                  }}
                >
                  <div 
                    className="text-item"
                    style={{
                      fontFamily: 'var(--font-manrope), Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '40px',
                      lineHeight: '40px',
                      letterSpacing: '-0.01em',
                      textAlign: 'center',
                      color: '#5B94FF',
                      width: '405px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    600+ creators
                  </div>
                  <div 
                    className="text-item"
                    style={{
                      fontFamily: 'var(--font-manrope), Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '40px',
                      lineHeight: '40px',
                      letterSpacing: '-0.01em',
                      textAlign: 'center',
                      color: '#5B94FF',
                      width: '405px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    27000+ components
                  </div>
                  <div 
                    className="text-item"
                    style={{
                      fontFamily: 'var(--font-manrope), Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '40px',
                      lineHeight: '40px',
                      letterSpacing: '-0.01em',
                      textAlign: 'center',
                      color: '#5B94FF',
                      width: '405px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    faster development
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

