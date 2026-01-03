import React, { useState, useEffect } from 'react';
import { WorkshopCard } from './WorkshopCard';
import { Loading } from '../common/Loading';
import { Input } from '../forms/Input';
import { Button } from '../common/Button';
// import { workshopsAPI } from '../../services/api';

export const WorkshopsPage = ({ eventId }) => {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchWorkshops();
  }, [eventId]);

  const fetchWorkshops = async () => {
    try {

      // const data = await workshopsAPI.getAllWorkshops(eventId);
      // setWorkshops(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setWorkshops([
        {
          id: 1,
          title: 'ورشة البرمجة بلغة Python',
          description: 'تعلم أساسيات البرمجة بلغة Python من الصفر',
          instructor: 'د. أحمد محمد',
          date: '2024-03-20',
          duration: '3 ساعات',
          maxParticipants: 30,
          currentParticipants: 22,
          price: 'مجاني',
          level: 'مبتدئ'
        },
        {
          id: 2,
          title: 'تطوير تطبيقات الويب بـ React',
          description: 'بناء تطبيقات ويب تفاعلية باستخدام React.js',
          instructor: 'م. فاطمة علي',
          date: '2024-03-22',
          duration: '4 ساعات',
          maxParticipants: 25,
          currentParticipants: 18,
          price: '50 دج',
          level: 'متوسط'
        },
        {
          id: 3,
          title: 'الأمن السيبراني للمبتدئين',
          description: 'مقدمة شاملة في أمن المعلومات والحماية الإلكترونية',
          instructor: 'د. محمود حسن',
          date: '2024-03-25',
          duration: '2.5 ساعة',
          maxParticipants: 40,
          currentParticipants: 35,
          price: 'مجاني',
          level: 'مبتدئ'
        }
      ]);
    } catch (err) {
      console.error('Failed to fetch workshops:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredWorkshops = workshops.filter(workshop =>
    workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    workshop.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const styles = {
    header: {
      marginBottom: '32px'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#2d3748'
    }
  };

  if (loading) return <Loading />;

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={styles.header}>
        <h1 style={styles.title}>Workshop </h1>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <Input
          placeholder="Looking for Workshop..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredWorkshops.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎓</div>
          <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>No Workshops Available</h3>
          <p style={{ color: '#718096' }}>Follow us to keep track of future Workshops</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {filteredWorkshops.map(workshop => (
            <WorkshopCard key={workshop.id} workshop={workshop} />
          ))}
        </div>
      )}
    </div>
  );
};
