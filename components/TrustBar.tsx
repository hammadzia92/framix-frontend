import Image from 'next/image'
import figmaLogo from '@/components/images/figma.png'
import frameLogo from '@/components/images/frame.png'
import htmlLogo from '@/components/images/html.png'
import shopLogo from '@/components/images/shop.png'
import webflowLogo from '@/components/images/webflow.png'
import wordpressLogo from '@/components/images/wordpress.png'

export default function TrustBar() {
  return (
    <section className="w-full bg-[#262626] py-8 lg:py-12">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1280px]">
        <div className="flex flex-col items-center gap-8">
          {/* Trust Text */}
          <p 
            style={{
              fontFamily: 'var(--font-rubik), Rubik, sans-serif',
              fontWeight: 400,
              fontSize: '20px',
              lineHeight: '24px',
              letterSpacing: '-0.01em',
              color: '#F4F4F4',
            }}
          >
            Trusted by 10k+ designers & developers
          </p>
          
          {/* Brand Logos */}
          <div className="flex items-center justify-between w-full">
            {[
              { src: shopLogo, alt: 'Shopify' },
              { src: figmaLogo, alt: 'Figma' },
              { src: frameLogo, alt: 'Framer' },
              { src: webflowLogo, alt: 'Webflow' },
              { src: wordpressLogo, alt: 'WordPress' },
              { src: htmlLogo, alt: 'HTML' },
            ].map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center"
                style={{
                  width: '133px',
                  height: '44px',
                  opacity: 0.4,
                  filter: 'brightness(0) invert(1)',
                }}
              >
                <img
                  src={typeof logo.src === 'string' ? logo.src : logo.src.src}
                  alt={logo.alt}
                  className="object-contain"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

