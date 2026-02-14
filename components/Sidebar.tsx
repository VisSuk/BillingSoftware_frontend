
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Wallet, 
  CreditCard, 
  Settings,
  Layers
} from 'lucide-react';

const MENU_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/providers', label: 'Merchant', icon: Building2 },
  { path: '/payments', label: 'Payments & Invoices', icon: Wallet },
  { path: '/subscriptions', label: 'Subscriptions', icon: CreditCard },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 transition-colors duration-300">
      <div className="p-6 flex items-center gap-2 mb-2">
        <div className="bg-sky-500 p-2 rounded-lg">
          <Layers className="text-white" size={20} />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">User's Panel</h1>
      </div>
      
      <nav className="flex-1 px-3 space-y-1">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 dark:text-sky-400 border-r-4 border-sky-500' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Current Plan</p>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Professional</p>
          <div className="mt-3 h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-sky-500 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2">12 days remaining in cycle</p>
        </div>
      </div>
    </aside>
  );
};
