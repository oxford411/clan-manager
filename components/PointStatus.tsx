import React, { useEffect, useState } from 'react';
import { db } from '../services/mockData';
import { User, PointLog } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Trophy } from 'lucide-react';

const PointStatus: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [logs, setLogs] = useState<PointLog[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            const uData = await db.getUsers();
            // Filter out dormant users for leaderboard
            setUsers(uData.filter(u => u.status !== 'dormant').sort((a, b) => b.points - a.points));
            
            const lData = await db.getPointLogs();
            setLogs(lData);
        };
        fetchData();
    }, []);

    // Prepare chart data (simple example: user's history)
    const myLogs = logs.filter(l => l.userId === db.currentUser?.id).reverse();
    const chartData = myLogs.map(l => ({
        date: l.timestamp.toLocaleDateString(),
        change: l.change,
        reason: l.reason
    }));

    return (
        <div className="space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                    <h4 className="text-gray-400 text-sm mb-1">내 보유 포인트</h4>
                    <div className="text-4xl font-bold text-gaming-secondary">{db.currentUser?.points}</div>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 md:col-span-2">
                    <h4 className="text-gray-400 text-sm mb-4">포인트 변동 내역 (최근)</h4>
                    <div className="h-24 w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <Line type="monotone" dataKey="change" stroke="#10b981" strokeWidth={2} dot={false} />
                                <Tooltip contentStyle={{backgroundColor: '#1f2937', border: 'none'}} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Leaderboard */}
                <div className="lg:col-span-2 bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                    <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                        <h3 className="font-bold text-lg flex items-center gap-2 text-white"><Trophy className="text-yellow-500" size={20}/> 순위표</h3>
                        <input 
                            type="text" 
                            placeholder="JN ID 검색..." 
                            className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm text-white focus:outline-none"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-gray-900 text-gray-400">
                                <tr>
                                    <th className="px-4 py-3">순위</th>
                                    <th className="px-4 py-3">JN ID</th>
                                    <th className="px-4 py-3">캐릭터</th>
                                    <th className="px-4 py-3 text-right">포인트</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {users
                                    .filter(u => u.jnId.toLowerCase().includes(searchTerm.toLowerCase()))
                                    .map((user, index) => (
                                    <tr key={user.id} className={user.id === db.currentUser?.id ? 'bg-gaming-primary/10' : ''}>
                                        <td className="px-4 py-3 text-center w-16">
                                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                                        </td>
                                        <td className={`px-4 py-3 font-medium ${user.id === db.currentUser?.id ? 'text-gaming-primary' : 'text-white'}`}>{user.jnId}</td>
                                        <td className="px-4 py-3">{user.characters[0]?.name}</td>
                                        <td className="px-4 py-3 text-right font-mono text-gaming-secondary">{user.points}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Global Logs */}
                <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden flex flex-col h-[500px]">
                    <div className="p-4 border-b border-gray-700 bg-gray-900">
                        <h3 className="font-bold text-white">최근 활동</h3>
                    </div>
                    <div className="overflow-y-auto flex-1 p-4 space-y-4">
                        {logs.slice(0, 20).map(log => (
                            <div key={log.id} className="text-sm border-l-2 border-gray-600 pl-3 py-1">
                                <div className="flex justify-between items-start">
                                    <span className="font-semibold text-gray-300">{log.jnId}</span>
                                    <span className={`font-mono text-xs ${log.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                        {log.change > 0 ? '+' : ''}{log.change}
                                    </span>
                                </div>
                                <div className="text-xs text-gray-500 mt-0.5">{log.reason}</div>
                                <div className="text-[10px] text-gray-600 text-right mt-1">{log.timestamp.toLocaleDateString()}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PointStatus;