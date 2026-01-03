import React from 'react';
import { DashboardLayout } from './DashboardLayout';

export const AdminLayout = ({ children }) => {
  const adminSidebarItems = [
    { id: 'admin-dashboard', label: 'Statistics', icon: '📊' },
    { id: 'admin-users', label: 'Users', icon: '👥' },
    { id: 'admin-events', label: 'All Events ', icon: '📅' },
    { id: 'admin-papers', label: 'Papers', icon: '📄' },
    { id: 'admin-evaluators', label: 'Evaluators', icon: '⭐' },
    { id: 'admin-reports', label: 'Reports', icon: '📈' },
    { id: 'admin-settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <DashboardLayout sidebarItems={adminSidebarItems} activeSidebar="admin-dashboard">
      {children}
    </DashboardLayout>
  );
};