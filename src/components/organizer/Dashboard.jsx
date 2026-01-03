import React, { useState, useEffect } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';
// import { organizerAPI } from '../../services/api';

export const OrganizerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {

      // const data = await organizerAPI.getDashboard();
      // setStats(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats({
        totalEvents: 12,
        upcomingEvents: 5,
        activeEvents: 3,
        totalParticipants: 450,
        totalRevenue: 125000,
        recentEvents: [
          { id: 1, title: 'مؤتمر الذكاء الاصطناعي', date: '2024-03-15', participants: 120 },
          { id: 2, title: 'ورشة البرمجة', date: '2024-03-20', participants: 45 },
          { id: 3, title: 'ندوة الأمن السيبراني', date: '2024-03-25', participants: 80 }
        ]
      });
    } catch (err) {
      console.error('Failed to fetch dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '32px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: '#2d3748'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '16px',
      marginBottom: '32px'
    },
    statCard: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    },
    statIcon: {
      fontSize: '32px',
      padding: '16px',
      backgroundColor: '#667eea',
      borderRadius: '8px',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    statValue: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#2d3748'
    },
    statLabel: {
      fontSize: '14px',
      color: '#718096'
    },
    tableContainer: {
      overflowX: 'auto'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    th: {
      textAlign: 'right',
      padding: '12px',
      backgroundColor: '#f7fafc',
      borderBottom: '2px solid #e2e8f0',
      fontWeight: '600',
      color: '#2d3748'
    },
    tr: {
      borderBottom: '1px solid #e2e8f0'
    },
    td: {
      padding: '12px'
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}> Dashboard</h1>
        <Button onClick={() => window.location.href = '/organizer/create-event'}>
        Create New Event
        </Button>
      </div>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        <Card>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📅</div>
            <div>
              <div style={styles.statValue}>{stats.totalEvents}</div>
              <div style={styles.statLabel}> Total Events</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#48bb78' }}>🎯</div>
            <div>
              <div style={styles.statValue}>{stats.upcomingEvents}</div>
              <div style={styles.statLabel}> Upcoming Events</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#ed8936' }}>⚡</div>
            <div>
              <div style={styles.statValue}>{stats.activeEvents}</div>
              <div style={styles.statLabel}> Active Events</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#4299e1' }}>👥</div>
            <div>
              <div style={styles.statValue}>{stats.totalParticipants}</div>
              <div style={styles.statLabel}> Total Participants</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Events */}
      <Card title=" Recent Events">
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Event Name </th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Participants</th>
                <th style={styles.th}>Procedures</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentEvents.map(event => (
                <tr key={event.id} style={styles.tr}>
                  <td style={styles.td}>{event.title}</td>
                  <td style={styles.td}>{new Date(event.date).toLocaleDateString('ar')}</td>
                  <td style={styles.td}>{event.participants}</td>
                  <td style={styles.td}>
                    <Button 
                      size="small" 
                      variant="outline"
                      onClick={() => window.location.href = `/organizer/events/${event.id}`}
                    >
                      Show
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
