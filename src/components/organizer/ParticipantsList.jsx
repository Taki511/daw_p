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
    fontWeight: 'bold'
  },
  tableContainer: {
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  th: {
    textAlign: 'left',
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
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600'
  }
};

export const ParticipantsList = () => {
  const { eventId } = useParams();
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchParticipants();
  }, [eventId, filter]);

  const fetchParticipants = async () => {
    try {

      // const data = await organizerAPI.getParticipants(eventId);
      // setParticipants(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 800));
      setParticipants([
        { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', status: 'confirmed', registrationDate: '2024-02-01' },
        { id: 2, name: 'فاطمة علي', email: 'fatima@example.com', status: 'pending', registrationDate: '2024-02-05' },
        { id: 3, name: 'محمود حسن', email: 'mahmoud@example.com', status: 'confirmed', registrationDate: '2024-02-10' }
      ]);
    } catch (err) {
      console.error('Failed to fetch participants:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (participantId) => {
    try {
      // await organizerAPI.approveRegistration(participantId);
      console.log('Approving participant:', participantId);
      alert('  Participant Approved');
      fetchParticipants();
    } catch (err) {
      alert('  Participant Approvel Failed');
    }
  };

  const handleReject = async (participantId) => {
    try {
      // await organizerAPI.rejectRegistration(participantId);
      console.log('Rejecting participant:', participantId);
      alert(' Participant Refused ');
      fetchParticipants();
    } catch (err) {
      alert(' Failed to Refuse Participant ');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return '#48bb78';
      case 'pending': return '#ed8936';
      case 'rejected': return '#f56565';
      default: return '#718096';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'confirmed': return 'Confirmed';
      case 'pending': return ' Pending';
      case 'rejected': return 'Rejected';
      default: return status;
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Participants</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button 
            variant={filter === 'all' ? 'primary' : 'outline'}
            size="small"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button 
            variant={filter === 'confirmed' ? 'primary' : 'outline'}
            size="small"
            onClick={() => setFilter('confirmed')}
          >
            Confirmed
          </Button>
          <Button 
            variant={filter === 'pending' ? 'primary' : 'outline'}
            size="small"
            onClick={() => setFilter('pending')}
          >
             Pending
          </Button>
        </div>
      </div>

      <Card>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}> Email</th>
                <th style={styles.th}> Registration Date</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Procedures</th>
              </tr>
            </thead>
            <tbody>
              {participants.map(participant => (
                <tr key={participant.id} style={styles.tr}>
                  <td style={styles.td}>{participant.name}</td>
                  <td style={styles.td}>{participant.email}</td>
                  <td style={styles.td}>{new Date(participant.registrationDate).toLocaleDateString('ar')}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      backgroundColor: getStatusColor(participant.status) + '20',
                      color: getStatusColor(participant.status)
                    }}>
                      {getStatusText(participant.status)}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {participant.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Button 
                          size="small" 
                          variant="success"
                          onClick={() => handleApprove(participant.id)}
                        >
                          Approval
                        </Button>
                        <Button 
                          size="small" 
                          variant="danger"
                          onClick={() => handleReject(participant.id)}
                        >
                          Rejection
                        </Button>
                      </div>
                    )}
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
