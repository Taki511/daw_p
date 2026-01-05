import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';

export const ViewSubmission = () => {
  const { paperId } = useParams();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  const styles = {
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold'
    }
  };

  useEffect(() => {
    fetchSubmission();
  }, [paperId]);

  const fetchSubmission = async () => {
    try {

      // const data = await papersAPI.getSubmissionById(paperId);
      // setSubmission(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmission({
        id: paperId || 1,
        title: 'تطبيقات الذكاء الاصطناعي في التعليم',
        abstract: 'يتناول هذا البحث دراسة شاملة لتطبيقات الذكاء الاصطناعي في مجال التعليم، مع التركيز على التعلم التكيفي والتقييم الآلي. يهدف البحث إلى استكشاف الفرص والتحديات المرتبطة باستخدام تقنيات الذكاء الاصطناعي لتحسين جودة التعليم وتخصيص تجربة التعلم للطلاب.',
        keywords: 'ذكاء اصطناعي, تعليم, تعلم تكيفي, تقييم آلي',
        category: 'الذكاء الاصطناعي',
        authors: 'د. أحمد محمد، أ. فاطمة علي',
        affiliation: 'جامعة الجزائر - كلية العلوم',
        correspondingEmail: 'ahmed@example.com',
        submittedDate: '2024-02-15',
        status: 'under_review',
        eventName: 'مؤتمر الذكاء الاصطناعي 2024',
        fileUrl: '#',
        evaluations: [
          {
            evaluator: 'مقيّم 1',
            date: '2024-02-20',
            status: 'completed',
            scores: {
              originality: 4,
              methodology: 5,
              clarity: 4,
              contribution: 4,
              references: 5
            },
            recommendation: 'قبول مع تعديلات بسيطة',
            comments: 'بحث جيد مع منهجية واضحة. يُنصح بإضافة المزيد من الأمثلة التطبيقية.'
          }
        ]
      });
    } catch (err) {
      console.error('Failed to fetch submission:', err);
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
      case 'accepted': return 'مقبول';
      case 'rejected': return 'مرفوض';
      case 'under_review': return 'قيد المراجعة';
      default: return status;
    }
  };

  if (loading) return <Loading />;
  if (!submission) return <div style={{ padding: '40px', textAlign: 'center' }}>لم يتم العثور على البحث</div>;

  return (
    <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={styles.header}>
        <h1 style={styles.title}> Paper Details</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          {submission.status === 'under_review' && (
            <Button 
              variant="outline"
              onClick={() => window.location.href = `/papers/${submission.id}/edit`}
            >
              Edit
            </Button>
          )}
          <Button 
            variant="outline"
            onClick={() => window.open(submission.fileUrl, '_blank')}
          >
            📄  Download Paper
          </Button>
        </div>
      </div>

      {/* Status Badge */}
      <div style={{ marginBottom: '24px' }}>
        <span style={{
          padding: '8px 16px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: '600',
          backgroundColor: getStatusColor(submission.status) + '20',
          color: getStatusColor(submission.status)
        }}>
          {getStatusText(submission.status)}
        </span>
      </div>

      {/* Paper Details */}
      <Card>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>
          {submission.title}
        </h2>

        <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #e2e8f0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', fontSize: '14px' }}>
            <div>
              <strong style={{ color: '#718096' }}>Event:</strong>
              <div style={{ marginTop: '4px' }}>{submission.eventName}</div>
            </div>
            <div>
              <strong style={{ color: '#718096' }}>Category:</strong>
              <div style={{ marginTop: '4px' }}>{submission.category}</div>
            </div>
            <div>
              <strong style={{ color: '#718096' }}>Submition Date :</strong>
              <div style={{ marginTop: '4px' }}>{new Date(submission.submittedDate).toLocaleDateString('ar')}</div>
            </div>
            <div>
              <strong style={{ color: '#718096' }}>Authors:</strong>
              <div style={{ marginTop: '4px' }}>{submission.authors}</div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>الملخص</h3>
          <p style={{ fontSize: '14px', lineHeight: '1.8', color: '#2d3748' }}>
            {submission.abstract}
          </p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>الكلمات المفتاحية</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {submission.keywords.split(',').map((keyword, index) => (
              <span 
                key={index}
                style={{
                  padding: '4px 12px',
                  backgroundColor: '#edf2f7',
                  borderRadius: '12px',
                  fontSize: '13px',
                  color: '#2d3748'
                }}
              >
                {keyword.trim()}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>معلومات الاتصال</h3>
          <div style={{ fontSize: '14px', color: '#2d3748' }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>Submission Affiliation :</strong> {submission.affiliation}
            </div>
            <div>
              <strong> Email:</strong> {submission.correspondingEmail}
            </div>
          </div>
        </div>
      </Card>

      {/* Evaluations */}
      {submission.evaluations && submission.evaluations.length > 0 && (
        <Card title="Evaluations" style={{ marginTop: '24px' }}>
          {submission.evaluations.map((evaluation, index) => (
            <div 
              key={index}
              style={{
                padding: '20px',
                backgroundColor: '#f7fafc',
                borderRadius: '8px',
                marginBottom: index < submission.evaluations.length - 1 ? '16px' : '0'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <strong style={{ fontSize: '16px' }}>{evaluation.evaluator}</strong>
                  <div style={{ fontSize: '13px', color: '#718096', marginTop: '4px' }}>
                    {new Date(evaluation.date).toLocaleDateString('ar')}
                  </div>
                </div>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  backgroundColor: '#48bb7820',
                  color: '#48bb78'
                }}>
                  {evaluation.status === 'completed' ? 'Completed' : 'Evaluating... '}
                </span>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <strong style={{ fontSize: '14px' }}>Evaluations:</strong>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginTop: '12px' }}>
                  {Object.entries(evaluation.scores).map(([key, value]) => (
                    <div key={key} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '24px', color: '#fbbf24' }}>
                        {'★'.repeat(value)}{'☆'.repeat(5 - value)}
                      </div>
                      <div style={{ fontSize: '11px', color: '#718096', marginTop: '4px' }}>
                        {key === 'originality' ? 'الأصالة' :
                         key === 'methodology' ? 'المنهجية' :
                         key === 'clarity' ? 'الوضوح' :
                         key === 'contribution' ? 'المساهمة' : 'المراجع'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <strong style={{ fontSize: '14px' }}>recommendation:</strong>
                <div style={{ marginTop: '8px', padding: '12px', backgroundColor: 'white', borderRadius: '6px', fontSize: '14px' }}>
                  {evaluation.recommendation}
                </div>
              </div>

              <div>
                <strong style={{ fontSize: '14px' }}>Comments:</strong>
                <div style={{ marginTop: '8px', padding: '12px', backgroundColor: 'white', borderRadius: '6px', fontSize: '14px', lineHeight: '1.6' }}>
                  {evaluation.comments}
                </div>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};
