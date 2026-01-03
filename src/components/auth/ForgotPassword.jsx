export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    setLoading(true);
    setError('');
    
    try {

      // await authAPI.forgotPassword(email);
      

      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
      
    } catch (err) {
      setError(err.message || 'Error has Occured , Please try Again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>✉️</div>
            <h2 style={{ fontSize: '24px', marginBottom: '16px', color: '#2d3748' }}>
              Password reset link sent
            </h2>
            <p style={{ color: '#718096', marginBottom: '24px', lineHeight: '1.6' }}>
              Check your email to change Password.
            </p>
            <Button onClick={() => window.location.href = '/login'}>
              Back to Login
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Forgot Password </h1>
          <p style={styles.subtitle}>Enter your email to change password</p>
        </div>

        <div>
          {error && <div style={styles.error}>{error}</div>}

          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            placeholder="example@email.com"
            required
          />

          <Button
            onClick={handleSubmit}
            variant="primary"
            size="large"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Link of reset'}
          </Button>

          <div style={styles.loginLink}>
            <a href="/login" style={styles.link}>← Back to Login</a>
          </div>
        </div>
      </div>
    </div>
  );
};
