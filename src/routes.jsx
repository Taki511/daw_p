import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import layouts
import { MainLayout } from './layouts/MainLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';

// Import pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

// Import components
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { EventsPage } from './components/events/EventsPage';
import { OrganizerDashboard } from './components/organizer/Dashboard';
// ... import other components

export const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes with MainLayout */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
        <Route path="/events" element={<MainLayout><EventsPage /></MainLayout>} />
        
        {/* Auth Routes with AuthLayout */}
        <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
        <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />
        
        {/* Dashboard Routes */}
        <Route path="/organizer/dashboard" element={
          <DashboardLayout>
            <OrganizerDashboard />
          </DashboardLayout>
        } />
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};