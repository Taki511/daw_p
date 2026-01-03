import React, { useState, useEffect } from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Loading } from '../common/Loading';
// import { evaluationAPI } from '../../services/api';

export const EvaluatorDashboard = () => {
  const [stats, setStats] = useState(null);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {

      // const dashboardData = await evaluationAPI.getEvaluatorDashboard();
      // setStats(dashboardData.stats);
      // const papersData = await evaluationAPI.getPapersToEvaluate();
      // setPapers(papersData);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStats({
        assigned: 8,
        evaluated: 5,
        pending: 3
      });
      setPapers([
        {
          id: 1,
          title: 'تطبيقات التعلم العميق في معالجة الصور',
          authors: 'د. أحمد محمد، أ. فاطمة علي',
          submittedDate: '2024-02-20',
          deadline: '2024-03-10',
          status: 'pending'
        },
        {
          id: 2,
          title: 'تحليل الأمن السيبراني في إنترنت الأشياء',
          authors: 'د. محمود حسن',
          submittedDate: '2024-02-18',
          deadline: '2024-03-08',
          status: 'pending'
        },
        {
          id: 3,
          title: 'خوارزميات التشفير الحديثة',
          authors: 'أ. سارة أحمد، د. خالد علي',
          submittedDate: '2024-02-15',
          deadline: '2024-03-05',
          status: 'evaluated'
        }
      ]);
    } catch (err) {
      console.error('Failed to fetch dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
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
    }
  };

  if (loading) return <Loading />;

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '24px' }}>
        Evaluator Dashboard
        </h1>

      {/* Stats */}
      <div style={styles.statsGrid}>
        <Card>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📋</div>
            <div>
              <div style={styles.statValue}>{stats.assigned}</div>
              <div style={styles.statLabel}>Assigned Papers</div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#48bb78' }}>✅</div>
            <div>
              <div style={styles.statValue}>{stats.evaluated}</div>
              <div style={styles.statLabel}>Evaluated </div>
            </div>
          </div>
        </Card>

        <Card>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: '#ed8936' }}>⏳</div>
            <div>
              <div style={styles.statValue}>{stats.pending}</div>
              <div style={styles.statLabel}> Pending</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Papers to Evaluate */}
      <Card title="  Papers to Evaluate">
        <div style={{ display: 'grid', gap: '16px' }}>
          {papers.filter(p => p.status === 'pending').map(paper => (
            <div 
              key={paper.id}
              style={{
                padding: '16px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px'
              }}
            >
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
                  {paper.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#718096', marginBottom: '8px' }}>
                  Authors: {paper.authors}
                </p>
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#a0aec0' }}>
                  <span> Submit Date: {new Date(paper.submittedDate).toLocaleDateString('ar')}</span>
                  <span style={{ color: '#ed8936', fontWeight: '600' }}>
                     Paper Deadline: {new Date(paper.deadline).toLocaleDateString('ar')}
                  </span>
                </div>
              </div>
              <Button onClick={() => window.location.href = `/evaluator/papers/${paper.id}/evaluate`}>
                Start Evaluation 
              </Button>
            </div>
          ))}

          {papers.filter(p => p.status === 'pending').length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#718096' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
              <p>No Papers To Evaluate    </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
