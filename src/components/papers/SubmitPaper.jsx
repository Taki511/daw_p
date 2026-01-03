import React, { useState } from 'react';
import { Input } from '../forms/Input';
import { Textarea } from '../forms/Textarea';
import { Select } from '../forms/Select';
import { FileUpload } from '../forms/FileUpload';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
// import { papersAPI } from '../../services/api';

export const SubmitPaper = ({ eventId }) => {
  const [formData, setFormData] = useState({
    title: '',
    abstract: '',
    keywords: '',
    category: '',
    authors: '',
    affiliation: '',
    correspondingEmail: ''
  });
  const [paperFile, setPaperFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const categoryOptions = [
    { value: 'ai', label: 'الذكاء الاصطناعي' },
    { value: 'ml', label: 'تعلم الآلة' },
    { value: 'security', label: 'أمن المعلومات' },
    { value: 'networks', label: 'الشبكات' },
    { value: 'software', label: 'هندسة البرمجيات' },
    { value: 'data', label: 'علم البيانات' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleFileChange = (e) => {
    setPaperFile(e.target.files[0]);
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'عنوان البحث مطلوب';
    if (!formData.abstract.trim()) newErrors.abstract = 'الملخص مطلوب';
    if (!formData.keywords.trim()) newErrors.keywords = 'الكلمات المفتاحية مطلوبة';
    if (!formData.category) newErrors.category = 'التصنيف مطلوب';
    if (!formData.authors.trim()) newErrors.authors = 'أسماء الباحثين مطلوبة';
    if (!formData.correspondingEmail.trim()) newErrors.correspondingEmail = 'البريد الإلكتروني مطلوب';
    if (!paperFile) newErrors.file = 'يجب رفع ملف البحث';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    setLoading(true);
    try {

      // const response = await papersAPI.submitPaper(eventId, formData);
      // if (paperFile) {
      //   await papersAPI.uploadPaperFile(response.id, paperFile);
      // }
      
      console.log('Submitting paper:', formData, paperFile);
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Paper Submitted Successfully , it will be evaluated soon');
      window.location.href = '/papers/my-submissions';
      
    } catch (err) {
      alert('Failed to Submit Paper , try Again ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
        Submit scientific Paper
      </h1>

      <Card>
        <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: '#edf2f7', borderRadius: '8px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
            📋 Submition Instructions
          </h3>
          <ul style={{ fontSize: '14px', color: '#2d3748', lineHeight: '1.8', paddingRight: '20px' }}>
            <li>Paper must be Original        </li>
            <li>Only Pdf format</li>
            <li>Max Size is    : 5MB</li>
            <li> You will be notified by mark by email   </li>
          </ul>
        </div>

        <Input
          label=" Paper title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          error={errors.title}
          required
        />

        <Textarea
          label="Summary"
          name="abstract"
          value={formData.abstract}
          onChange={handleChange}
          rows={6}
          error={errors.abstract}
          required
          placeholder="ملخص البحث (200-300 كلمة)"
        />

        <Input
          label="Keywords "
          name="keywords"
          value={formData.keywords}
          onChange={handleChange}
          error={errors.keywords}
          required
          placeholder="افصل بين الكلمات بفاصلة (مثال: ذكاء اصطناعي, تعلم عميق, معالجة لغات)"
        />

        <Select
          label="Category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          options={categoryOptions}
          error={errors.category}
          required
        />

        <Input
          label="Authors "
          name="authors"
          value={formData.authors}
          onChange={handleChange}
          error={errors.authors}
          required
          placeholder="الباحث الأول، الباحث الثاني، ..."
        />

        <Input
          label=" Affiliation"
          name="affiliation"
          value={formData.affiliation}
          onChange={handleChange}
          placeholder="مثال: جامعة الجزائر، كلية العلوم"
        />

        <Input
          label="  Email"
          type="email"
          name="correspondingEmail"
          value={formData.correspondingEmail}
          onChange={handleChange}
          error={errors.correspondingEmail}
          required
        />

        <FileUpload
          label=" Paper file (PDF)"
          name="paperFile"
          onChange={handleFileChange}
          accept=".pdf"
          required
          error={errors.file}
          maxSize={5}
        />

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            size="large"
          >
            {loading ? ' Submition Pending...' : 'Submit Paper '}
          </Button>
          <Button
            variant="secondary"
            size="large"
            onClick={() => window.location.href = '/papers/my-submissions'}
          >
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
};
