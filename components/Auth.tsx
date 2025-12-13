import React, { useState } from 'react';
import { db } from '../services/mockData';
import { ATTRIBUTES, CLASS_DATA } from '../constants';
import { Sword, Wind, Brain } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [jnId, setJnId] = useState('');
  const [password, setPassword] = useState(''); // Mock password for UI only
  const [email, setEmail] = useState('');
  // Attribute Selection State
  const [selectedAttr, setSelectedAttr] = useState(ATTRIBUTES.STR);
  const [jobClass, setJobClass] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingMsg, setPendingMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await db.login(jnId);
      if (user.status === 'pending_approval') {
        setPendingMsg("관리자 승인 대기 중인 계정입니다.");
        db.logout();
      } else if (user.status === 'dormant') {
        setError("휴면 계정입니다. 관리자에게 문의하세요.");
      } else {
        onLogin();
      }
    } catch (err: any) {
      setError(err.message || '로그인 실패');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobClass) {
        setError('직업을 선택해주세요.');
        return;
    }
    setLoading(true);
    setError('');
    try {
      // charName argument removed, using jobClass directly
      await db.signup(jnId, email, jobClass);
      setIsLogin(true);
      setPendingMsg("가입 신청이 완료되었습니다! 관리자 승인 후 로그인할 수 있습니다.");
    } catch (err: any) {
      setError(err.message || '가입 실패');
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      // Fallback if the user hasn't added the PNG file yet
      e.currentTarget.src = `https://ui-avatars.com/api/?name=${e.currentTarget.alt}&background=random&length=3&font-size=0.3`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4 py-8">
      <div className="max-w-md w-full bg-gray-800 rounded-lg shadow-xl border border-gray-700 p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gaming-primary tracking-tighter">CLAN Manager</h1>
          <p className="text-gray-400 mt-2">레이드 관리 시스템</p>
        </div>

        {pendingMsg && (
          <div className="mb-4 p-3 bg-yellow-900/50 border border-yellow-600 text-yellow-200 rounded text-sm">
            {pendingMsg}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-600 text-red-200 rounded text-sm">
            {error}
          </div>
        )}

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">JN ID</label>
              <input
                type="text"
                value={jnId}
                onChange={(e) => setJnId(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:ring-2 focus:ring-gaming-primary focus:outline-none"
                placeholder="JN ID를 입력하세요"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">비밀번호</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:ring-2 focus:ring-gaming-primary focus:outline-none"
                placeholder="비밀번호 입력"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gaming-primary hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded transition disabled:opacity-50"
            >
              {loading ? '로그인 중...' : '로그인'}
            </button>
            <div className="text-center mt-4">
               <span className="text-gray-400 text-sm">계정이 없으신가요? </span>
               <button type="button" onClick={() => setIsLogin(false)} className="text-gaming-secondary text-sm hover:underline">회원가입 신청</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">JN ID</label>
              <input type="text" value={jnId} onChange={(e) => setJnId(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" placeholder="캐릭터 닉네임으로 사용됩니다" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">이메일</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" required />
            </div>
            
            {/* Attribute Selection */}
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">주 속성 선택</label>
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { attr: ATTRIBUTES.STR, icon: Sword, color: 'text-red-400', border: 'border-red-900' },
                        { attr: ATTRIBUTES.AGI, icon: Wind, color: 'text-green-400', border: 'border-green-900' },
                        { attr: ATTRIBUTES.INT, icon: Brain, color: 'text-blue-400', border: 'border-blue-900' }
                    ].map(({ attr, icon: Icon, color, border }) => (
                        <button
                            key={attr}
                            type="button"
                            onClick={() => { setSelectedAttr(attr); setJobClass(''); }}
                            className={`flex flex-col items-center justify-center p-3 rounded border transition-all ${
                                selectedAttr === attr 
                                ? `bg-gray-700 ${border} ring-1 ring-offset-1 ring-offset-gray-800 ${color.replace('text', 'ring')}` 
                                : 'bg-gray-800 border-gray-700 hover:bg-gray-700'
                            }`}
                        >
                            <Icon size={24} className={`mb-1 ${color}`} />
                            <span className={`text-xs font-bold ${color}`}>{attr}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Class Selection */}
            <div>
                 <label className="block text-sm font-medium text-gray-300 mb-2">직업 선택</label>
                 <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {Object.entries(CLASS_DATA[selectedAttr]).map(([name, info]) => (
                        <button
                            key={name}
                            type="button"
                            onClick={() => setJobClass(name)}
                            className={`relative group rounded overflow-hidden border-2 transition-all flex flex-col items-center bg-gray-700/50 ${
                                jobClass === name 
                                ? 'border-gaming-primary scale-105 shadow-lg shadow-indigo-500/20 z-10' 
                                : 'border-gray-700 opacity-70 hover:opacity-100 hover:border-gray-500'
                            }`}
                        >
                            <div className="w-full aspect-square bg-gray-800 relative">
                                <img 
                                    src={info.imageUrl} 
                                    alt={name} 
                                    onError={handleImageError}
                                    className="w-full h-full object-contain p-1" 
                                />
                                <span className={`absolute top-0.5 right-0.5 text-[8px] px-1 rounded ${
                                    info.type === '딜러' ? 'bg-red-900/80 text-red-200' : 'bg-green-900/80 text-green-200'
                                }`}>
                                    {info.type}
                                </span>
                            </div>
                            <div className="w-full py-1.5 bg-gray-900/90 text-center absolute bottom-0">
                                <span className="text-[10px] sm:text-xs text-white font-medium block px-1 truncate">{name}</span>
                            </div>
                        </button>
                    ))}
                 </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">비밀번호 설정</label>
              <input type="password" className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white" required />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gaming-secondary hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded transition disabled:opacity-50 mt-4"
            >
              {loading ? '제출 중...' : '가입 신청하기'}
            </button>
            <div className="text-center mt-4">
               <button type="button" onClick={() => setIsLogin(true)} className="text-gaming-primary text-sm hover:underline">로그인으로 돌아가기</button>
            </div>
          </form>
        )}
        <div className="mt-8 pt-4 border-t border-gray-700 text-xs text-center text-gray-500">
            <p>데모 계정:</p>
            <p>관리자: <code className="text-gray-300">admin</code> / <code className="text-gray-300">1234</code></p>
            <p>유저: <code className="text-gray-300">user</code> / <code className="text-gray-300">1234</code></p>
        </div>
      </div>
    </div>
  );
};

export default Auth;