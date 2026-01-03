export const MyCertificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {

      // const data = await certificatesAPI.getMyCertificates();
      // setCertificates(data);


      await new Promise(resolve => setTimeout(resolve, 1000));
      setCertificates([
        {
          id: 1,
          eventName: 'مؤتمر الذكاء الاصطناعي 2024',
          type: 'participation',
          issueDate: '2024-03-18',
          certificateNumber: 'AI-2024-001234'
        },
        {
          id: 2,
          eventName: 'ورشة البرمجة بلغة Python',
          type: 'completion',
          issueDate: '2024-03-10',
          certificateNumber: 'PY-2024-005678'
        }
      ]);
    } catch (err) {
      console.error('Failed to fetch certificates:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (certificateId) => {
    try {
      // await certificatesAPI.downloadCertificate(certificateId);
      console.log('Downloading certificate:', certificateId);
      alert('Certificate Will be downloaded');
    } catch (err) {
      alert('Failed to Download ');
    }
  };

  if (loading) return <Loading />;

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
        My Certificates
      </h1>

      {certificates.length === 0 ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎓</div>
            <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>No Certificates Yet </h3>
            <p style={{ color: '#718096', marginBottom: '24px' }}>
              Participate in Conferences or Workshops to get certificates
            </p>
            <Button onClick={() => window.location.href = '/events'}>
              Browse Events
            </Button>
          </div>
        </Card>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {certificates.map(cert => (
            <Card key={cert.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '20px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    backgroundColor: '#667eea20',
                    color: '#667eea',
                    marginBottom: '12px'
                  }}>
                    {cert.type === 'participation' ? 'Participation certification' : 'Certificate of completion '}
                  </div>

                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' }}>
                    {cert.eventName}
                  </h3>

                  <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px' }}>
                    📅 Release Date: {new Date(cert.issueDate).toLocaleDateString('ar')}
                  </div>

                  <div style={{ fontSize: '13px', color: '#a0aec0' }}>
                    Certificate Num: {cert.certificateNumber}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Button
                    size="small"
                    onClick={() => window.location.href = `/certificates/${cert.id}/preview`}
                  >
                    Preview
                  </Button>
                  <Button
                    size="small"
                    variant="outline"
                    onClick={() => handleDownload(cert.id)}
                  >
                    📥 Download
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
