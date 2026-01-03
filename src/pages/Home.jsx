import React from 'react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

export const Home = () => {
  const features = [
    { icon: '📅', title: 'Event Management', desc: 'Organize your events easily and professionally' },
    { icon: '📄', title: 'Scientific Papers', desc: 'Submit and evaluate scientific research' },
    { icon: '🎓', title: 'Workshops', desc: 'Participate in interactive workshops' },
    { icon: '📊', title: 'Comprehensive Reports', desc: 'Get detailed reports and analytics' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.container}>
          <h1 style={styles.heroTitle}>Event & Conference Management Platform</h1>
          <p style={styles.heroSubtitle}>
            A comprehensive system for organizing and managing scientific events and conferences
          </p>
          <div style={styles.heroButtons}>
            <Button size="large" onClick={() => window.location.href = '/register'}>
              Get Started
            </Button>
            <Button size="large" variant="outline" onClick={() => window.location.href = '/events'}>
              Browse Events
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>?What We Offer</h2>
          <div style={styles.featuresGrid}>
            {features.map((feature, index) => (
              <Card key={index} hoverable>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                    {feature.icon}
                  </div>
                  <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>
                    {feature.title}
                  </h3>
                  <p style={{ color: '#718096', fontSize: '14px' }}>
                    {feature.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.cta}>
        <div style={styles.container}>
          <h2 style={{ fontSize: '32px', marginBottom: '16px', color: 'white' }}>
            ?Ready to Get Started
          </h2>
          <p style={{ fontSize: '18px', marginBottom: '24px', color: 'rgba(255,255,255,0.9)' }}>
            Join thousands of users who use our platform
          </p>
          <Button size="large" variant="primary" onClick={() => window.location.href = '/register'}>
            Create Free Account
          </Button>
        </div>
      </section>
    </div>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '100px 20px',
    textAlign: 'center'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px'
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '20px'
  },
  heroSubtitle: {
    fontSize: '20px',
    marginBottom: '40px',
    opacity: 0.9
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  features: {
    padding: '80px 20px',
    backgroundColor: '#f7fafc'
  },
  sectionTitle: {
    fontSize: '36px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '48px'
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px'
  },
  cta: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '80px 20px',
    textAlign: 'center'
  }
};