import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Input } from '../forms/Input';
import { Textarea } from '../forms/Textarea';
import { Select } from '../forms/Select';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Loading } from '../common/Loading';

export const EditEvent = () => {
  const { eventId } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    location: '',
    venue: '',
    category: '',
    maxParticipants: '',
    registrationDeadline: '',
    eventType: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [eventId]);

  const fetchEvent = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setFormData({
        title: 'International AI Conference 2024',
        description: 'A major international conference bringing together AI experts',
        startDate: '2024-03-15',
        endDate: '2024-03-17',
        location: 'Algiers',
        venue: 'International Conference Center',
        category: 'conference',
        maxParticipants: '500',
        registrationDeadline: '2024-03-10',
        eventType: 'hybrid'
      });
    } catch (err) {
      console.error('Failed to fetch event:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Event updated successfully');
      window.location.href = `/organizer/events/${eventId}`;
    } catch (err) {
      alert('Failed to update event');
    } finally {
      setSaving(false);
    }
  };

  const categoryOptions = [
    { value: 'conference', label: 'Conference' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'training', label: 'Training' }
  ];

  const eventTypeOptions = [
    { value: 'onsite', label: 'Onsite' },
    { value: 'online', label: 'Online' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  if (loading) return <Loading />;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
        Edit Event
      </h1>

      <Card>
        <div style={{ display: 'grid', gap: '20px' }}>
          <Input
            label="Event Name"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Textarea
            label="Event Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Start Date"
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />

            <Input
              label="End Date"
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <Input
              label="Venue"
              name="venue"
              value={formData.venue}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Select
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              options={categoryOptions}
              required
            />

            <Select
              label="Event Type"
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              options={eventTypeOptions}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Max Participants"
              type="number"
              name="maxParticipants"
              value={formData.maxParticipants}
              onChange={handleChange}
            />

            <Input
              label="Registration Deadline"
              type="date"
              name="registrationDeadline"
              value={formData.registrationDeadline}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
            <Button
              onClick={handleSubmit}
              disabled={saving}
              size="large"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
            <Button
              variant="secondary"
              size="large"
              onClick={() => window.location.href = `/organizer/events/${eventId}`}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EditEvent;
