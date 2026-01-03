export const QAPanel = ({ sessionId }) => {
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchQuestions();
    
    // Poll for new questions every 5 seconds
    const interval = setInterval(fetchQuestions, 5000);
    return () => clearInterval(interval);
  }, [sessionId]);

  const fetchQuestions = async () => {
    try {

      // const data = await interactiveAPI.getQuestions(sessionId);
      // setQuestions(data);

      // Mock data
      setQuestions([
        { id: 1, question: 'ما هي أفضل لغة برمجة للذكاء الاصطناعي؟', author: 'أحمد', votes: 15, answered: false },
        { id: 2, question: 'كيف يمكن تطبيق الذكاء الاصطناعي في التعليم؟', author: 'فاطمة', votes: 12, answered: true },
        { id: 3, question: 'ما هي تحديات استخدام الذكاء الاصطناعي؟', author: 'محمود', votes: 8, answered: false }
      ]);
    } catch (err) {
      console.error('Failed to fetch questions:', err);
    }
  };

  const handleSubmitQuestion = async () => {
    if (!newQuestion.trim()) return;

    setLoading(true);
    try {
      // await interactiveAPI.submitQuestion(sessionId, newQuestion);
      
      console.log('Submitting question:', newQuestion);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setNewQuestion('');
      fetchQuestions();
    } catch (err) {
      alert('  Failed to submit question. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpvote = async (questionId) => {
    try {
      // await interactiveAPI.upvoteQuestion(questionId);
      console.log('Upvoting question:', questionId);
      fetchQuestions();
    } catch (err) {
      console.error('Failed to upvote:', err);
    }
  };

  return (
    <Card title=" Questions and Answars">
      <div style={{ marginBottom: '16px' }}>
        <Textarea
          placeholder="  ...Ask question here"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          rows={3}
        />
        <Button
          onClick={handleSubmitQuestion}
          disabled={loading || !newQuestion.trim()}
          fullWidth
          size="small"
          style={{ marginTop: '8px' }}
        >
           Send Question 
        </Button>
      </div>

      <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
        {questions.map(q => (
          <div
            key={q.id}
            style={{
              padding: '12px',
              marginBottom: '12px',
              backgroundColor: q.answered ? '#c6f6d5' : '#f7fafc',
              borderRadius: '8px',
              borderRight: q.answered ? '3px solid #48bb78' : '3px solid #e2e8f0'
            }}
          >
            <div style={{ fontSize: '14px', color: '#2d3748', marginBottom: '8px', lineHeight: '1.5' }}>
              {q.question}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
              <span style={{ color: '#718096' }}>By: {q.author}</span>
              <button
                onClick={() => handleUpvote(q.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#667eea',
                  fontWeight: '600'
                }}
              >
                👍 {q.votes}
              </button>
            </div>
            {q.answered && (
              <div style={{ marginTop: '8px', fontSize: '12px', color: '#22543d', fontWeight: '600' }}>
                ✓ Answered
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
