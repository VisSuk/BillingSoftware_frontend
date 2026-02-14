
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sun, Moon, Bell, User as UserIcon, LogOut, Check, Info, 
  CreditCard, Clock, X, Settings, Shield, ChevronRight, AlertCircle, Loader2 
} from 'lucide-react';
import { User } from '../types';
import { authAPI } from '../services/authAPI';
import { serverUrl } from '@/services/serverUrl';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    title: 'Payment Successful',
    message: 'Your payment for "Professional Plan" was successful.',
    time: '2 hours ago',
    type: 'success',
    read: false,
  },
  {
    id: 2,
    title: 'New Provider Added',
    message: 'CloudScale Systems has been added to your dashboard.',
    time: '5 hours ago',
    type: 'info',
    read: false,
  },
  {
    id: 3,
    title: 'Invoice Due Soon',
    message: 'Invoice INV-2024-006 is due in 3 days.',
    time: '1 day ago',
    type: 'warning',
    read: true,
  },
];

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  
  const handleLogout = async () => {
    setIsLoggingOut(true);
    // Brief delay for better UX feel
    await new Promise(resolve => setTimeout(resolve, 800));
    authAPI.logout();
    window.location.href = '/#/login'; // Force redirect to login
    window.location.reload();
  };

  const markAllAsRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'success': return <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full"><Check size={14} /></div>;
      case 'warning': return <div className="p-2 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-full"><CreditCard size={14} /></div>;
      default: return <div className="p-2 bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 rounded-full"><Info size={14} /></div>;
    }
  };

  const toggleNotif = () => {
    setIsNotifOpen(!isNotifOpen);
    setIsProfileOpen(false);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    setIsNotifOpen(false);
  };

  const closeDropdowns = () => {
    setIsNotifOpen(false);
    setIsProfileOpen(false);
  };

  const handleNavigateToSettings = (tab: string) => {
    navigate(`/settings?tab=${tab}`);
    closeDropdowns();
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sticky top-0 z-30 transition-colors duration-300">
      <div className="flex-1"></div>
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors" 
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={toggleNotif}
            className={`p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors relative ${isNotifOpen ? 'bg-slate-50 dark:bg-slate-800' : ''}`} 
            title="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-sky-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            )}
          </button>

          {isNotifOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={closeDropdowns}></div>
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100">Notifications</h3>
                    {unreadCount > 0 && (
                      <span className="bg-sky-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                  <button 
                    onClick={markAllAsRead}
                    className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline disabled:opacity-50 disabled:no-underline"
                    disabled={unreadCount === 0}
                  >
                    Mark all as read
                  </button>
                </div>
                
                <div className="max-h-[400px] overflow-y-auto">
                  {notifications.length > 0 ? (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {notifications.map((notif) => (
                        <div 
                          key={notif.id} 
                          onClick={() => markAsRead(notif.id)}
                          className={`p-4 flex gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group ${!notif.read ? 'bg-sky-50/30 dark:bg-sky-900/5' : ''}`}
                        >
                          <div className="flex-shrink-0">{getNotifIcon(notif.type)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className={`text-sm font-bold truncate ${notif.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-slate-100'}`}>
                                {notif.title}
                              </p>
                              {!notif.read && <span className="w-2 h-2 bg-sky-500 rounded-full mt-1.5 flex-shrink-0"></span>}
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                              {notif.message}
                            </p>
                            <div className="flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">
                              <Clock size={10} /> {notif.time}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                      <div className="inline-flex p-3 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-300 dark:text-slate-600 mb-3">
                        <Bell size={24} />
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">No notifications found</p>
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={() => handleNavigateToSettings('notifications')}
                  className="w-full py-3 text-sm font-bold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border-t border-slate-100 dark:border-slate-800 transition-colors"
                >
                  View All Notifications
                </button>
              </div>
            </>
          )}
        </div>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

        {/* User Profile */}
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-tight">{user?.fullname || 'User'}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">Pro Account</p>
            </div>
            <button 
              onClick={toggleProfile}
              className={`h-10 w-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 hover:ring-2 hover:ring-sky-100 dark:hover:ring-sky-900/30 transition-all ${isProfileOpen ? 'ring-2 ring-sky-500' : ''}`}
            >
              {user?.profilePic ? (
                <img src={`${serverUrl}/Images/${user.profilePic}`} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                  <UserIcon size={20} />
                </div>
              )}
            </button>
            <button 
              onClick={() => setIsLogoutModalOpen(true)}
              className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors rounded-full sm:block hidden"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>

          {isProfileOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={closeDropdowns}></div>
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-white dark:border-slate-800 shadow-md">
                      {user?.avatar ? (
                        <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                          <UserIcon size={24} />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 dark:text-slate-100 truncate">{user?.name || 'John Doe'}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user?.email || 'john@example.com'}</p>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <button onClick={() => handleNavigateToSettings('profile')} className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 group-hover:text-sky-500 transition-colors">
                        <UserIcon size={16} />
                      </div>
                      <span className="font-medium">My Profile</span>
                    </div>
                    <ChevronRight size={14} className="text-slate-300" />
                  </button>
                  <button onClick={() => handleNavigateToSettings('account')} className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 group-hover:text-sky-500 transition-colors">
                        <Settings size={16} />
                      </div>
                      <span className="font-medium">Account Settings</span>
                    </div>
                    <ChevronRight size={14} className="text-slate-300" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => !isLoggingOut && setIsLogoutModalOpen(false)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 transition-colors">
            <div className="p-8 text-center">
              <div className="mx-auto w-16 h-16 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center mb-6">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Sign Out?</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                Are you sure you want to log out of your BillingFlow account?
              </p>
              
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-red-100 dark:shadow-red-900/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70"
                >
                  {isLoggingOut ? <Loader2 size={20} className="animate-spin" /> : 'Yes, Sign Out'}
                </button>
                <button 
                  onClick={() => setIsLogoutModalOpen(false)}
                  disabled={isLoggingOut}
                  className="w-full bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 font-bold py-3.5 rounded-2xl transition-all border border-slate-200 dark:border-slate-700 active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
