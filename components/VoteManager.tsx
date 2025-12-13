import React, { useEffect, useState } from 'react';
import { db } from '../services/mockData';
import { Vote, UserRole, Boss } from '../types';
import { MOCK_BOSSES } from '../constants';
import { Plus, Clock, Users } from 'lucide-react';

const VoteManager: React.FC = () => {
  const [votes, setVotes] = useState<Vote[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  
  // Create Form State
  const [selectedBossId, setSelectedBossId] = useState(MOCK_BOSSES[0].id);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const isAdmin = db.currentUser?.role === UserRole.ADMIN;

  const refreshVotes = async () => {
      const data = await db.getVotes();
      setVotes(data);
  };

  useEffect(() => {
      refreshVotes();
  }, []);

  const handleCreateVote = async (e: React.FormEvent) => {
      e.preventDefault();
      const newVote: Vote = {
          id: `vote_${Date.now()}`,
          bossId: selectedBossId,
          startTime: new Date(startTime),
          endTime: new Date(endTime),
          voteDeadline: new Date(new Date(startTime).getTime() - 3600000), // 1 hour before
          participants: [],
          isArchived: false
      };
      await db.createVote(newVote);
      setShowCreate(false);
      refreshVotes();
  };

  const handleJoinVote = async (voteId: string) => {
      if(!db.currentUser) return;
      await db.joinVote(voteId, db.currentUser.id, db.currentUser.characters[0].id, []);
      refreshVotes();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">진행 중인 레이드 투표</h2>
          {isAdmin && (
              <button 
                onClick={() => setShowCreate(!showCreate)}
                className="bg-gaming-primary hover:bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                  <Plus size={18} /> 투표 생성
              </button>
          )}
      </div>

      {showCreate && (
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 animate-fade-in">
              <h3 className="font-semibold text-white mb-4">새 레이드 투표</h3>
              <form onSubmit={handleCreateVote} className="space-y-4">
                  <div>
                      <label className="text-sm text-gray-400">보스</label>
                      <select 
                        value={selectedBossId} 
                        onChange={e => setSelectedBossId(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white mt-1"
                      >
                          {MOCK_BOSSES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                      </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-400">시작 시간</label>
                        <input type="datetime-local" required onChange={e => setStartTime(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white mt-1"/>
                      </div>
                      <div>
                        <label className="text-sm text-gray-400">종료 시간</label>
                        <input type="datetime-local" required onChange={e => setEndTime(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white mt-1"/>
                      </div>
                  </div>
                  <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => setShowCreate(false)} className="px-4 py-2 text-gray-400 hover:text-white">취소</button>
                      <button type="submit" className="px-4 py-2 bg-gaming-secondary text-white rounded">투표 게시</button>
                  </div>
              </form>
          </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {votes.length === 0 && <p className="text-gray-500 col-span-full text-center py-10">진행 중인 투표가 없습니다.</p>}
          {votes.map(vote => {
              const boss = MOCK_BOSSES.find(b => b.id === vote.bossId);
              const isJoined = vote.participants.some(p => p.userId === db.currentUser?.id);
              
              return (
                  <div key={vote.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-md hover:border-gaming-primary transition-colors group">
                      <div className="h-32 overflow-hidden relative">
                          <img src={boss?.imageUrl} alt={boss?.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                          <div className="absolute bottom-2 left-4 text-white font-bold text-xl">{boss?.name}</div>
                      </div>
                      <div className="p-4 space-y-3">
                          <div className="flex items-center text-sm text-gray-400 gap-2">
                              <Clock size={16} />
                              <span>{vote.startTime.toLocaleDateString()} {vote.startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                          </div>
                           <div className="flex items-center text-sm text-gray-400 gap-2">
                              <Users size={16} />
                              <span>{vote.participants.length}명 참여 중</span>
                          </div>
                          
                          <button 
                            onClick={() => handleJoinVote(vote.id)}
                            disabled={isJoined}
                            className={`w-full py-2 rounded font-semibold mt-2 ${
                                isJoined 
                                ? 'bg-green-900/50 text-green-400 border border-green-700 cursor-default' 
                                : 'bg-gaming-primary hover:bg-indigo-600 text-white'
                            }`}
                          >
                              {isJoined ? '참여 완료' : '레이드 참여'}
                          </button>
                      </div>
                  </div>
              );
          })}
      </div>
    </div>
  );
};

export default VoteManager;