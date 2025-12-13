import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import { db } from '../services/mockData';
import { Notification } from '../types';

const Notifications: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [hasUnread, setHasUnread] = useState(false);

    const fetchNotifs = async () => {
        if (!db.currentUser) return;
        const data = await db.getNotifications(db.currentUser.id);
        setNotifications(data);
        setHasUnread(data.some(n => !n.read));
    };

    useEffect(() => {
        fetchNotifs();
        const interval = setInterval(fetchNotifs, 5000); // Polling for demo
        return () => clearInterval(interval);
    }, []);

    const handleOpen = async () => {
        setIsOpen(!isOpen);
        if (!isOpen && db.currentUser) {
            await db.markNotificationsRead(db.currentUser.id);
            setHasUnread(false);
        }
    };

    return (
        <div className="relative">
            <button onClick={handleOpen} className="p-2 text-gray-400 hover:text-white relative">
                <Bell size={20} />
                {hasUnread && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-gray-800"></span>}
            </button>
            
            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-50 overflow-hidden">
                    <div className="p-3 border-b border-gray-700 font-semibold text-sm">알림</div>
                    <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-4 text-center text-gray-500 text-sm">알림이 없습니다</div>
                        ) : (
                            notifications.map(n => (
                                <div key={n.id} className={`p-3 border-b border-gray-700 text-sm ${!n.read ? 'bg-gray-700/50' : ''}`}>
                                    <p className="text-gray-200">{n.message}</p>
                                    <p className="text-xs text-gray-500 mt-1">{n.timestamp.toLocaleTimeString()}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Notifications;