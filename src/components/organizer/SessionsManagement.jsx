import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';
import { Modal } from '../common/Modal';
import { Input } from '../forms/Input';
import { Textarea } from '../forms/Textarea';

export const SessionsManagement = () => {
  const { eventId } = useParams();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    startTime: '',
    endTime: '',
    speaker: '',
    room: ''
  });

  useEffect(() => {
    fetchSessions();
  }, [eventId]);

  const fetchSessions = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setSessions([
        {
          id: 1,
          title: 'Opening Keynote',
          description: 'Conference opening and keynote speech',
          date: '2024-03-15',
          startTime: '09:00',
          endTime: '10:00',
          speaker: 'Dr. Ahmed Mohammed',
          room: 'Main Hall',
          attendees: 298
        },
        {
          id: 2,
          title: 'AI in Healthcare',
          description: 'Applications of AI in medical diagnosis and treatment',
          date: '2024-03-15',
          startTime: '10:30',
          endTime: '12:00',
          speaker: 'Dr. Fatima Ali',
          room: 'Room A',
          attendees: 156
        },
        {
          id: 3,
          title: 'Deep Learning Workshop',
          description: 'Hands-on workshop on deep learning frameworks',
          date: '2024-03-15',
          startTime: '14:00',
          endTime: '16:00',
          speaker: 'Prof. Mahmoud Hassan',
          room: 'Lab 1',
          attendees: 45
        }
      ]);
    } catch (err) {
      console.error('Failed to fetch sessions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSession = () => {
    setEditingSession(null);
    setFormData({
      title: '',
      description: '',
      date: '',
      startTime: '',
      endTime: '',
      speaker: '',
      room: ''
    });
    setIsModalOpen(true);
  };

  const handleEditSession = (session) => {
    setEditingSession(session);
    setFormData({
      title: session.title,
      description: session.description,
      date: session.date,
      startTime: session.startTime,
      endTime: session.endTime,
      speaker: session.speaker,
      room: session.room
    });
    setIsModalOpen(true);
  };

  const handleDeleteSession = async (sessionId) => {
    if (window.confirm('Are you sure you want to delete this session?')) {
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        setSessions(sessions.filter(s => s.id !== sessionId));
        alert('Session deleted successfully');
      } catch (err) {
        alert('Failed to delete session');
      }
    }
  };

  const handleSaveSession = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (editingSession) {
        setSessions(sessions.map(s =>
          s.id === editingSession.id ? { ...s, ...formData } : s
        ));
        alert('Session updated successfully');
      } else {
        const newSession = {
          id: sessions.length + 1,
          ...formData,
          attendees: 0
        };
        setSessions([...sessions, newSession]);
        alert('Session created successfully');
      }
      setIsModalOpen(false);
    } catch (err) {
      alert('Failed to save session');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  if (loading) return <Loading />;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>Sessions Management</h1>
        <Button onClick={handleAddSession}>Add New Session</Button>
      </div>

      {sessions.length === 0 ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
            <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>No Sessions Yet</h3>
            <p style={{ color: '#718096', marginBottom: '24px' }}>
              Create your first session for this event
            </p>
            <Button onClick={handleAddSession}>Add First Session</Button>
          </div>
        </Card>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {sessions.map(session => (
            <Card key={session.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
                    {session.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#718096', marginBottom: '16px' }}>
                    {session.description}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '14px' }}>
                    <div>
                      <strong>Date:</strong> {new Date(session.date).toLocaleDateString('en-US')}
                    </div>
                    <div>
                      <strong>Time:</strong> {session.startTime} - {session.endTime}
                    </div>
                    <div>
                      <strong>Speaker:</strong> {session.speaker}
                    </div>
                    <div>
                      <strong>Room:</strong> {session.room}
                    </div>
                    <div>
                      <strong>Attendees:</strong> {session.attendees}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <Button size="small" onClick={() => handleEditSession(session)}>
                    Edit
                  </Button>
                  <Button size="small" variant="danger" onClick={() => handleDeleteSession(session.id)}>
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSession ? 'Edit Session' : 'Add New Session'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveSession}>
              {editingSession ? 'Save Changes' : 'Create Session'}
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: '16px' }}>
          <Input
            label="Session Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <Textarea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
          />
          <Input
            label="Date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <Input
              label="Start Time"
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              required
            />
            <Input
              label="End Time"
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              required
            />
          </div>
          <Input
            label="Speaker"
            name="speaker"
            value={formData.speaker}
            onChange={handleChange}
          />
          <Input
            label="Room"
            name="room"
            value={formData.room}
            onChange={handleChange}
          />
        </div>
      </Modal>
    </div>
  );
};

export default SessionsManagement;
