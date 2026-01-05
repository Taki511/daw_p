import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Input } from '../forms/Input';
import { Textarea } from '../forms/Textarea';
import { Checkbox } from '../forms/Checkbox';

export const RegisterEvent = () => {
  const { eventId, workshopId } = useParams();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    jobTitle: '',
    specialRequirements: '',
    dietaryRestrictions: '',
    accommodation: false
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = '  Full name is required';
    if (!formData.email.trim()) newErrors.email = '   Email is required';
    if (!formData.phone.trim()) newErrors.phone = '  Phone number is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    try {

      // await registrationAPI.registerForEvent(eventId, formData);
      
      console.log('Registering for event:', formData);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('! Registration Succeed , you will get confirmation by email     .');
      window.location.href = '/registrations';
      
    } catch (err) {
      alert('    registratio failed , try again .');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
         Registration in Event 
      </h1>

      <Card>
        <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#edf2f7', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
            📋  Important Infos
          </h3>
          <ul style={{ fontSize: '14px', color: '#2d3748', lineHeight: '1.8', paddingRight: '20px' }}>
            <li>Registration is free to participate in Event    </li>
            <li>     You will recieve confirmation in 24 hours </li>
            <li>Id is required in the day of Event     </li>
            <li>  -   Place are limited</li>
          </ul>
        </div>

        <Input
          label=" Fullname "
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          error={errors.fullName}
          required
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input
            label="Email "
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <Input
            label="Phone Number "
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input
            label="Organization"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            placeholder="اختياري"
          />

          <Input
            label=" Job Title"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="اختياري"
          />
        </div>

        <Textarea
          label=" Special Requirements"
          name="specialRequirements"
          value={formData.specialRequirements}
          onChange={handleChange}
          rows={3}
          placeholder="إذا كان لديك أي متطلبات خاصة (اختياري)"
        />

        <Input
          label=" Dietary Restrictions"
          name="dietaryRestrictions"
          value={formData.dietaryRestrictions}
          onChange={handleChange}
          placeholder="مثال: نباتي، حساسية من المكسرات (اختياري)"
        />

        <Checkbox
          label="Accomodation "
          name="accommodation"
          checked={formData.accommodation}
          onChange={handleChange}
        />

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            size="large"
          >
            {loading ? 'Registration ...' : ' Confirm registration'}
          </Button>
          <Button
            variant="secondary"
            size="large"
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
};
