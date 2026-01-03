import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';


// LAYOUTS

import { MainLayout } from './layouts/MainLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { AdminLayout } from './layouts/AdminLayout';


// PUBLIC PAGES (Person 2)

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';


// AUTHENTICATION PAGES (Person 2)

import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { ForgotPassword } from './components/auth/ForgotPassword';
import { Profile } from './components/auth/Profile';
import { EditProfile } from './components/auth/EditProfile';


// EVENTS PAGES (Person 2)

import { EventsPage } from './components/events/EventsPage';
import { EventDetails } from './components/events/EventDetails';
import { EventCard } from './components/events/EventCard';


// ORGANIZER PAGES (Person 3)

import { OrganizerDashboard } from './components/organizer/Dashboard';
import { CreateEvent } from './components/organizer/CreateEvent';
import { EditEvent } from './components/organizer/EditEvent';
import { EventDashboard } from './components/organizer/EventDashboard';
import { ParticipantsList } from './components/organizer/ParticipantsList';
import { SessionsManagement } from './components/organizer/SessionsManagement';
import { Statistics } from './components/organizer/Statistics';


// PAPERS PAGES (Person 4)

import { SubmitPaper } from './components/papers/SubmitPaper';
import { MySubmissions } from './components/papers/MySubmissions';
import { ViewSubmission } from './components/papers/ViewSubmission';
import { EvaluatorDashboard } from './components/papers/EvaluatorDashboard';
import { EvaluateForm } from './components/papers/EvaluateForm';
import { PapersManagement } from './components/papers/PapersManagement';


// WORKSHOPS PAGES (Person 5)

import { WorkshopsPage } from './components/workshops/WorkshopsPage';
import { WorkshopDetails } from './components/workshops/WorkshopDetails';
import { RegisterEvent } from './components/registration/RegisterEvent';
import { MyRegistrations } from './components/registration/MyRegistrations';


// INTERACTIVE PAGES (Person 5)

import { LiveSession } from './components/interactive/LiveSession';
import { QAPanel } from './components/interactive/QAPanel';


// CERTIFICATES PAGES (Person 5)

import { MyCertificates } from './components/certificates/MyCertificates';
import { CertificatePreview } from './components/certificates/CertificatePreview';


// 404 PAGE

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 20px'
      }}>
        <h1 style={{ fontSize: '120px', margin: 0, color: '#667eea' }}>404</h1>
        <h2 style={{ fontSize: '32px', marginBottom: '16px' }}> Page is not available </h2>
        <p style={{ color: '#718096', marginBottom: '24px', fontSize: '16px' }}>
          Sorry , the page you looking for is not available
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '12px 24px',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Back to Home
        </button>
      </div>
    </MainLayout>
  );
};


// PROTECTED ROUTE COMPONENT

const ProtectedRoute = ({ children, requiredRole }) => {
  const isAuthenticated = localStorage.getItem('authToken');
  const userRole = localStorage.getItem('userRole'); 

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};


// MAIN APP COMPONENT

function App() {
  return (
    <Router>
      <Routes>
        
        {/* PUBLIC ROUTES (No Authentication Required) */}
        

        {/* Home & Public Pages */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />

        {/* Events Pages (Public) */}
        <Route path="/events" element={<MainLayout><EventsPage /></MainLayout>} />
        <Route path="/events/:eventId" element={<MainLayout><EventDetails eventId={null} /></MainLayout>} />

        {/* Workshops Pages (Public View) */}
        <Route path="/workshops" element={<MainLayout><WorkshopsPage /></MainLayout>} />
        <Route path="/workshops/:workshopId" element={<MainLayout><WorkshopDetails workshopId={null} /></MainLayout>} />

       
        {/* AUTHENTICATION ROUTES */}
       

        <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
        <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
        <Route path="/forgot-password" element={<AuthLayout><ForgotPassword /></AuthLayout>} />

        
        {/* USER PROFILE ROUTES (Protected) */}
       

        <Route path="/profile" element={
          <ProtectedRoute>
            <MainLayout><Profile /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <MainLayout><EditProfile /></MainLayout>
          </ProtectedRoute>
        } />

        
        {/* ORGANIZER ROUTES (Protected - Organizer Role) */}
       

        <Route path="/organizer/dashboard" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout
              sidebarItems={[
                { id: 'organizer/dashboard', label: 'Dashboard', icon: '📊' },
                { id: 'organizer/events', label: 'My Events', icon: '📅' },
                { id: 'organizer/create-event', label: 'Create Event', icon: '➕' },
                { id: 'organizer/participants', label: 'Participant', icon: '👥' },
                { id: 'organizer/statistics', label: 'Statistics', icon: '📈' }
              ]}
              activeSidebar="organizer/dashboard"
            >
              <OrganizerDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/organizer/create-event" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout
              sidebarItems={[
                { id: 'organizer/dashboard', label: 'Dashboard', icon: '📊' },
                { id: 'organizer/events', label: 'My Events', icon: '📅' },
                { id: 'organizer/create-event', label: 'Create Event', icon: '➕' },
                { id: 'organizer/participants', label: 'Participants', icon: '👥' },
                { id: 'organizer/statistics', label: 'Statistics', icon: '📈' }
              ]}
              activeSidebar="organizer/create-event"
            >
              <CreateEvent />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/organizer/events/:eventId" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout>
              <EventDashboard eventId={null} />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/organizer/events/:eventId/edit" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout>
              <EditEvent eventId={null} />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/organizer/events/:eventId/participants" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout>
              <ParticipantsList eventId={null} />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/organizer/events/:eventId/sessions" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout>
              <SessionsManagement eventId={null} />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/organizer/events/:eventId/statistics" element={
          <ProtectedRoute requiredRole="organizer">
            <DashboardLayout>
              <Statistics eventId={null} />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        
        {/* PAPERS ROUTES (Protected) */}
       

        {/* Paper Submission */}
        <Route path="/papers/submit" element={
          <ProtectedRoute>
            <MainLayout><SubmitPaper /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/papers/my-submissions" element={
          <ProtectedRoute>
            <MainLayout><MySubmissions /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/papers/:paperId" element={
          <ProtectedRoute>
            <MainLayout><ViewSubmission paperId={null} /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/papers/:paperId/edit" element={
          <ProtectedRoute>
            <MainLayout><SubmitPaper paperId={null} /></MainLayout>
          </ProtectedRoute>
        } />

        
        {/* EVALUATOR ROUTES (Protected - Evaluator Role) */}
        

        <Route path="/evaluator/dashboard" element={
          <ProtectedRoute requiredRole="evaluator">
            <DashboardLayout
              sidebarItems={[
                { id: 'evaluator/dashboard', label: 'Dashboard', icon: '📊' },
                { id: 'evaluator/papers', label: 'Papers', icon: '📄' },
                { id: 'evaluator/evaluated', label: 'Evaluated Papers ', icon: '✅' }
              ]}
              activeSidebar="evaluator/dashboard"
            >
              <EvaluatorDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        } />

        <Route path="/evaluator/papers/:paperId/evaluate" element={
          <ProtectedRoute requiredRole="evaluator">
            <DashboardLayout>
              <EvaluateForm paperId={null} />
            </DashboardLayout>
          </ProtectedRoute>
        } />

       
        {/* ADMIN ROUTES (Protected - Admin Role) */}
       

        <Route path="/admin/papers" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <PapersManagement />
            </AdminLayout>
          </ProtectedRoute>
        } />

        
        {/* REGISTRATION ROUTES (Protected) */}
       

        <Route path="/events/:eventId/register" element={
          <ProtectedRoute>
            <MainLayout><RegisterEvent eventId={null} /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/workshops/:workshopId/register" element={
          <ProtectedRoute>
            <MainLayout><RegisterEvent workshopId={null} /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/registrations" element={
          <ProtectedRoute>
            <MainLayout><MyRegistrations /></MainLayout>
          </ProtectedRoute>
        } />

        
        {/* INTERACTIVE SESSION ROUTES (Protected) */}
       

        <Route path="/sessions/:sessionId/live" element={
          <ProtectedRoute>
            <MainLayout><LiveSession sessionId={null} /></MainLayout>
          </ProtectedRoute>
        } />

        
        {/* CERTIFICATES ROUTES (Protected) */}
        

        <Route path="/certificates" element={
          <ProtectedRoute>
            <MainLayout><MyCertificates /></MainLayout>
          </ProtectedRoute>
        } />

        <Route path="/certificates/:certificateId/preview" element={
          <ProtectedRoute>
            <MainLayout><CertificatePreview certificateId={null} /></MainLayout>
          </ProtectedRoute>
        } />

       
        {/* 404 NOT FOUND */}
       

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
