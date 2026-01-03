import React, { useState, useEffect } from 'react';
import { EventCard } from './EventCard';
import { Loading } from '../common/Loading';
import { Input } from '../forms/Input';
import { Select } from '../forms/Select';
// import { eventsAPI } from '../../services/api';

export const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: ''
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {

      // const response = await eventsAPI.getAllEvents(filters);
      // setEvents(response.data);


      await new Promise(resolve => setTimeout(resolve, 1000));
      setEvents([
        {
          id: 1,
          title: 'المؤتمر الدولي للذكاء الاصطناعي',
          description: 'مؤتمر يجمع خبراء الذكاء الاصطناعي من حول العالم',
          date: '2024-03-15',
          location: 'الجزائر',
          image: 'https://via.placeholder.com/400x200',
          category: 'تقنية',
          status: 'upcoming'
        },
        {
          id: 2,
          title: 'ندوة الأمن السيبراني',
          description: 'ندوة متخصصة في أمن المعلومات والحماية الرقمية',
          date: '2024-04-20',
          location: 'سطيف',
          image: 'https://via.placeholder.com/400x200',
          category: 'أمن',
          status: 'upcoming'
        }
      ]);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  if (loading) return <Loading />;

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '36px', marginBottom: '30px' }}>Conferences</h1>

      {/* Filters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '30px' }}>
        <Input
          name="search"
          placeholder="Search for Event.."
          value={filters.search}
          onChange={handleFilterChange}
        />
        <Select
          name="category"
          placeholder="Category"
          value={filters.category}
          onChange={handleFilterChange}
          options={[
            { value: 'tech', label: 'Tech' },
            { value: 'science', label: 'Science' },
            { value: 'business', label: 'Business' }
          ]}
        />
        <Select
          name="status"
          placeholder="Status"
          value={filters.status}
          onChange={handleFilterChange}
          options={[
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'ongoing', label: 'Ongoing' },
            { value: 'past', label: 'Finished' }
          ]}
        />
      </div>

      {/* Events Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {events.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#718096' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
          <p>No events available at the moment</p>
        </div>
      )}
    </div>
  );
};
