export const MySubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {

      // const data = await papersAPI.getMySubmissions();
      // setSubmissions(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmissions([
        {
          id: 1,
          title: 'تطبيقات الذكاء الاصطناعي في التعليم',
          status: 'under_review',
          submittedDate: '2024-02-15',
          eventName: 'مؤتمر الذكاء الاصطناعي 2024'
        },
        {
          id: 2,
          title: 'تحليل البيانات الضخمة في الصحة',
          status: 'accepted',
          submittedDate: '2024-01-20',
          eventName: 'مؤتمر علم البيانات'
        },
        {
          id: 3,
          title: 'أمن الشبكات اللاسلكية',
          status: 'rejected',
          submittedDate: '2024-01-10',
          eventName: 'ندوة الأمن السيبراني',
          feedback: 'البحث بحاجة لمزيد من التجارب العملية'
        }
      ]);
    } catch (err) {
      console.error('Failed to fetch submissions:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'accepted': return '#48bb78';
      case 'rejected': return '#f56565';
      case 'under_review': return '#ed8936';
      default: return '#718096';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'accepted': return 'Accepted';
      case 'rejected': return 'Rejected';
      case 'under_review': return 'Under review ';
      default: return status;
    }
  };

  if (loading) return <Loading />;

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={styles.header}>
        <h1 style={styles.title}> Submitted Papers</h1>
        <Button onClick={() => window.location.href = '/papers/submit'}>
        Submit New Paper
        </Button>
      </div>

      {submissions.length === 0 ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📄</div>
            <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>لم تقدم أي أبحاث بعد</h3>
            <p style={{ color: '#718096', marginBottom: '24px' }}>ابدأ بتقديم بحثك الأول</p>
            <Button onClick={() => window.location.href = '/papers/submit'}>
               Submit Paper
            </Button>
          </div>
        </Card>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {submissions.map(submission => (
            <Card key={submission.id} hoverable>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '16px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#2d3748' }}>
                      {submission.title}
                    </h3>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: '600',
                      backgroundColor: getStatusColor(submission.status) + '20',
                      color: getStatusColor(submission.status)
                    }}>
                      {getStatusText(submission.status)}
                    </span>
                  </div>
                  
                  <p style={{ fontSize: '14px', color: '#718096', marginBottom: '12px' }}>
                    Event: {submission.eventName}
                  </p>
                  
                  <p style={{ fontSize: '13px', color: '#a0aec0' }}>
                    Submission Date : {new Date(submission.submittedDate).toLocaleDateString('ar')}
                  </p>

                  {submission.feedback && (
                    <div style={{ 
                      marginTop: '12px', 
                      padding: '12px', 
                      backgroundColor: '#fff5f5', 
                      borderRadius: '8px',
                      borderRight: '3px solid #f56565'
                    }}>
                      <strong style={{ fontSize: '13px', color: '#c53030' }}>ملاحظات التقييم:</strong>
                      <p style={{ fontSize: '14px', color: '#742a2a', marginTop: '4px' }}>
                        {submission.feedback}
                      </p>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Button 
                    size="small"
                    onClick={() => window.location.href = `/papers/${submission.id}`}
                  >
                      Show details
                  </Button>
                  {submission.status === 'under_review' && (
                    <Button 
                      size="small"
                      variant="outline"
                      onClick={() => window.location.href = `/papers/${submission.id}/edit`}
                    >
                      Edit
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
