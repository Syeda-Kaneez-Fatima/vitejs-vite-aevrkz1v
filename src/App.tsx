import { useState, type MouseEvent } from 'react';

export default function App() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isBtnHovered, setIsBtnHovered] = useState<boolean>(false);

  const offerings = [
    { label: 'Office of multiple', title: 'Collaborative & partnership' },
    { label: 'The proper UX-UI focus', title: 'We talk about our weight' },
    { label: 'Data based content', title: 'Piloting digital confidence' },
  ];

  return (
    <div
      style={{
        backgroundColor: '#fcfcfc',
        color: '#111111',
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        minHeight: '100vh',
        margin: 0,
        padding: 0,
        boxSizing: 'border-box',
        overflowX: 'hidden',
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 5%',
          maxWidth: '1200px',
          margin: '0 auto',
          flexWrap: 'wrap',
          gap: '15px',
        }}
      >
        <div
          style={{
            fontSize: '24px',
            fontWeight: '800',
            letterSpacing: '-1px',
          }}
        >
          Elementum
        </div>

        <div
          style={{
            display: 'flex',
            gap: 'clamp(15px, 3vw, 30px)',
            fontWeight: '500',
            fontSize: '14px',
            color: '#555',
            flexWrap: 'wrap',
          }}
        >
          {['Home', 'Studio', 'Services', 'Career', 'Blogs'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                textDecoration: 'none',
                color: 'inherit',
                transition: 'color 0.2s ease',
              }}
              onMouseOver={(e: MouseEvent<HTMLAnchorElement>) =>
                (e.currentTarget.style.color = '#000')
              }
              onMouseOut={(e: MouseEvent<HTMLAnchorElement>) =>
                (e.currentTarget.style.color = '#555')
              }
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onMouseEnter={() => setIsBtnHovered(true)}
          onMouseLeave={() => setIsBtnHovered(false)}
          style={{
            padding: '10px 24px',
            borderRadius: '30px',
            border: '1.5px solid #111',
            backgroundColor: isBtnHovered ? '#111' : 'transparent',
            color: isBtnHovered ? '#fff' : '#111',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontSize: '14px',
          }}
        >
          Contact
        </button>
      </nav>

      {/* HERO */}
      <section
        style={{
          textAlign: 'center',
          padding: 'clamp(60px, 10vh, 120px) 5%',
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '1px dashed #ff7ebb',
          }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: '15%',
            right: '5%',
            width: '40px',
            height: '40px',
            backgroundColor: '#8a5cf5',
            borderRadius: '0 0 0 100%',
          }}
        />

        <h1
          style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: '800',
            lineHeight: '1.2',
            marginBottom: '24px',
          }}
        >
          The thinkers and
          <br />
          doers were{' '}
          <span
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'inline-block',
            }}
          >
            changing
            <span
              style={{
                position: 'absolute',
                bottom: '5px',
                left: 0,
                width: '100%',
                height: '22%',
                backgroundColor: '#fff4a3',
                zIndex: -1,
              }}
            />
          </span>
          <br />
          the{' '}
          <span
            style={{
              padding: '2px 20px',
              border: '2px solid #111',
              borderRadius: '50px',
              fontStyle: 'italic',
              fontFamily: 'Georgia, serif',
              fontWeight: '400',
            }}
          >
            status
          </span>{' '}
          Quo with
        </h1>

        <p
          style={{
            color: '#666',
            maxWidth: '500px',
            margin: '0 auto 40px auto',
            lineHeight: '1.6',
          }}
        >
          We are a team of strategists, designers, communicators, researchers,
          and developers changing things for good.
        </p>
      </section>

      {/* OFFERINGS */}
      <section
        style={{
          padding: '60px 5%',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        <h2
          style={{
            fontSize: 'clamp(28px, 4vw, 36px)',
            fontWeight: '800',
            marginBottom: '40px',
          }}
        >
          What we <span style={{ fontStyle: 'italic' }}>can</span>
          <br />
          offer you!
        </h2>

        <div style={{ borderTop: '1px solid #e0e0e0' }}>
          {offerings.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '25px 10px',
                borderBottom: '1px solid #e0e0e0',
                cursor: 'pointer',
                backgroundColor:
                  hoveredIndex === index ? '#f7f7f7' : 'transparent',
              }}
            >
              <span
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  color: '#999',
                }}
              >
                {item.label}
              </span>

              <h3
                style={{
                  margin: 0,
                  flex: 1,
                  paddingLeft: '20px',
                }}
              >
                {item.title}
              </h3>

              <span>→</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: '#dff2eb',
          padding: '80px 5% 40px',
          borderRadius: '40px 40px 0 0',
          marginTop: '60px',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            marginBottom: '60px',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: '800',
              marginBottom: '24px',
            }}
          >
            Subscribe to
            <br />
            our newsletter
          </h2>

          <div
            style={{
              position: 'relative',
              maxWidth: '450px',
              margin: '0 auto',
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              style={{
                width: '100%',
                padding: '16px 25px',
                borderRadius: '40px',
                border: 'none',
                outline: 'none',
              }}
            />

            <button
              style={{
                position: 'absolute',
                right: '6px',
                top: '6px',
                backgroundColor: '#111',
                color: '#fff',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '30px',
                cursor: 'pointer',
              }}
            >
              Subscribe
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '30px',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            paddingTop: '40px',
          }}
        >
          <div>
            <h4>Company</h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Blog</a>
            </div>
          </div>

          <div>
            <h4>Terms & Policies</h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>

          <div>
            <h4>Follow Us</h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <p>hello@elementum.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
