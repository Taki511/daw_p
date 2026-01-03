export const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {

      // const userData = await authAPI.getProfile();
      // setUser(userData);


      await new Promise(resolve => setTimeout(resolve, 1000));
      setUser({
        name: 'أحمد محمد',
        email: 'ahmed@example.com',
        phone: '+213 555 123 456',
        role: 'منظم',
        joinDate: '2024-01-15',
        eventsOrganized: 5,
        eventsAttended: 12
      });
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>Profile</h1>
        <Button onClick={() => window.location.href = '/profile/edit'}>
         Edit Profile
        </Button>
      </div>

      <div style={styles.card}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
          <div style={styles.avatar}>
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
              {user.name}
            </h2>
            <p style={{ color: '#718096' }}>{user.role}</p>
          </div>
        </div>

        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Email</span>
            <span style={styles.infoValue}>{user.email}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Phone Number</span>
            <span style={styles.infoValue}>{user.phone}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Join Date</span>
            <span style={styles.infoValue}>{new Date(user.joinDate).toLocaleDateString('ar')}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Organized Events</span>
            <span style={styles.infoValue}>{user.eventsOrganized}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Participated Events</span>
            <span style={styles.infoValue}>{user.eventsAttended}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
