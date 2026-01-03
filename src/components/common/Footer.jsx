export const Footer = () => {
  const footerStyle = {
    backgroundColor: '#2d3748',
    color: 'white',
    padding: '40px 0 20px',
    marginTop: '60px'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '40px',
    marginBottom: '30px'
  };

  const columnStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  };

  const headingStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '8px'
  };

  const linkStyle = {
    color: '#cbd5e0',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s'
  };

  const copyrightStyle = {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #4a5568',
    fontSize: '14px',
    color: '#cbd5e0'
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div style={gridStyle}>
          <div style={columnStyle}>
            <h3 style={headingStyle}>  SciEvents</h3>
            <p style={{ fontSize: '14px', color: '#cbd5e0', lineHeight: '1.6' }}>
            A Platform Dedicated for Conferences and Workshops managmaent
            </p>
          </div>

          <div style={columnStyle}>
            <h3 style={headingStyle}> Quick Links</h3>
            <a href="/" style={linkStyle}>Home</a>
            <a href="/events" style={linkStyle}>Conferences</a>
            <a href="/workshops" style={linkStyle}> Workshops</a>
            <a href="/about" style={linkStyle}> Who we are</a>
          </div>

          <div style={columnStyle}>
            <h3 style={headingStyle}>For Organizers</h3>
            <a href="/organizer/dashboard" style={linkStyle}> Dashboard</a>
            <a href="/organizer/create-event" style={linkStyle}> Create Conference</a>
            <a href="/organizer/events" style={linkStyle}>My Conferences</a>
          </div>

          <div style={columnStyle}>
            <h3 style={headingStyle}> Contact Us</h3>
            <a href="/contact" style={linkStyle}> Contact Form</a>
            <a href="mailto:info@events.com" style={linkStyle}>info@events.com</a>
            <a href="tel:+1234567890" style={linkStyle}>90 5778 213+  </a>
          </div>
        </div>

        <div style={copyrightStyle}>
          <p>© 2026 SciEvents All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};