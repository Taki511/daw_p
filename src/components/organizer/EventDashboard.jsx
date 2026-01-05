import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2d3748'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px'
  },
  quickStat: {
    textAlign: 'center',
    padding: '20px'
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '8px'
  },
  statText: {
    fontSize: '14px',
    color: '#718096'
  }
};

export const EventDashboard = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventDetails();
  }, [eventId]);

  const fetchEventDetails = async () => {
    try {

      // const data = await organizerAPI.getEventStats(eventId);
      // setEvent(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEvent({
        id: eventId,
        title: 'مؤتمر الذكاء الاصطناعي 2024',
        description: 'مؤتمر دولي يجمع خبراء الذكاء الاصطناعي',
        startDate: '2024-03-15',
        endDate: '2024-03-17',
        location: 'الجزائر',
        stats: {
          registrations: 120,
          confirmed: 95,
          pending: 15,
          rejected: 10,
          sessions: 12,
          speakers: 20
        }
      });
    } catch (err) {
      console.error('Failed to fetch event:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>{event.title}</h1>
          <p style={{ color: '#718096', fontSize: '14px' }}>
            {new Date(event.startDate).toLocaleDateString('ar')} - {new Date(event.endDate).toLocaleDateString('ar')}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button 
            variant="outline"
            onClick={() => window.location.href = `/organizer/events/${eventId}/edit`}
          >
            Edit
          </Button>
          <Button onClick={() => window.location.href = `/organizer/events/${eventId}/sessions`}>
		Sessions Management
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={styles.statsGrid}>
        <Card>
          <div style={styles.quickStat}>
            <div style={styles.statNumber}>{event.stats.registrations}</div>
            <div style={styles.statText}>Total Registrations</div>
          </div>
        </Card>
        <Card>
          <div style={styles.quickStat}>
            <div style={{ ...styles.statNumber, color: '#48bb78' }}>{event.stats.confirmed}</div>
            <div style={styles.statText}>Confirmed</div>
          </div>
        </Card>
        <Card>
          <div style={styles.quickStat}>
            <div style={{ ...styles.statNumber, color: '#ed8936' }}>{event.stats.pending}</div>
            <div style={styles.statText}> Pending</div>
          </div>
        </Card>
        <Card>
          <div style={styles.quickStat}>
            <div style={{ ...styles.statNumber, color: '#f56565' }}>{event.stats.rejected}</div>
            <div style={styles.statText}>Refused</div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginTop: '24px' }}>
        <Card hoverable onClick={() => window.location.href = `/organizer/events/${eventId}/participants`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '36px' }}>👥</div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
              Manage Participants
              </h3>
              <p style={{ fontSize: '13px', color: '#718096' }}>
               Show and Manage Registrations
              </p>
            </div>
          </div>
        </Card>

        <Card hoverable onClick={() => window.location.href = `/organizer/events/${eventId}/sessions`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '36px' }}>📅</div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
              Sessions And Programs
              </h3>
              <p style={{ fontSize: '13px', color: '#718096' }}>
                {event.stats.sessions} Sessions
              </p>
            </div>
          </div>
        </Card>

        <Card hoverable onClick={() => window.location.href = `/organizer/events/${eventId}/speakers`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '36px' }}>🎤</div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                Speakers
              </h3>
              <p style={{ fontSize: '13px', color: '#718096' }}>
                {event.stats.speakers} Speaker
              </p>
            </div>
          </div>
        </Card>

        <Card hoverable onClick={() => window.location.href = `/organizer/events/${eventId}/statistics`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '36px' }}>📊</div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
                 Statistics And Reports
              </h3>
              <p style={{ fontSize: '13px', color: '#718096' }}>
                 Detailed Reports
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
