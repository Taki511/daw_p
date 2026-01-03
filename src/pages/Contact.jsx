import React, { useState } from 'react';
import { Input } from '../components/forms/Input';
import { Textarea } from '../components/forms/Textarea';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
// import { eventsAPI } from '../services/api';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {

      // await eventsAPI.submitContactForm(formData);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '20px', textAlign: 'center' }}>
        Contact Us
      </h1>

      <Card>
        {success && (
          <div style={{
            backgroundColor: '#c6f6d5',
            color: '#22543d',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            Your message has been sent successfully! We will contact you soon.
          </div>
        )}

        <Input
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <Input
          label="Subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <Textarea
          label="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={6}
          required
        />

        <Button
          onClick={handleSubmit}
          disabled={loading}
          fullWidth
        >
          {loading ? 'Sending...' : 'Send Message'}
        </Button>
      </Card>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>Contact Information</h3>
        <p style={{ color: '#718096', marginBottom: '8px' }}>
          📧 Email: info@events.com
        </p>
        <p style={{ color: '#718096', marginBottom: '8px' }}>
          📞 Phone: +213 XXX XXX XXX
        </p>
        <p style={{ color: '#718096' }}>
          📍 Address: Algeria, Setif
        </p>
      </div>
    </div>
  );
};
