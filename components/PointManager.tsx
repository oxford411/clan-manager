import React, { useState, useEffect } from 'react';
import { db } from '../services/mockData';
import { User } from '../types';
import { ShieldAlert, Coins, RefreshCw } from 'lucide-react';

const PointManager: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [selectedUser, setSelectedUser] = useState('');
    const [amount, setAmount] = useState<number>(0);
    const [reason, setReason] = useState('');
    const [confirming, setConfirming] = useState(false);

    useEffect(() => {
        db.getUsers().then(setUsers);
    }, []);

    const handleExecute = async () => {
        if(!selectedUser) return;
        await db.adjustPoints(selectedUser, amount, reason);
        setConfirming(false);
        setAmount(0);
        setReason('');
        db.getUsers().then(setUsers); // refresh
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-red-900/20 border border-red-900 p-4 rounded-lg flex gap-3">
                 <ShieldAlert className="text-red-500 flex-shrink-0" />
                 <div>
                     <h4 className="text-red-200 font-bold text-sm">관리자 구역: 민감한 작업</h4>
                     <p className="text-red-400/70 text-xs">모든 수동 포인트 조정은 로그에 기록되며 사용자에게 즉시 알림이 전송됩니다. 실행 전 정확성을 확인하세요.</p>
                 </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-xl">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Coins className="text-yellow-500"/> 수동 포인트 조정</h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">대상 유저</label>
                        <select 
                            className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white"
                            value={selectedUser}
                            onChange={(e) => setSelectedUser(e.target.value)}
                        >
                            <option value="">유저 선택...</option>
                            {users.map(u => (
                                <option key={u.id} value={u.id}>{u.jnId} (현재: {u.points})</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                             <label className="block text-sm text-gray-400 mb-1">수량 (+/-)</label>
                             <input 
                                type="number" 
                                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white font-mono"
                                value={amount}
                                onChange={(e) => setAmount(Number(e.target.value))}
                                placeholder="예: 50 또는 -20"
                             />
                        </div>
                        <div>
                             <label className="block text-sm text-gray-400 mb-1">사유</label>
                             <input 
                                type="text" 
                                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="예: 오류 수정"
                             />
                        </div>
                    </div>

                    {!confirming ? (
                        <button 
                            disabled={!selectedUser || amount === 0 || !reason}
                            onClick={() => setConfirming(true)}
                            className="w-full bg-gaming-primary hover:bg-indigo-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 rounded mt-4 transition-colors"
                        >
                            조정 검토
                        </button>
                    ) : (
                        <div className="bg-gray-900 p-4 rounded border border-gray-600 mt-4">
                            <p className="text-sm text-gray-300 mb-2">이 작업을 수행하시겠습니까?</p>
                            <ul className="text-sm list-disc list-inside text-gray-400 mb-4">
                                <li>대상: <span className="text-white">{users.find(u => u.id === selectedUser)?.jnId}</span></li>
                                <li>수량: <span className={amount > 0 ? "text-green-400" : "text-red-400"}>{amount > 0 ? '+' : ''}{amount}</span></li>
                                <li>사유: <span className="text-white">{reason}</span></li>
                            </ul>
                            <div className="flex gap-2">
                                <button onClick={() => setConfirming(false)} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded">취소</button>
                                <button onClick={handleExecute} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded font-bold">실행</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Placeholder for Bulk Actions */}
            <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700 border-dashed">
                <div className="flex items-center gap-3 opacity-50">
                    <RefreshCw />
                    <div>
                        <h4 className="font-bold">일괄 분배</h4>
                        <p className="text-sm">대기 중인 레이드 분배 내역을 처리합니다. (준비 중)</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PointManager;