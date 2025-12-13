import React from 'react';
import { LogOut, Users, Shield, Vote, LineChart, LayoutGrid } from 'lucide-react';
import { db } from '../services/mockData';
import { UserRole } from '../types';
import Notifications from './Notifications';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

const TAB_NAMES: Record<string, string> = {
  team: '공격대 관리',
  points: '포인트 현황',
  vote: '투표 관리',
  users: '유저 관리',
  adminPoints: '포인트 관리 (Admin)'
};

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, onLogout }) => {
  const user = db.currentUser;
  const isAdmin = user?.role === UserRole.ADMIN;

  const NavItem = ({ id, label, icon: Icon, adminOnly = false }: any) => {
    if (adminOnly && !isAdmin) return null;
    return (
      <button
        onClick={() => onTabChange(id)}
        className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-colors w-full ${
          activeTab === id ? 'bg-gaming-primary/20 text-gaming-primary border border-gaming-primary/30' : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
        }`}
      >
        <Icon size={18} />
        <span className="font-medium">{label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col md:flex-row text-gray-200">
      {/* Sidebar for Desktop / Bottom Bar for Mobile */}
      <aside className="w-full md:w-64 bg-gray-900 border-b md:border-b-0 md:border-r border-gray-800 flex-shrink-0 flex flex-col">
        <div className="p-6 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">CLAN Manager</h1>
                <p className="text-xs text-gray-500">{user?.jnId}</p>
            </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto hidden md:block">
          <NavItem id="team" label="공격대 관리" icon={LayoutGrid} />
          <NavItem id="points" label="포인트 현황" icon={LineChart} />
          <NavItem id="vote" label="투표" icon={Vote} />
          <div className="pt-4 border-t border-gray-800">
            <p className="px-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">관리자</p>
            <NavItem id="users" label="유저 관리" icon={Users} adminOnly={true} />
            <NavItem id="adminPoints" label="포인트 관리" icon={Shield} adminOnly={true} />
          </div>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden flex overflow-x-auto p-2 space-x-2 bg-gray-900 border-t border-gray-800 sticky bottom-0 z-10">
           <button onClick={() => onTabChange('team')} className={`p-3 rounded-lg ${activeTab === 'team' ? 'text-gaming-primary' : 'text-gray-500'}`}><LayoutGrid/></button>
           <button onClick={() => onTabChange('points')} className={`p-3 rounded-lg ${activeTab === 'points' ? 'text-gaming-primary' : 'text-gray-500'}`}><LineChart/></button>
           <button onClick={() => onTabChange('vote')} className={`p-3 rounded-lg ${activeTab === 'vote' ? 'text-gaming-primary' : 'text-gray-500'}`}><Vote/></button>
           {isAdmin && (
             <>
                <button onClick={() => onTabChange('users')} className={`p-3 rounded-lg ${activeTab === 'users' ? 'text-gaming-primary' : 'text-gray-500'}`}><Users/></button>
                <button onClick={() => onTabChange('adminPoints')} className={`p-3 rounded-lg ${activeTab === 'adminPoints' ? 'text-gaming-primary' : 'text-gray-500'}`}><Shield/></button>
             </>
           )}
        </div>

        <div className="p-4 border-t border-gray-800 hidden md:block">
           <button onClick={onLogout} className="flex items-center space-x-2 text-gray-400 hover:text-red-400 w-full px-4 py-2">
             <LogOut size={18} />
             <span>로그아웃</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-gray-900/50 backdrop-blur border-b border-gray-800 flex items-center justify-between px-6">
            <h2 className="text-lg font-semibold text-gray-200">
                {TAB_NAMES[activeTab] || activeTab}
            </h2>
            <div className="flex items-center gap-4">
                <Notifications />
                <div className="md:hidden">
                    <button onClick={onLogout} className="text-gray-400 hover:text-red-400">
                        <LogOut size={20} />
                    </button>
                </div>
            </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;