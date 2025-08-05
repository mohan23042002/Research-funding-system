import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { UserRole } from './types';
import LoginForm from './components/Auth/LoginForm';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import ResearcherDashboard from './components/Dashboard/ResearcherDashboard';
import ReviewerDashboard from './components/Dashboard/ReviewerDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import ProposalList from './components/Proposals/ProposalList';

const AppContent: React.FC = () => {
  const { isAuthenticated, user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        if (user?.role === UserRole.RESEARCHER) {
          return <ResearcherDashboard />;
        } else if (user?.role === UserRole.REVIEWER) {
          return <ReviewerDashboard />;
        } else if (user?.role === UserRole.ADMINISTRATOR) {
          return <AdminDashboard />;
        }
        return <ResearcherDashboard />;
      
      case 'proposals':
      case 'all-proposals':
        return <ProposalList />;
      
      case 'reviews':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Review Management</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">Review management interface coming soon...</p>
            </div>
          </div>
        );
      
      case 'users':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">User management interface coming soon...</p>
            </div>
          </div>
        );
      
      case 'funding':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Funding Management</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">Funding management interface coming soon...</p>
            </div>
          </div>
        );
      
      case 'reports':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">Reports and analytics interface coming soon...</p>
            </div>
          </div>
        );
      
      case 'calendar':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">Calendar interface coming soon...</p>
            </div>
          </div>
        );
      
      case 'settings':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
              <p className="text-gray-600">Settings interface coming soon...</p>
            </div>
          </div>
        );
      
      default:
        return <ResearcherDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex">
        <Sidebar 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isOpen={isSidebarOpen}
        />
        
        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;