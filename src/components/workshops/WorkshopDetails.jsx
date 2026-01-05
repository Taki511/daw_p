import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';

export const WorkshopDetails = () => {
  const { workshopId } = useParams();
  const [workshop, setWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorkshopDetails();
  }, [workshopId]);

  const fetchWorkshopDetails = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setWorkshop({
        id: workshopId,
        title: 'Python Programming Workshop',
        description: 'Learn the fundamentals of Python programming from scratch. This hands-on workshop covers variables, data types, control structures, functions, and basic object-oriented programming concepts.',
        instructor: 'Dr. Ahmed Mohammed',
        instructorBio: 'Senior Python developer with 10+ years of experience in teaching and software development.',
        date: '2024-03-20',
        duration: '3 hours',
        startTime: '14:00',
        endTime: '17:00',
        location: 'Room 301, Science Building',
        maxParticipants: 30,
        currentParticipants: 22,
        price: 'Free',
        level: 'Beginner',
        requirements: [
          'Laptop with Python 3.8+ installed',
          'Basic computer skills',
          'Enthusiasm to learn'
        ],
        topics: [
          'Introduction to Python',
          'Variables and Data Types',
          'Control Flow (if, loops)',
          'Functions and Modules',
          'Basic OOP Concepts',
          'Hands-on Exercises'
        ],
        image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800'
      });
    } catch (err) {
      console.error('Failed to fetch workshop:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!workshop) return <div style={{ padding: '40px', textAlign: 'center' }}>Workshop not found</div>;

  const availableSeats = workshop.maxParticipants - workshop.currentParticipants;
  const isFull = availableSeats <= 0;

  const getLevelColor = (level) => {
    switch(level) {
      case 'Beginner': return '#48bb78';
      case 'Intermediate': return '#ed8936';
      case 'Advanced': return '#f56565';
      default: return '#718096';
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <img
        src={workshop.image}
        alt={workshop.title}
        style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px', marginBottom: '24px' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          <Card>
            <span style={{
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '600',
              backgroundColor: getLevelColor(workshop.level) + '20',
              color: getLevelColor(workshop.level)
            }}>
              {workshop.level}
            </span>

            <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: '16px 0' }}>
              {workshop.title}
            </h1>

            <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#2d3748', marginBottom: '24px' }}>
              {workshop.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Date
                </strong>
                <div>{new Date(workshop.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</div>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Time
                </strong>
                <div>{workshop.startTime} - {workshop.endTime}</div>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Duration
                </strong>
                <div>{workshop.duration}</div>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: '#718096', marginBottom: '4px' }}>
                  Location
                </strong>
                <div>{workshop.location}</div>
              </div>
            </div>
          </Card>

          <Card title="What You'll Learn" style={{ marginTop: '24px' }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {workshop.topics.map((topic, idx) => (
                <li
                  key={idx}
                  style={{
                    padding: '12px',
                    backgroundColor: '#f7fafc',
                    borderRadius: '8px',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <span style={{ fontSize: '20px' }}>✓</span>
                  <span style={{ fontSize: '15px', color: '#2d3748' }}>{topic}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Requirements" style={{ marginTop: '24px' }}>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {workshop.requirements.map((req, idx) => (
                <li
                  key={idx}
                  style={{
                    padding: '12px',
                    borderBottom: idx < workshop.requirements.length - 1 ? '1px solid #e2e8f0' : 'none',
                    fontSize: '15px',
                    color: '#2d3748'
                  }}
                >
                  {req}
                </li>
              ))}
            </ul>
          </Card>

          <Card title="About the Instructor" style={{ marginTop: '24px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
              {workshop.instructor}
            </h4>
            <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#2d3748' }}>
              {workshop.instructorBio}
            </p>
          </Card>
        </div>

        <div>
          <Card>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
              Registration
            </h3>
            <div style={{ marginBottom: '16px' }}>
              <strong style={{ fontSize: '24px', color: '#667eea' }}>{workshop.price}</strong>
            </div>
            <div style={{
              marginBottom: '16px',
              padding: '12px',
              backgroundColor: isFull ? '#fed7d7' : '#c6f6d5',
              borderRadius: '8px'
            }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>
                {isFull ? 'Workshop Full' : `${availableSeats} Available Seats`}
              </div>
              <div style={{ fontSize: '12px', color: '#718096' }}>
                {workshop.currentParticipants} / {workshop.maxParticipants} Participants
              </div>
            </div>
            <Button
              fullWidth
              disabled={isFull}
              onClick={() => window.location.href = `/workshops/${workshop.id}/register`}
            >
              {isFull ? 'Registration Closed' : 'Register Now'}
            </Button>
          </Card>

          <Card title="Workshop Info" style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '14px', color: '#2d3748', lineHeight: '2' }}>
              <div><strong>Level:</strong> {workshop.level}</div>
              <div><strong>Duration:</strong> {workshop.duration}</div>
              <div><strong>Language:</strong> English</div>
              <div><strong>Certificate:</strong> Included</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WorkshopDetails;
