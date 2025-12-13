import React, { useEffect, useState } from 'react';
import { db } from '../services/mockData';
import { User, UserStatus } from '../types';
import { CLASS_DETAILS } from '../constants';
import { Check, X, Ban, UserCheck } from 'lucide-react';

const UserManager: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    setLoading(true);
    const data = await db.getUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleStatusChange = async (userId: string, newStatus: UserStatus) => {
    await db.updateUserStatus(userId, newStatus);
    loadUsers();
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.style.display = 'none';
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-700 flex justify-between items-center">
        <h3 className="text-xl font-bold text-white">유저 관리</h3>
        <span className="text-sm text-gray-400">총 유저: {users.length}명</span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
            <thead className="bg-gray-900 text-gray-200 uppercase font-medium">
                <tr>
                    <th className="px-6 py-3">JN ID</th>
                    <th className="px-6 py-3">이메일</th>
                    <th className="px-6 py-3">권한</th>
                    <th className="px-6 py-3">대표 캐릭터</th>
                    <th className="px-6 py-3">마지막 접속</th>
                    <th className="px-6 py-3">상태</th>
                    <th className="px-6 py-3 text-right">관리</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
                {users.map(user => {
                    const charClass = user.characters[0]?.jobClass;
                    const classInfo = CLASS_DETAILS[charClass];
                    return (
                        <tr key={user.id} className="hover:bg-gray-750 transition-colors">
                            <td className="px-6 py-4 font-medium text-white">{user.jnId}</td>
                            <td className="px-6 py-4">{user.email}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded text-xs ${user.role === 'admin' ? 'bg-purple-900 text-purple-200' : 'bg-gray-700 text-gray-300'}`}>
                                    {user.role === 'admin' ? '관리자' : '일반'}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    {classInfo?.imageUrl && (
                                        <img 
                                            src={classInfo.imageUrl} 
                                            alt={charClass} 
                                            className="w-6 h-6 object-contain"
                                            onError={handleImageError}
                                        />
                                    )}
                                    <span>{user.characters[0]?.name} ({charClass})</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                            {/* Check for dormant logic visualization */}
                            { (new Date().getTime() - new Date(user.lastLogin).getTime() > 2592000000) ? // 30 days
                                <span className="text-red-400 flex items-center gap-1"><Ban size={12}/> 휴면</span> :
                                user.lastLogin.toLocaleDateString()
                            }
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    user.status === UserStatus.APPROVED ? 'bg-green-900 text-green-200' :
                                    user.status === UserStatus.PENDING ? 'bg-yellow-900 text-yellow-200' :
                                    'bg-red-900 text-red-200'
                                }`}>
                                    {user.status === UserStatus.APPROVED ? '정상' : user.status === UserStatus.PENDING ? '대기' : '휴면'}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                {user.status === UserStatus.PENDING && (
                                    <button 
                                        onClick={() => handleStatusChange(user.id, UserStatus.APPROVED)}
                                        className="text-green-400 hover:text-green-300 mr-3" title="승인"
                                    >
                                        <Check size={18} />
                                    </button>
                                )}
                                {user.status === UserStatus.APPROVED ? (
                                    <button 
                                        onClick={() => handleStatusChange(user.id, UserStatus.DORMANT)}
                                        className="text-yellow-500 hover:text-yellow-400" title="휴면 처리"
                                    >
                                        <Ban size={18} />
                                    </button>
                                ) : (
                                    <button 
                                        onClick={() => handleStatusChange(user.id, UserStatus.APPROVED)}
                                        className="text-blue-500 hover:text-blue-400" title="재활성화"
                                    >
                                        <UserCheck size={18} />
                                    </button>
                                )}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManager;