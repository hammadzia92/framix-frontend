import Image from 'next/image'
import logo from '@/components/images/logo.png'

export default function Footer() {
  return (
    <footer className="w-full" style={{ background: '#EBEBEB' }}>
      {/* Top separator - black bar and blue line */}
      <div className="w-full bg-black" style={{ height: '1px' }} />
      <div className="w-full" style={{ height: '1px', background: '#5B94FF' }} />
      
      {/* Footer Content */}
      <div 
        className="mx-auto"
        style={{ 
          maxWidth: '1280px',
          width: '100%',
          paddingTop: '64px',
          paddingBottom: '64px',
          paddingLeft: '80px',
          paddingRight: '80px',
        }}
      >
        <div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-24"
          style={{
            alignItems: 'flex-start',
          }}
        >
          {/* Logo + Description Column */}
          <div className="flex flex-col">
            <div style={{ marginBottom: '12px' }}>
              <Image
                src={logo}
                alt="Framix Logo"
                width={95}
                height={14}
                className="object-contain"
              />
            </div>
            <p
              style={{
                fontFamily: 'Rubik, sans-serif',
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '14px',
                letterSpacing: '-0.01em',
                color: '#686868',
                textAlign: 'left',
                margin: 0,
                maxWidth: '315px',
              }}
            >
              The curated hub for UI components and creative projects.
            </p>
          </div>

          {/* Products Column */}
          <div className="flex flex-col">
            <h3
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '18px',
                lineHeight: '14px',
                letterSpacing: '-0.01em',
                textAlign: 'left',
                color: '#000000',
                margin: '0 0 12px 0',
                padding: 0,
              }}
            >
              Products
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Components', 'UI Kits', 'Templates', 'Pricing'].map((item, index) => (
                <li key={item} style={{ marginBottom: index < 3 ? '8px' : '0' }}>
                  <a
                    href={item === 'Components' ? '/components' : item === 'Pricing' ? '/pricing' : '#'}
                    className="hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '14px',
                      letterSpacing: '-0.01em',
                      textAlign: 'left',
                      color: '#686868',
                      textDecoration: 'none',
                      display: 'block',
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="flex flex-col">
            <h3
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '18px',
                lineHeight: '14px',
                letterSpacing: '-0.01em',
                textAlign: 'left',
                color: '#000000',
                margin: '0 0 12px 0',
                padding: 0,
              }}
            >
              Resources
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Documentations', 'Case Studies', 'Blog', 'Community'].map((item, index) => (
                <li key={item} style={{ marginBottom: index < 3 ? '8px' : '0' }}>
                  <a
                    href={item === 'Blog' ? '/blogs' : '#'}
                    className="hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '14px',
                      letterSpacing: '-0.01em',
                      textAlign: 'left',
                      color: '#686868',
                      textDecoration: 'none',
                      display: 'block',
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="flex flex-col">
            <h3
              style={{
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '18px',
                lineHeight: '14px',
                letterSpacing: '-0.01em',
                textAlign: 'left',
                color: '#000000',
                margin: '0 0 12px 0',
                padding: 0,
              }}
            >
              Company
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['About', 'Career', 'Contact', 'Legal'].map((item, index) => (
                <li key={item} style={{ marginBottom: index < 3 ? '8px' : '0' }}>
                  <a
                    href="#"
                    className="hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: 'Rubik, sans-serif',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '14px',
                      letterSpacing: '-0.01em',
                      textAlign: 'left',
                      color: '#686868',
                      textDecoration: 'none',
                      display: 'block',
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
