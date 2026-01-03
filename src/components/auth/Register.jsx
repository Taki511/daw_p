import React, { useState } from 'react';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';
import { Button } from '../common/Button';
import { Checkbox } from '../forms/Checkbox';
// import { authAPI, utils } from '../../services/api';

export const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: '',
    terms: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const roleOptions = [
    { value: 'participant', label: 'Participant' },
    { value: 'organizer', label: 'organizer' },
    { value: 'evaluator', label: 'evaluator' },
    { value: 'speaker', label: 'speaker' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required ';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 Characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Password isnt identical';
    }
    if (!formData.role) newErrors.role = 'User type is required';
    if (!formData.terms) newErrors.terms = 'You must accept Terms and Conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    try {
      
      // const response = await authAPI.register(formData);
      // utils.saveAuthToken(response.token);
      // window.location.href = '/dashboard';


      console.log('Registration data:', formData);
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Registration Succeed! ');
      
    } catch (err) {
      setErrors({ submit: err.message || 'Registration Failed , try again' });
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      backgroundColor: '#f7fafc'
    },
    card: {
      backgroundColor: 'white',
      padding: '40px',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      width: '100%',
      maxWidth: '450px'
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#2d3748',
      marginBottom: '8px'
    },
    subtitle: {
      fontSize: '16px',
      color: '#718096'
    },
    error: {
      backgroundColor: '#fed7d7',
      color: '#c53030',
      padding: '12px 16px',
      borderRadius: '8px',
      marginBottom: '20px',
      textAlign: 'center',
      fontSize: '14px'
    },
    loginLink: {
      textAlign: 'center',
      marginTop: '24px'
    },
    text: {
      color: '#718096',
      fontSize: '14px'
    },
    link: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: '600'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Create New Account</h1>
          <p style={styles.subtitle}>Join SciEvents</p>
        </div>

        <div>
          {errors.submit && (
            <div style={styles.error}>{errors.submit}</div>
          )}

          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
          />

          <Input
            label=" Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+213 XXX XXX XXX"
          />

          <Select
            label="User Type"
            name="role"
            value={formData.role}
            onChange={handleChange}
            options={roleOptions}
            error={errors.role}
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            required
          />

          <Checkbox
            label="I Accept Terms And Conditions"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
            error={errors.terms}
          />

          <Button
            onClick={handleSubmit}
            variant="primary"
            size="large"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Create Account'}
          </Button>

          <div style={styles.loginLink}>
            <span style={styles.text}>Already Have an account </span>
            <a href="/login" style={styles.link}>Login</a>
          </div>
        </div>
      </div>
    </div>
  );
};
