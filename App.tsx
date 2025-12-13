import React, { useEffect, useState } from 'react';
import Auth from './components/Auth';
import Layout from './components/Layout';
import TeamManager from './components/TeamManager';
import UserManager from './components/UserManager';
import VoteManager from './components/VoteManager';
import PointStatus from './components/PointStatus';
import PointManager from './components/PointManager';
import { db } from './services/mockData';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('team');
  const [loading, setLoading] = useState(true);

  // Check for session in a real app, here we just check our mock DB state
  useEffect(() => {
    // Simulating initialization check
    const checkAuth = async () => {
        if(db.currentUser) {
            setUser(db.currentUser);
        }
        setLoading(false);
    };
    checkAuth();
  }, []);

  const handleLogin = () => {
    setUser(db.currentUser);
  };

  const handleLogout = () => {
    db.logout();
    setUser(null);
    setActiveTab('team');
  };

  if (loading) {
      return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-gaming-primary">Clan Manager 로딩 중...</div>;
  }

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab} onLogout={handleLogout}>
      {activeTab === 'team' && <TeamManager />}
      {activeTab === 'users' && <UserManager />}
      {activeTab === 'vote' && <VoteManager />}
      {activeTab === 'points' && <PointStatus />}
      {activeTab === 'adminPoints' && <PointManager />}
    </Layout>
  );
};

export default App;