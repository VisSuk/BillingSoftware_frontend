//----------------!!!!!!!!!!MERCHANTS & PROVIDERS ARE SAME!!!!!!!!!!-------------------
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import { Provider } from '../types';
import { fetchMerchantsApi } from '@/services/allApi';
// import { providerService } from '../services/providerService';

const ITEMS_PER_PAGE = 10;

const StatusBadge: React.FC<{ status: Provider['status'] }> = ({ status }) => {
  const configs = {
    active: 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-900/30',
    paused: 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    cancelled: 'bg-red-50 text-red-500 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30',
      inactive: 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/30',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-tighter ${configs[status]}`}>
      {status}
    </span>
  );
};

export const Providers: React.FC = () => {
  const navigate = useNavigate();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<Provider['status'] | 'All'>('All');

  const fetchMerchants = async () => {
    try {
      const result = await fetchMerchantsApi();
      console.log(result.data)

      if (result.status === 200) {
        const mappedProviders = result.data.map((merchant: any) => ({
          id: merchant._id,
          name: merchant.name,
          address: merchant.address,
          contactPerson: merchant.contactPerson,
          email: merchant.email,
          phone: merchant.phone,
          status: merchant.userStatus,
          logo: merchant.logo || `https://picsum.photos/seed/${merchant.name}/120/120`,
          memberSince: merchant.createdAt?.split("T")[0] || ""
        }));

        setProviders(mappedProviders);
      }

    } catch (error) {
      console.log("Error fetching merchants");
    }
  };

  useEffect(() => {
    fetchMerchants();
  }, []);

  // Filtering Logic
  const filteredProviders = providers.filter(p =>
    statusFilter === 'All' ? true : p.status === statusFilter
  );

  const totalPages = Math.ceil(filteredProviders.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProviders = filteredProviders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleRowClick = (id: string) => {
    navigate(`/providers/${id}`);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(e.target.value as any);
    setCurrentPage(1);
  };

return (
  <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-500">
    <div className="flex items-center gap-4 bg-sky-50/50 dark:bg-sky-900/10 p-6 rounded-2xl border border-sky-100 dark:border-sky-900/20 transition-colors duration-300">
      <div className="bg-sky-100 dark:bg-sky-900/20 p-3 rounded-xl text-sky-600 dark:text-sky-400">
        <Building2 size={28} />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Merchants</h2>
        <p className="text-slate-500 dark:text-slate-400">Here is a list of your service merchants.</p>
      </div>
    </div>

    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">All Merchants</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">A list of all service merchants for your account.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial min-w-[140px]">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
              <Filter size={14} />
            </div>
            <select
              value={statusFilter}
              onChange={handleFilterChange}
              className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-sky-500/20 appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
            >
              <option value="All">All Statuses</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="cancelled">Canceled</option>
              <option value="inactive">Inactive</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/30 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-4">Merchant</th>
              <th className="px-6 py-4">Contact Person</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {paginatedProviders.length > 0 ? (
              paginatedProviders.map((provider) => (
                <tr
                  key={provider.id}
                  onClick={() => handleRowClick(provider.id)}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-all cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={provider.logo} alt="" className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700" />
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-slate-200 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors flex items-center gap-1">
                          {provider.name} <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 text-sky-500" />
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 max-w-[200px] truncate">{provider.address}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 font-medium">{provider.contactPerson}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-500">{provider.email}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-500">{provider.phone}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={provider.status} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500 italic">
                  No merchants found matching this status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 flex items-center justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-semibold text-slate-900 dark:text-slate-200">{startIndex + 1}</span> to <span className="font-semibold text-slate-900 dark:text-slate-200">{Math.min(startIndex + ITEMS_PER_PAGE, filteredProviders.length)}</span> of <span className="font-semibold text-slate-900 dark:text-slate-200">{filteredProviders.length}</span> merchants
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-[40px] h-10 px-2 text-sm font-bold rounded-lg border transition-all ${currentPage === page
                      ? 'bg-sky-500 border-sky-500 text-white shadow-md shadow-sky-100 dark:shadow-sky-900/20'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-sky-300 dark:hover:border-sky-600 hover:text-sky-600 dark:hover:text-sky-400'
                    }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
);
};
