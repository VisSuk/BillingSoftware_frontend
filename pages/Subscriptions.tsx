import React, { useState, useEffect } from 'react';
import {
  Package,
  Check,
  Loader2,
  ShieldCheck,
  DollarSign,
  Search,
  TrendingUp
} from 'lucide-react';
import { formatCurrency } from '../utils/formatDateTime';
import { fetchActiveSubsApi } from '@/services/allApi';

interface ActiveSubscription {
  _id: string;
  status: string;
  startDate: string;
  merchantId: {
    _id: string;
    name: string;
    logo: string;
    status: string;
  };
  subscriptionTierId: {
    _id: string;
    name: string;
    price: number;
    billingCycle: string;
    features: string[];
  };
}

export const Subscriptions: React.FC = () => {
  const [subscriptions, setSubscriptions] = useState<ActiveSubscription[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const result = await fetchActiveSubsApi(searchTerm);

      if (result.status === 200) {
        setSubscriptions(result.data);
      }
    } catch (error) {
      console.log('Error fetching active subscriptions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, [searchTerm]);

  const totalMonthlySpend = subscriptions.reduce(
    (acc, sub) => acc + sub.subscriptionTierId.price,
    0
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in duration-500 pb-20">

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">

          <div className="flex items-center gap-5">
            <div className="bg-sky-500 p-4 rounded-2xl text-white shadow-xl">
              <Package size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
                Active Subscriptions
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Manage your active plans and monitor billing.
              </p>
            </div>
          </div>

          <div className="relative group">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search merchants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-sky-500/10 transition-all w-full sm:w-64 font-medium"
            />
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-slate-900 dark:bg-sky-600 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10">
            <DollarSign size={160} />
          </div>

          <p className="text-sky-400 dark:text-sky-100 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
            Total Monthly Spend
          </p>

          <span className="text-4xl font-black tracking-tighter">
            {formatCurrency(totalMonthlySpend)}
          </span>

          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-sky-200/70">
            <TrendingUp size={14} /> {subscriptions.length} Active Plans
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center py-20">
          <Loader2 size={40} className="animate-spin text-sky-500" />
        </div>
      )}

      {/* Cards */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {subscriptions.map((sub) => (
            <div
              key={sub._id}
              className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all"
            >
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-8">

                  <div className="flex items-center gap-4">
                    <img
                      src={sub.merchantId.logo}
                      alt={sub.merchantId.name}
                      className="h-14 w-14 rounded-2xl object-cover ring-2 ring-slate-100 dark:ring-slate-800 shadow-sm"
                    />

                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">
                        {sub.merchantId.name}
                      </h3>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                          {sub.subscriptionTierId.name}
                        </span>
                        <div className="h-1 w-1 bg-slate-300 rounded-full"></div>
                        <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest">
                          {sub.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-black text-slate-900 dark:text-slate-100">
                      {formatCurrency(sub.subscriptionTierId.price)}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {sub.subscriptionTierId.billingCycle}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <ShieldCheck size={12} className="text-sky-500" />
                    Plan Features
                  </h4>

                  <ul className="grid grid-cols-1 gap-3">
                    {sub.subscriptionTierId.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 font-medium"
                      >
                        <div className="bg-emerald-100 dark:bg-emerald-900/30 p-1 rounded-full">
                          <Check
                            size={12}
                            className="text-emerald-600 dark:text-emerald-400"
                            strokeWidth={3}
                          />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="tier-buttons mt-8 flex gap-4">
                  {/* Downgrade Button */}
                  <button className="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95">
                    Downgrade to Basic
                  </button>

                  {/* Upgrade Button */}
                  <button className="flex-1 py-3 rounded-2xl bg-sky-500 text-white font-bold text-sm hover:bg-sky-600 transition-all shadow-lg shadow-sky-200/50 dark:shadow-sky-900/40 active:scale-95">
                    Upgrade to Premium
                    </button>
                </div>
              </div>
            </div>
          ))}

          {!subscriptions.length && (
            <div className="col-span-full text-center py-20 text-slate-400 font-medium">
              No active subscriptions found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
