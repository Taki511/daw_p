import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';
import { Input } from '../forms/Input';
import { Textarea } from '../forms/Textarea';
import { Select } from '../forms/Select';

export const EvaluateForm = () => {
  const { paperId } = useParams();
  const [paper, setPaper] = useState(null);
  const [evaluation, setEvaluation] = useState({
    originality: 0,
    methodology: 0,
    clarity: 0,
    contribution: 0,
    references: 0,
    comments: '',
    recommendation: ''
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPaper();
  }, [paperId]);

  const fetchPaper = async () => {
    try {

      // const data = await evaluationAPI.getEvaluationForm(paperId);
      // setPaper(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 800));
      setPaper({
        id: paperId,
        title: 'تطبيقات التعلم العميق في معالجة الصور',
        authors: 'د. أحمد محمد، أ. فاطمة علي',
        abstract: 'يتناول هذا البحث تطبيقات التعلم العميق في مجال معالجة الصور...',
        keywords: 'تعلم عميق، معالجة صور، شبكات عصبية',
        fileUrl: '#'
      });
    } catch (err) {
      console.error('Failed to fetch paper:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRatingChange = (criterion, value) => {
    setEvaluation({
      ...evaluation,
      [criterion]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (evaluation.originality === 0 || evaluation.methodology === 0 || 
        evaluation.clarity === 0 || evaluation.contribution === 0 || 
        evaluation.references === 0) {
      alert('Please evaluate all criteria');
      return;
    }

    if (!evaluation.recommendation) {
      alert('Please select the final recommendation');
      return;
    }

    setSubmitting(true);
    try {
      // Uncomment when API is ready
      // await evaluationAPI.submitEvaluation(paperId, evaluation);
      
      console.log('Submitting evaluation:', evaluation);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('Evaluation Sent Successfully);');
      window.location.href = '/evaluator/dashboard';
      
    } catch (err) {
      alert('Failed to send Evaluation   ');
    } finally {
      setSubmitting(false);
    }
  };

  const RatingStars = ({ value, onChange, label }) => (
    <div style={{ marginBottom: '20px' }}>
      <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
        {label}
      </label>
      <div style={{ display: 'flex', gap: '8px' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            style={{
              fontSize: '28px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: star <= value ? '#fbbf24' : '#e2e8f0',
              transition: 'all 0.2s'
            }}
          >
            ★
          </button>
        ))}
        <span style={{ marginRight: '12px', fontSize: '14px', color: '#718096' }}>
          ({value}/5)
        </span>
      </div>
    </div>
  );

  if (loading) return <Loading />;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
       Paper Evaluation 
      </h1>

      {/* Paper Info */}
      <Card>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' }}>
          {paper.title}
        </h2>
        <p style={{ fontSize: '14px', color: '#718096', marginBottom: '12px' }}>
          Authors: {paper.authors}
        </p>
        <div style={{ padding: '16px', backgroundColor: '#f7fafc', borderRadius: '8px', marginBottom: '16px' }}>
          <strong style={{ fontSize: '14px' }}>Summary:</strong>
          <p style={{ fontSize: '14px', color: '#2d3748', marginTop: '8px', lineHeight: '1.6' }}>
            {paper.abstract}
          </p>
        </div>
        <Button variant="outline" onClick={() => window.open(paper.fileUrl, '_blank')}>
          Download Full Paper
          </Button>
      </Card>

      {/* Evaluation Form */}
      <Card title="Evaluation form" style={{ marginTop: '24px' }}>
        <RatingStars
          label="الأصالة والابتكار"
          value={evaluation.originality}
          onChange={(val) => handleRatingChange('originality', val)}
        />

        <RatingStars
          label="المنهجية العلمية"
          value={evaluation.methodology}
          onChange={(val) => handleRatingChange('methodology', val)}
        />

        <RatingStars
          label="الوضوح والتنظيم"
          value={evaluation.clarity}
          onChange={(val) => handleRatingChange('clarity', val)}
        />

        <RatingStars
          label="المساهمة العلمية"
          value={evaluation.contribution}
          onChange={(val) => handleRatingChange('contribution', val)}
        />

        <RatingStars
          label="المراجع والاقتباسات"
          value={evaluation.references}
          onChange={(val) => handleRatingChange('references', val)}
        />

        <Textarea
          label="التعليقات والملاحظات"
          name="comments"
          value={evaluation.comments}
          onChange={(e) => setEvaluation({ ...evaluation, comments: e.target.value })}
          rows={6}
          placeholder="اكتب ملاحظاتك وتعليقاتك المفصلة هنا..."
        />

        <Select
          label="التوصية النهائية"
          name="recommendation"
          value={evaluation.recommendation}
          onChange={(e) => setEvaluation({ ...evaluation, recommendation: e.target.value })}
          options={[
            { value: 'accept', label: 'قبول البحث' },
            { value: 'minor_revision', label: 'قبول مع تعديلات بسيطة' },
            { value: 'major_revision', label: 'إعادة تقديم بعد تعديلات جوهرية' },
            { value: 'reject', label: 'رفض البحث' }
          ]}
          required
        />

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <Button
            onClick={handleSubmit}
            disabled={submitting}
            size="large"
          >
            {submitting ? 'Sending ...' : ' Send Evaluation'}
          </Button>
          <Button
            variant="secondary"
            size="large"
            onClick={() => window.location.href = '/evaluator/dashboard'}
          >
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
};
