
import React, { useEffect, useState } from 'react';
// Added useNavigate import
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Package,
  DollarSign,
  Download,
  ArrowRight,
  TrendingUp,
  X,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { formatCurrency } from '../utils/formatDateTime';
import { providerService } from '../services/providerService';
import { fetchDashboardApi } from '@/services/allApi';

// const RECENT_PAYMENTS = [
//   { id: 'INV-2024-001', date: '2024-07-01', status: 'Paid', amount: 99.00 },
//   { id: 'INV-2024-002', date: '2024-06-01', status: 'Paid', amount: 99.00 },
//   { id: 'INV-2024-003', date: '2024-05-01', status: 'Paid', amount: 99.00 },
//   { id: 'INV-2024-004', date: '2024-04-01', status: 'Paid', amount: 49.00 },
// ];

// const MOCK_SUBSCRIPTIONS = [
//   { name: 'Starter', provider: 'GreenField Turf', price: 49, status: 'Active' },
//   { name: 'Professional', provider: 'FitZone Gym', price: 99, status: 'Active' },
//   { name: 'Professional', provider: 'Innovate Inc.', price: 99, status: 'Active' },
// ];

// const MOCK_DUE_DETAILS = [
//   { id: 'INV-2024-006', item: 'Enterprise Monthly Fee', due: '2024-08-15', amount: 199.00 },
// ];

export const Dashboard: React.FC = () => {
  // Initialized navigate hook
  const navigate = useNavigate();
  // const providers = providerService.getAll();
  // const providerCount = providers.length;
  // const subscriptionCount = MOCK_SUBSCRIPTIONS.length;
  const [dashboardData, setDashboardData] = useState<any>(null)
  console.log(dashboardData)
  const [loading, setLoading] = useState(true)

  const [activePopup, setActivePopup] = useState<'providers' | 'subscriptions' | 'due' | null>(null);

  const closePopup = () => setActivePopup(null);

  const fetchDashboard = async () => {
    try {
      const result = await fetchDashboardApi()
      if (result.status === 200) {
        setDashboardData(result.data)
      }
    } catch (err) {
      console.log("Dashboard error", err)
    }
    finally {
      setLoading(false)
    }}

    useEffect(() => {
      fetchDashboard()
    }, [])

    return (
      <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-500">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
          <div className="flex items-center gap-4">
            <div className="bg-sky-500 p-3 rounded-xl text-white shadow-lg shadow-sky-100 dark:shadow-sky-900/20">
              <Briefcase size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dashboard Overview</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Welcome back! Here's what's happening today.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-sm font-bold">
            <TrendingUp size={16} /> +12% from last month
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Active Merchants */}
          <button
            onClick={() => setActivePopup('providers')}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all group text-left cursor-pointer active:scale-95"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Active Merchants</h3>
              <div className="p-2 bg-sky-50 dark:bg-sky-900/20 text-sky-500 dark:text-sky-400 rounded-lg group-hover:bg-sky-500 group-hover:text-white transition-colors">
                <Package size={20} />
              </div>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 dark:text-slate-100">{dashboardData?.activeMerchants || 0}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">Click to view all merchants</p>
            </div>
          </button>

          {/* Card 2: My Subscriptions */}
          <button
            onClick={() => setActivePopup('subscriptions')}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all group text-left cursor-pointer active:scale-95"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">My Subscriptions</h3>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-500 dark:text-purple-400 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <TrendingUp size={20} />
              </div>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 dark:text-slate-100">{dashboardData?.totalSubscriptions || 0}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">Click for plan details</p>
            </div>
          </button>

          {/* Card 3: Total Due */}
          <button
            onClick={() => setActivePopup('due')}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all group text-left cursor-pointer active:scale-95"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Total Due</h3>
              <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 rounded-lg group-hover:bg-red-500 group-hover:text-white transition-colors">
                <DollarSign size={20} />
              </div>
            </div>
            <div>
              <p className="text-3xl font-black text-red-500 dark:text-red-400">{dashboardData?.totalDue || 0}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-medium">Click to see invoices</p>
            </div>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Recent Transactions</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Your latest billing activities and payments.</p>
            </div>
            <button className="flex items-center gap-2 text-sm font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-900/20 hover:bg-sky-100 dark:hover:bg-sky-900/40 px-5 py-2.5 rounded-xl transition-all active:scale-95">
              View All History <ArrowRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-800/30 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-4">Invoice ID</th>
                  <th className="px-6 py-4">Billing Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {dashboardData?.recentTransactions?.map((payment: any) => (
                  <tr key={payment.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors text-sm group">
                    <td className="px-6 py-4 font-bold text-slate-700 dark:text-slate-300">{payment.invoiceId}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">{payment.paymentDate}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black border border-emerald-100 dark:border-emerald-900/30 uppercase tracking-wider">
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-black text-slate-900 dark:text-slate-100">
                      {formatCurrency(payment.amount)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="flex items-center gap-2 ml-auto text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-200 dark:hover:border-sky-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 transition-all shadow-sm">
                        <Download size={14} /> Invoice
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popups Rendering */}
        {false && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={closePopup}
            ></div>

            <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
              {/* Modal Header */}
              <div className="p-8 pb-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${activePopup === 'providers' ? 'bg-sky-100 text-sky-600' :
                      activePopup === 'subscriptions' ? 'bg-purple-100 text-purple-600' : 'bg-red-100 text-red-600'
                    }`}>
                    {activePopup === 'providers' && <Package size={24} />}
                    {activePopup === 'subscriptions' && <TrendingUp size={24} />}
                    {activePopup === 'due' && <DollarSign size={24} />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">
                      {activePopup === 'providers' && 'Active Merchants'}
                      {activePopup === 'subscriptions' && 'Current Subscriptions'}
                      {activePopup === 'due' && 'Payment Breakdown'}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      {activePopup === 'providers' && 'Overview of all companies integrated with your account.'}
                      {activePopup === 'subscriptions' && 'A list of all active plans currently running.'}
                      {activePopup === 'due' && 'Detailed breakdown of your outstanding balance.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closePopup}
                  className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all text-slate-400 active:scale-90"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-8 pt-4 overflow-y-auto max-h-[60vh]">
                {activePopup === 'providers' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* {providers.map((p) => (
                      <div key={p.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 group hover:border-sky-300 transition-all">
                        <img src={p.logo} alt="" className="h-12 w-12 rounded-xl object-cover ring-2 ring-white dark:ring-slate-700 shadow-sm" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-900 dark:text-slate-100 truncate">{p.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-1">
                            <Building2 size={10} /> {p.contactPerson}
                          </p>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${p.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-600'
                          }`}>
                          {p.status}
                        </span>
                      </div>
                    ))} */}
                  </div>
                )}

                {activePopup === 'subscriptions' && (
                  <div className="space-y-4">
                    {/* {MOCK_SUBSCRIPTIONS.map((s, idx) => (
                      <div key={idx} className="flex items-center justify-between p-5 rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                          <div className="p-2.5 bg-sky-50 dark:bg-sky-900/20 text-sky-500 rounded-xl">
                            <ShieldCheck size={20} />
                          </div>
                          <div>
                            <p className="font-black text-slate-900 dark:text-slate-100">{s.name} Plan</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{s.provider}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-slate-900 dark:text-slate-100">${s.price}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase">per month</p>
                        </div>
                      </div>
                    ))} */}
                    <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/20 flex items-center gap-3">
                      <TrendingUp className="text-purple-500" size={18} />
                      <p className="text-xs text-purple-700 dark:text-purple-400 font-medium">
                        You are using <span className="font-bold">75%</span> of your professional tier capacity.
                      </p>
                    </div>
                  </div>
                )}

                {activePopup === 'due' && (
                  <div className="space-y-4">
                    <div className="bg-red-50 dark:bg-red-900/10 p-6 rounded-3xl border border-red-100 dark:border-red-900/20 mb-6">
                      <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">Total Outstanding</p>
                      <p className="text-4xl font-black text-red-600 dark:text-red-400">$199.00</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-2 mb-2">Invoice Details</h4>
                      {/* {MOCK_DUE_DETAILS.map((d, idx) => (
                        <div key={idx} className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-400">
                              <Download size={20} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 dark:text-slate-100">{d.item}</p>
                              <div className="flex items-center gap-3 text-xs text-slate-500">
                                <span className="flex items-center gap-1"><Calendar size={12} /> Due: {d.due}</span>
                                <span className="flex items-center gap-1 font-bold text-slate-400">ID: {d.id}</span>
                              </div>
                            </div>
                          </div>
                          <p className="font-black text-red-500">{formatCurrency(d.amount)}</p>
                        </div>
                      ))} */}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-8 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                <button
                  onClick={closePopup}
                  className="px-8 py-3 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-bold rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95 shadow-sm"
                >
                  Close View
                </button>
                <button
                  onClick={() => {
                    closePopup();
                    // Fixed navigate reference errors
                    if (activePopup === 'providers') navigate('/providers');
                    if (activePopup === 'subscriptions') navigate('/subscriptions');
                    if (activePopup === 'due') navigate('/payments');
                  }}
                  className="px-8 py-3 bg-sky-500 text-white font-bold rounded-2xl hover:bg-sky-600 transition-all shadow-lg shadow-sky-100 dark:shadow-sky-900/20 active:scale-95 flex items-center gap-2"
                >
                  Go to Details <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
