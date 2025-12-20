'use client'

import { useEffect, useRef, useMemo } from 'react'
import Image from 'next/image'

interface FloatingComponentGalleryProps {
  images: Array<{ src: string | any; alt: string }>
  columns?: number
  speed?: number
}

export default function FloatingComponentGallery({
  images,
  columns = 4,
  speed = 0.5,
}: FloatingComponentGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const columnRefs = useRef<(HTMLDivElement | null)[]>([])
  const animationRef = useRef<number>()
  const startTimeRef = useRef<number>(0)
  const pauseStartTimeRef = useRef<number>(0)
  const totalPausedTimeRef = useRef<number>(0)
  const isPausedRef = useRef(false)

  // Memoize column images to prevent recalculation on every render
  const duplicatedColumnImages = useMemo(() => {
    // Split images into columns
    const imagesPerColumn = Math.ceil(images.length / columns)
    const columnImages: Array<Array<{ src: string | any; alt: string }>> = []
    
    for (let i = 0; i < columns; i++) {
      const columnData: Array<{ src: string | any; alt: string }> = []
      for (let j = 0; j < imagesPerColumn; j++) {
        const imageIndex = (i * imagesPerColumn + j) % images.length
        columnData.push(images[imageIndex])
      }
      columnImages.push(columnData)
    }

    // Duplicate images per column for seamless looping
    return columnImages.map((colImages) => [
      ...colImages,
      ...colImages,
      ...colImages,
    ])
  }, [images, columns])

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const itemHeight = 124 // Fixed height
    const gap = 12 // gap-3 = 12px
    const itemHeightWithGap = itemHeight + gap

    // Calculate phase offsets (0%, 25%, 50%, 75% of column content height)
    const columnContentHeights = duplicatedColumnImages.map(
      (colImages) => colImages.length * itemHeightWithGap
    )
    
    // Calculate phase offsets: each column starts at a different percentage
    // 0%, 25%, 50%, 75% of one column's content height
    const baseColumnHeight = columnContentHeights[0] || itemHeightWithGap * 3
    const phaseOffsets = Array.from({ length: columns }, (_, i) => 
      (baseColumnHeight * i) / columns
    )

    // Initialize start time
    startTimeRef.current = performance.now()
    totalPausedTimeRef.current = 0

    const animate = () => {
      if (isPausedRef.current) {
        animationRef.current = requestAnimationFrame(animate)
        return
      }

      // Calculate elapsed time (accounting for pause time)
      const currentTime = performance.now()
      const elapsedTime = (currentTime - startTimeRef.current - totalPausedTimeRef.current) / 1000 // Convert to seconds
      
      // Calculate base position from time (pixels per second)
      const pixelsPerSecond = speed * 60 // Convert frame-based speed to pixels per second
      const basePosition = elapsedTime * pixelsPerSecond

      // Animate each column independently with time-based modulo motion
      columnRefs.current.forEach((columnRef, colIndex) => {
        if (!columnRef) return

        const columnContent = columnRef.querySelector('.column-content') as HTMLElement
        if (!columnContent) return

        const columnHeight = columnContentHeights[colIndex]
        const loopHeight = columnHeight / 3 // Loop at 1/3 of total height for seamless effect

        // Direction derived from column index: even = down (1), odd = up (-1)
        const direction = colIndex % 2 === 0 ? 1 : -1

        // Calculate position using modulo with phase offset and direction
        let rawPosition = (basePosition * direction + phaseOffsets[colIndex]) % loopHeight
        // Handle negative modulo for upward scrolling
        if (rawPosition < 0) {
          rawPosition = rawPosition + loopHeight
        }
        const position = rawPosition

        columnContent.style.transform = `translateY(-${position}px)`
      })

      // Continue animation with single RAF
      animationRef.current = requestAnimationFrame(animate)
    }

    // Start animation
    animationRef.current = requestAnimationFrame(animate)

    // Pause on hover
    const handleMouseEnter = () => {
      if (!isPausedRef.current) {
        pauseStartTimeRef.current = performance.now()
        isPausedRef.current = true
      }
    }

    const handleMouseLeave = () => {
      if (isPausedRef.current) {
        // Add the pause duration to total paused time
        totalPausedTimeRef.current += performance.now() - pauseStartTimeRef.current
        isPausedRef.current = false
      }
      if (!animationRef.current) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    container.addEventListener('mouseenter', handleMouseEnter)
    container.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      container.removeEventListener('mouseenter', handleMouseEnter)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [duplicatedColumnImages, columns, speed])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[600px] lg:h-[700px] overflow-hidden"
    >
      <div
        className="grid gap-3 lg:gap-4 justify-center"
        style={{
          gridTemplateColumns: `repeat(${columns}, 124px)`,
          paddingTop: '79px',
        }}
      >
        {duplicatedColumnImages.map((colImages, colIndex) => {
          const imageSrc = (img: { src: string | any; alt: string }) => 
            typeof img.src === 'string' ? img.src : img.src

          return (
            <div
              key={`column-${colIndex}`}
              ref={(el) => {
                columnRefs.current[colIndex] = el
              }}
              className="relative h-full overflow-hidden"
            >
              <div className="column-content flex flex-col gap-3 lg:gap-4">
                {colImages.map((image, index) => (
                  <div
                    key={`${image.alt}-${colIndex}-${index}`}
                    className="gallery-item relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20"
                    style={{
                      width: '124px',
                      height: '124px',
                      flexShrink: 0,
                      willChange: 'transform',
                    }}
                  >
                    <Image
                      src={imageSrc(image)}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="124px"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

