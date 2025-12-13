import React, { useState } from 'react';
import { MOCK_BOSSES, CLASS_DETAILS, JOB_CLASSES } from '../constants';
import { Boss, Item } from '../types';
import { Info, UserPlus } from 'lucide-react';

const TeamManager: React.FC = () => {
  const [selectedBoss, setSelectedBoss] = useState<Boss>(MOCK_BOSSES[0]);
  const [raidSize, setRaidSize] = useState(20);
  const [slots, setSlots] = useState<any[]>(Array(20).fill(null));

  const handleSlotClick = (index: number) => {
    // In a real app, this would open a modal to search/select a user
    const newSlots = [...slots];
    if (newSlots[index]) {
        newSlots[index] = null;
    } else {
        // Toggle or set a default. Here we pick a random one for demo purposes so user can see different icons
        const randomClass = JOB_CLASSES[Math.floor(Math.random() * JOB_CLASSES.length)];
        newSlots[index] = { name: `플레이어 ${index + 1}`, class: randomClass };
    }
    setSlots(newSlots);
  };

  const handleAutoDistribute = () => {
      // Pick random classes to demonstrate the icons
      const filled = slots.map((s, i) => {
        const randomClass = JOB_CLASSES[Math.floor(Math.random() * JOB_CLASSES.length)];
        return { name: `자동유저 ${i + 1}`, class: randomClass };
      });
      setSlots(filled);
  };

  const handleClear = () => setSlots(Array(raidSize).fill(null));

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.style.display = 'none'; // Hide broken image
      e.currentTarget.nextElementSibling?.classList.remove('hidden'); // Show fallback text if any
  };

  return (
    <div className="space-y-6">
      {/* Raid Setup Config */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
            <Info size={18} className="text-gaming-primary"/> 레이드 설정
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">보스 선택</label>
            <div className="flex flex-col gap-2">
                {MOCK_BOSSES.map(boss => (
                    <button
                        key={boss.id}
                        onClick={() => setSelectedBoss(boss)}
                        className={`flex items-center gap-3 p-2 rounded border transition-all ${selectedBoss.id === boss.id ? 'bg-gaming-primary/20 border-gaming-primary text-white' : 'bg-gray-700 border-transparent text-gray-400 hover:bg-gray-600'}`}
                    >
                        <img src={boss.imageUrl} alt={boss.name} className="w-10 h-10 rounded object-cover" />
                        <div className="text-left">
                            <div className="font-medium">{boss.name}</div>
                            <div className="text-xs opacity-70">{boss.difficulty}</div>
                        </div>
                    </button>
                ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">공격대 규모</label>
            <input 
                type="number" 
                value={raidSize} 
                onChange={(e) => setRaidSize(Number(e.target.value))}
                className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white"
            />
          </div>

          <div>
             <label className="block text-sm text-gray-400 mb-2">드롭 아이템</label>
             <div className="bg-gray-900 rounded p-3 h-48 overflow-y-auto space-y-2 border border-gray-700">
                {selectedBoss.drops.map(drop => (
                    <div key={drop.id} className="flex items-center gap-2 p-2 bg-gray-800 rounded border border-gray-700">
                        <img src={drop.imageUrl} className="w-8 h-8 rounded" />
                        <div className="flex-1">
                            <div className="text-sm font-medium text-purple-300">{drop.name}</div>
                            <div className="text-xs text-yellow-500">{drop.pointCost} pts</div>
                        </div>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Raid Grid */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 shadow-lg">
        <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-semibold text-white">파티 구성</h3>
             <div className="flex gap-2">
                 <button onClick={handleAutoDistribute} className="px-3 py-1 bg-gaming-secondary/20 text-gaming-secondary border border-gaming-secondary rounded text-sm hover:bg-gaming-secondary/30">자동 배치</button>
                 <button onClick={handleClear} className="px-3 py-1 bg-red-500/20 text-red-400 border border-red-500 rounded text-sm hover:bg-red-500/30">초기화</button>
                 <button className="px-3 py-1 bg-gaming-primary text-white rounded text-sm hover:bg-indigo-600 font-bold">레이드 확정</button>
             </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {slots.slice(0, raidSize).map((slot, idx) => {
                const classInfo = slot ? CLASS_DETAILS[slot.class] : null;
                return (
                    <div 
                        key={idx} 
                        onClick={() => handleSlotClick(idx)}
                        className={`h-24 rounded border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors relative overflow-hidden ${
                            slot ? 'bg-gray-700 border-solid border-gray-600' : 'bg-gray-900/50 border-gray-700 hover:border-gray-500'
                        }`}
                    >
                        {slot ? (
                            <>
                                <div className="absolute top-1 right-1">
                                    <span className={`text-[9px] px-1 rounded ${classInfo?.type === '딜러' ? 'bg-red-900 text-red-100' : 'bg-green-900 text-green-100'}`}>
                                        {classInfo?.type || '직업'}
                                    </span>
                                </div>
                                {classInfo?.imageUrl ? (
                                    <img 
                                        src={classInfo.imageUrl} 
                                        alt={slot.class} 
                                        className="w-10 h-10 object-contain mb-1"
                                        onError={handleImageError}
                                    />
                                ) : (
                                    <div className="w-10 h-10 bg-gray-600 rounded-full mb-1 flex items-center justify-center text-xs">?</div>
                                )}
                                <span className="font-bold text-gaming-secondary text-xs truncate w-full text-center px-1">{slot.name}</span>
                                <span className="text-[10px] text-gray-400">{slot.class}</span>
                            </>
                        ) : (
                            <div className="text-gray-600 flex flex-col items-center">
                                <UserPlus size={20}/>
                                <span className="text-xs mt-1">빈 슬롯</span>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};

export default TeamManager;