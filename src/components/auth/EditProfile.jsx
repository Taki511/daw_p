export const EditProfile = () => {
  const [formData, setFormData] = useState({
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+213 555 123 456',
    bio: ''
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
      // await authAPI.updateProfile(formData);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess(true);
      setTimeout(() => {
        window.location.href = '/profile';
      }, 1500);
      
    } catch (err) {
      alert('Failed to update profile ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
        Edit Profile
      </h1>

      {success && (
        <div style={{ ...styles.error, backgroundColor: '#c6f6d5', color: '#22543d', borderColor: '#9ae6b4' }}>
          Profile Updated Successfully
        </div>
      )}

      <div style={styles.card}>
        <Input
          label="Full Name"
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
          label="Phone Number"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <Button 
            onClick={handleSubmit}
            disabled={loading}
            variant="primary"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button 
            onClick={() => window.location.href = '/profile'}
            variant="secondary"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};