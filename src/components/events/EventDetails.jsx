import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';

export const EventDetails = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventDetails();
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setEvent({
        id: eventId,
        title: 'International AI Conference 2024',
        description: 'A major international conference bringing together AI experts from around the world to discuss the latest developments in artificial intelligence, machine learning, and data science.',
        startDate: '2024-03-15',
        endDate: '2024-03-17',
        location: 'Algiers, Algeria',
        venue: 'International Conference Center',
        category: 'Technology',
        organizer: 'Dr. Ahmed Mohammed',
        maxParticipants: 500,
        currentParticipants: 342,
        registrationDeadline: '2024-03-10',
        price: 'Free',
        image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
        sessions: [
          { id: 1, title: 'Opening Session', time: '09:00 - 10:00', speaker: 'Dr. Ahmed Mohammed' },
          { id: 2, title: 'AI Applications in Healthcare', time: '10:30 - 12:00', speaker: 'Dr. Fatima Ali' },
          { id: 3, title: 'Deep Learning Workshop', time: '14:00 - 16:00', speaker: 'Prof. Mahmoud Hassan' }
        ],
        speakers: [
          { name: 'Dr. Ahmed Mohammed', title: 'AI Research Lead', bio: 'Expert in machine learning' },
          { name: 'Dr. Fatima Ali', title: 'Healthcare AI Specialist', bio: 'Pioneer in medical AI' }
        ]
      });
    } catch (err) {
      console.error('Failed to fetch event:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!event) return <div style={{ padding: '40px', textAlign: 'center' }}>Event not found</div>;

  const availableSeats = event.maxParticipants - event.currentParticipants;

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <img
        src={event.image}
        alt={event.title}
        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '12px', marginBottom: '24px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          <Card>
            <div style={{ marginBottom: '8px', fontSize: '12px', color: '#667eea', fontWeight: '600' }}>
              {event.category}
            </div>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>
              {event.title}
            </h1>
            <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#2d3748', marginBottom: '24px' }}>
              {event.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Start Date
                </strong>
                <div>{new Date(event.startDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</div>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  End Date
                </strong>
                <div>{new Date(event.endDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</div>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Location
                </strong>
                <div>{event.location}</div>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Venue
                </strong>
                <div>{event.venue}</div>
              </div>
            </div>
          </Card>

          <Card title="Conference Program" style={{ marginTop: '24px' }}>
            {event.sessions.map(session => (
              <div
                key={session.id}
                style={{
                  padding: '16px',
                  borderBottom: '1px solid #e2e8f0',
                  marginBottom: '12px'
                }}
              >
                <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
                  {session.title}
                </h4>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  Time: {session.time}
                </div>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  Speaker: {session.speaker}
                </div>
              </div>
            ))}
          </Card>

          <Card title="Speakers" style={{ marginTop: '24px' }}>
            {event.speakers.map((speaker, idx) => (
              <div
                key={idx}
                style={{
                  padding: '16px',
                  backgroundColor: '#f7fafc',
                  borderRadius: '8px',
                  marginBottom: '12px'
                }}
              >
                <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                  {speaker.name}
                </h4>
                <div style={{ fontSize: '14px', color: '#667eea', marginBottom: '8px' }}>
                  {speaker.title}
                </div>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  {speaker.bio}
                </div>
              </div>
            ))}
          </Card>
        </div>

        <div>
          <Card>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
              Registration
            </h3>
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ fontSize: '24px', color: '#667eea' }}>{event.price}</strong>
            </div>
            <div style={{
              marginBottom: '16px',
              padding: '12px',
              backgroundColor: availableSeats > 0 ? '#c6f6d5' : '#fed7d7',
              borderRadius: '8px'
            }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>
                {availableSeats > 0 ? `${availableSeats} Available Seats` : 'Event Full'}
              </div>
              <div style={{ fontSize: '12px', color: '#718096' }}>
                {event.currentParticipants} / {event.maxParticipants} Participants
              </div>
            </div>
            <div style={{ fontSize: '14px', color: '#718096', marginBottom: '16px' }}>
              Registration Deadline: {new Date(event.registrationDeadline).toLocaleDateString('en-US')}
            </div>
            <Button
              fullWidth
              disabled={availableSeats <= 0}
              onClick={() => window.location.href = `/events/${event.id}/register`}
            >
              {availableSeats > 0 ? 'Register Now' : 'Registration Closed'}
            </Button>
          </Card>

          <Card title="Organizer" style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
              {event.organizer}
            </div>
            <Button variant="outline" fullWidth onClick={() => window.location.href = '/contact'}>
              Contact Organizer
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
