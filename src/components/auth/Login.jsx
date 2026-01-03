import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../forms/Input';
import { Button } from '../common/Button';

export const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {

      // const response = await authAPI.login(formData.email, formData.password);
      // localStorage.setItem('authToken', response.token);
      // localStorage.setItem('userRole', response.user.role);
      

      

      await new Promise(resolve => setTimeout(resolve, 1000));

      let role = 'participant';
      let username = 'participant';

      if (formData.email.includes('admin')) {
        role = 'admin';
        username = 'admin';
      } else if (formData.email.includes('organizer')) {
        role = 'organizer';
        username = 'organizer';
      } else if (formData.email.includes('evaluator')) {
        role = 'evaluator';
        username = 'evaluator';
      }

      localStorage.setItem('authToken', 'demo-token-12345');
      localStorage.setItem('userRole', role);
      localStorage.setItem('userName', username);


      if (role === 'admin') {
        navigate('/admin/papers');
      } else if (role === 'organizer') {
        navigate('/organizer/dashboard');
      } else if (role === 'evaluator') {
        navigate('/evaluator/dashboard');
      } else {
        navigate('/');
      }

    } catch (err) {
      setErrors({ submit: err.message || 'Login failed , Check infos and try again' });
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
      maxWidth: '400px'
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
    registerLink: {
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
    },
    forgotPassword: {
      textAlign: 'left',
      marginBottom: '20px'
    },
    demoNote: {
      backgroundColor: '#e6fffa',
      border: '1px solid #38b2ac',
      borderRadius: '8px',
      padding: '12px',
      marginBottom: '20px',
      fontSize: '12px',
      color: '#234e52',
      textAlign: 'right',
      lineHeight: '1.6'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Login</h1>
          <p style={styles.subtitle}>Welcome to SciEvents</p>
        </div>



        <form onSubmit={handleSubmit}>
          {errors.submit && (
            <div style={styles.error}>{errors.submit}</div>
          )}

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <Input
            label="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
          />

          <div style={styles.forgotPassword}>
            <a href="/forgot-password" style={styles.link}>?Forgot password</a>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Login...' : 'Login'}
          </Button>

          <div style={styles.registerLink}>
            <span style={styles.text}>Dont't Have an account yet?</span>
            <a href="/register" style={styles.link}>Create New Account</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
