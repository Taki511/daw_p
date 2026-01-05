import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Loading } from '../common/Loading';
import { Button } from '../common/Button';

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
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '24px'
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
  }
};

export const Statistics = () => {
  const { eventId } = useParams();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, [eventId]);

  const fetchStatistics = async () => {
    try {

      // const data = await organizerAPI.getEventStats(eventId);
      // setStats(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats({
        overview: {
          totalRegistrations: 342,
          confirmedParticipants: 298,
          pendingApprovals: 32,
          rejectedApplications: 12,
          attendanceRate: 87
        },
        demographics: {
          byGender: [
            { label: 'ذكور', value: 198, percentage: 58 },
            { label: 'إناث', value: 144, percentage: 42 }
          ],
          byAge: [
            { label: '18-25', value: 120, percentage: 35 },
            { label: '26-35', value: 145, percentage: 42 },
            { label: '36-45', value: 58, percentage: 17 },
            { label: '46+', value: 19, percentage: 6 }
          ],
          byCountry: [
            { label: 'الجزائر', value: 250, percentage: 73 },
            { label: 'تونس', value: 42, percentage: 12 },
            { label: 'المغرب', value: 35, percentage: 10 },
            { label: 'أخرى', value: 15, percentage: 5 }
          ]
        },
        registrationTrend: [
          { date: '2024-02-01', count: 23 },
          { date: '2024-02-08', count: 45 },
          { date: '2024-02-15', count: 78 },
          { date: '2024-02-22', count: 112 },
          { date: '2024-03-01', count: 187 },
          { date: '2024-03-08', count: 264 },
          { date: '2024-03-15', count: 342 }
        ],
        sessions: [
          { name: 'الجلسة الافتتاحية', registrations: 298, capacity: 500, percentage: 60 },
          { name: 'تطبيقات الذكاء الاصطناعي', registrations: 156, capacity: 200, percentage: 78 },
          { name: 'ورشة التعلم العميق', registrations: 45, capacity: 50, percentage: 90 }
        ]
      });
    } catch (err) {
      console.error('Failed to fetch statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async (format) => {
    try {
      // await organizerAPI.exportReport(eventId, format);
      console.log('Exporting report:', format);
      alert(`The Report Will be Downloaded in ${format}`);
    } catch (err) {
      alert('Report export failed');
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Statistics And Reports </h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button size="small" variant="outline" onClick={() => handleExport('pdf')}>
            📄 Upload PDF
          </Button>
          <Button size="small" variant="outline" onClick={() => handleExport('excel')}>
            📊 Upload Excel
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div style={styles.statsGrid}>
        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#667eea' }}>📊</div>
            <div>
              <div style={styles.statValue}>{stats.overview.totalRegistrations}</div>
              <div style={styles.statLabel}> Total Registrations</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#48bb78' }}>✅</div>
            <div>
              <div style={styles.statValue}>{stats.overview.confirmedParticipants}</div>
              <div style={styles.statLabel}> Participant Confirmed</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#ed8936' }}>⏳</div>
            <div>
              <div style={styles.statValue}>{stats.overview.pendingApprovals}</div>
              <div style={styles.statLabel}> Pending</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#4299e1' }}>📈</div>
            <div>
              <div style={styles.statValue}>{stats.overview.attendanceRate}%</div>
              <div style={styles.statLabel}> Presents Average</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Registration Trend */}
      <Card title=" Regustration trend" style={{ marginBottom: '24px' }}>
        <div style={{ padding: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {stats.registrationTrend.map((item, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontSize: '13px', color: '#718096', width: '100px' }}>
                  {new Date(item.date).toLocaleDateString('ar')}
                </div>
                <div style={{ flex: 1, height: '30px', position: 'relative', backgroundColor: '#e2e8f0', borderRadius: '4px' }}>
                  <div style={{
                    position: 'absolute',
                    height: '100%',
                    width: `${(item.count / stats.registrationTrend[stats.registrationTrend.length - 1].count) * 100}%`,
                    backgroundColor: '#667eea',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    paddingLeft: '8px'
                  }}>
                    <span style={{ fontSize: '13px', color: 'white', fontWeight: '600' }}>
                      {item.count}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        {/* Demographics - Gender */}
        <Card title=" Distribution by Gender ">
          <div style={{ padding: '16px' }}>
            {stats.demographics.byGender.map((item, index) => (
              <div key={index} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                  <span>{item.label}</span>
                  <span style={{ fontWeight: '600' }}>{item.value} ({item.percentage}%)</span>
                </div>
                <div style={{ height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${item.percentage}%`,
                    backgroundColor: index === 0 ? '#667eea' : '#764ba2',
                    transition: 'width 0.3s'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Demographics - Age */}
        <Card title="  Distribution by Age">
          <div style={{ padding: '16px' }}>
            {stats.demographics.byAge.map((item, index) => (
              <div key={index} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                  <span>{item.label}</span>
                  <span style={{ fontWeight: '600' }}>{item.value} ({item.percentage}%)</span>
                </div>
                <div style={{ height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${item.percentage}%`,
                    backgroundColor: `hsl(${250 - index * 20}, 65%, 55%)`,
                    transition: 'width 0.3s'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Country Distribution */}
      <Card title="  Distribution by country" style={{ marginBottom: '24px' }}>
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {stats.demographics.byCountry.map((item, index) => (
              <div key={index} style={{ padding: '16px', backgroundColor: '#f7fafc', borderRadius: '8px' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea', marginBottom: '4px' }}>
                  {item.value}
                </div>
                <div style={{ fontSize: '14px', color: '#2d3748', marginBottom: '4px' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '13px', color: '#718096' }}>
                  {item.percentage}%  from total
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Session Statistics */}
      <Card title=" Sessions Statistics">
        <div style={{ padding: '16px' }}>
          {stats.sessions.map((session, index) => (
            <div key={index} style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: index < stats.sessions.length - 1 ? '1px solid #e2e8f0' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: 'bold' }}>{session.name}</h4>
                <span style={{ fontSize: '14px', fontWeight: '600', color: session.percentage > 80 ? '#f56565' : '#48bb78' }}>
                  {session.registrations} / {session.capacity}
                </span>
              </div>
              <div style={{ height: '12px', backgroundColor: '#e2e8f0', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${session.percentage}%`,
                  backgroundColor: session.percentage > 80 ? '#f56565' : session.percentage > 60 ? '#ed8936' : '#48bb78',
                  transition: 'width 0.3s',
                  borderRadius: '6px'
                }} />
              </div>
              <div style={{ marginTop: '8px', fontSize: '13px', color: '#718096' }}>
                 Session percentage: {session.percentage}%
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
