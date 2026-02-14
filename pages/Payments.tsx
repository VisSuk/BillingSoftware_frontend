
import React, { useEffect, useState, useMemo } from 'react';
import {
  Wallet,
  Download,
  Search,
  Filter,
  Calendar,
  Loader2,
  CheckCircle2,
  FileText,
  X,
  CreditCard,
  DollarSign,
  Lock
} from 'lucide-react';
import { formatCurrency } from '../utils/formatDateTime';
import { fetchDuePaymentsApi, fetchPaymentHistoryApi } from '@/services/allApi';

// const INVOICES = [
//   { id: 'INV-2024-001', date: '2024-07-01', status: 'Paid', amount: 99.00 },
//   { id: 'INV-2024-002', date: '2024-06-01', status: 'Paid', amount: 99.00 },
//   { id: 'INV-2024-003', date: '2024-05-01', status: 'Paid', amount: 99.00 },
//   { id: 'INV-2024-004', date: '2024-04-01', status: 'Paid', amount: 49.00 },
//   { id: 'INV-2024-005', date: '2024-03-01', status: 'Paid', amount: 49.00 },
// ];

// const DUE_INVOICES = [
//   { id: 'INV-2024-006', date: '2024-08-15', amount: 199.00, merchant: 'Innovate Inc.' },
//   { id: 'INV-2024-007', date: '2024-08-20', amount: 49.00, merchant: 'FitZone Gym' },
// ];




export const Payments: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'history' | 'due'>('history');
  const [searchTerm, setSearchTerm] = useState('');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<{ id: string, visible: boolean, message?: string }>({ id: '', visible: false });
  const [payingInvoice, setPayingInvoice] = useState<any | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const [invoiceHistory, setInvoiceHistory] = useState<any[]>([])
  const [dueInvoices, setDueInvoices] = useState<any[]>([])

  const fetchPayments = async () => {
    try {
      const historyRes = await fetchPaymentHistoryApi()
      console.log(historyRes)
      const dueRes = await fetchDuePaymentsApi()
      console.log(dueRes)
      if (historyRes.status === 200) {
        const formattedHistory = historyRes.data.map((item: any) => ({
          id: item.invoiceId || item._id,
          date: item.date,
          amount: item.amount,
          status: item.status
        }));
        setInvoiceHistory(formattedHistory);
      }

      if (dueRes.status === 200) {
        const formattedDue = dueRes.data.map((item: any) => ({
          id: item.invoiceId || item._id,
          date: item.date,
          amount: item.amount,
          merchant: item.merchantName || item.merchant
        }));
        setDueInvoices(formattedDue);
      }
    } catch (error) {
      console.log('Somethign went wrong')
    }
  }

  const filteredInvoices = useMemo(() => {
    const list = activeTab === 'history' ? invoiceHistory : dueInvoices;
    return list.filter(invoice =>
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.date.includes(searchTerm) ||
      ('merchant' in invoice && invoice.merchant.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, activeTab, invoiceHistory, dueInvoices]);

  const handleDownloadPDF = async (invoice: any) => {
    setDownloadingId(invoice.id);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const content = `Invoice ID: ${invoice.id}\nDate: ${invoice.date}\nAmount: $${invoice.amount}\nStatus: ${invoice.status || 'Due'}\n\nThank you for your business!`;
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoice.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadingId(null);
    setShowToast({ id: invoice.id, visible: true, message: 'Download Started!' });
    setTimeout(() => setShowToast(prev => ({ ...prev, visible: false })), 4000);
  };

  const handlePayInvoice = (invoice: any) => {
    setPayingInvoice(invoice);
  };

  const confirmPayment = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    const invoiceId = payingInvoice?.id || '';
    setPayingInvoice(null);
    setShowToast({ id: invoiceId, visible: true, message: 'Payment Successful!' });
    setTimeout(() => setShowToast(prev => ({ ...prev, visible: false })), 4000);
  };

  useEffect(() => {
    fetchPayments()
  }, [])


  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-500 relative">
      {/* Toast Notification */}
      {showToast.visible && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-right-10 duration-300">
          <div className="bg-white/20 p-1.5 rounded-lg">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="font-bold text-sm">{showToast.message}</p>
            <p className="text-xs opacity-90">{showToast.id} processing confirmed.</p>
          </div>
          <button onClick={() => setShowToast({ ...showToast, visible: false })} className="ml-4 hover:bg-white/10 p-1 rounded-full transition-colors">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-300">
        <div className="bg-sky-100 dark:bg-sky-900/20 p-3 rounded-xl text-sky-600 dark:text-sky-400">
          <Wallet size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Payments & Invoices</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Review your full billing lifecycle and clear outstanding dues.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-colors duration-300">
        <div className="px-6 pt-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-800/30">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 relative ${activeTab === 'history' ? 'border-sky-500 text-sky-600 dark:text-sky-400' : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
            >
              Payment History
            </button>
            <button
              onClick={() => setActiveTab('due')}
              className={`px-6 py-3 text-sm font-bold transition-all border-b-2 relative ${activeTab === 'due' ? 'border-sky-500 text-sky-600 dark:text-sky-400' : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
            >
              Due Payments
              {dueInvoices.length > 0 && (
                <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
                  {dueInvoices.length}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="p-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${activeTab === 'due' ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
              {activeTab === 'history' ? <Calendar size={18} /> : <DollarSign size={18} />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {activeTab === 'history' ? 'Recent History' : 'Outstanding Balances'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-500 font-medium uppercase tracking-wider">
                {filteredInvoices.length} {filteredInvoices.length === 1 ? 'item' : 'items'} found
              </p>
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={16} />
              <input
                type="text"
                placeholder="Search by ID, date, or merchant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm dark:text-slate-200 outline-none focus:ring-2 focus:ring-sky-500/20 transition-all font-medium"
              />
            </div>
            <button className="p-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all rounded-xl">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/30 text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">{activeTab === 'history' ? 'Transaction Date' : 'Due Date'}</th>
                {activeTab === 'history' && <th className="px-6 py-4">Payment Status</th>}
                {activeTab === 'due' && <th className="px-6 py-4">Merchant</th>}
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-slate-50/30 dark:hover:bg-slate-800/20 transition-colors text-sm group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText size={16} className="text-slate-400" />
                        <span className="font-bold text-slate-700 dark:text-slate-300">{invoice.id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">{invoice.date}</td>

                    {activeTab === 'history' && (
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black border border-emerald-100 dark:border-emerald-900/30 uppercase tracking-wider">
                          {'status' in invoice ? invoice.status : 'Paid'}
                        </span>
                      </td>
                    )}

                    {activeTab === 'due' && (
                      <td className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">
                        {'merchant' in invoice ? invoice.merchant : ''}
                      </td>
                    )}

                    <td className={`px-6 py-4 text-right font-black ${activeTab === 'due' ? 'text-red-500' : 'text-slate-900 dark:text-slate-100'}`}>
                      {formatCurrency(invoice.amount)}
                    </td>

                    <td className="px-6 py-4 text-right">
                      {activeTab === 'history' ? (
                        <button
                          onClick={() => handleDownloadPDF(invoice as any)}
                          disabled={downloadingId === invoice.id}
                          className={`flex items-center gap-2 ml-auto text-[11px] font-bold px-3 py-1.5 rounded-lg border transition-all shadow-sm active:scale-95 disabled:opacity-70 ${downloadingId === invoice.id
                            ? 'bg-sky-50 dark:bg-sky-900/20 text-sky-600 border-sky-200'
                            : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-200 dark:hover:border-sky-900'
                            }`}
                        >
                          {downloadingId === invoice.id ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} PDF
                        </button>
                      ) : (
                        <button
                          onClick={() => handlePayInvoice(invoice as any)}
                          className="flex items-center gap-2 ml-auto text-[11px] font-black bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition-all shadow-lg shadow-red-100 dark:shadow-none active:scale-95"
                        >
                          <CreditCard size={14} /> Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-24 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-300">
                        <Search size={32} />
                      </div>
                      <p className="text-slate-400 dark:text-slate-500 font-medium italic">
                        {activeTab === 'history' ? 'No payment history matching your search.' : 'All caught up! No outstanding invoices found.'}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Modal */}
      {payingInvoice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={() => !isProcessing && setPayingInvoice(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200 dark:border-slate-800">
            <div className="p-10 text-center">
              <div className="mx-auto w-20 h-20 rounded-3xl flex items-center justify-center mb-8 shadow-lg bg-emerald-500 text-white">
                <DollarSign size={36} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-slate-100 mb-2 leading-tight">Pay Due Invoice</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-10 font-medium">
                Settle the balance of <span className="font-bold text-slate-900 dark:text-slate-100">{formatCurrency(payingInvoice.amount)}</span> for {payingInvoice.merchant}.
              </p>

              <div className="bg-slate-900 dark:bg-slate-800 rounded-[2rem] p-8 mb-8 text-left border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-20">
                  <CreditCard size={80} className="text-white rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                </div>
                <div className="relative z-10 text-white">
                  <div className="flex justify-between items-start mb-10">
                    <div className="h-10 w-14 bg-amber-400/80 rounded-lg shadow-inner"></div>
                    <div className="text-white/60 font-black text-xs uppercase tracking-widest">VISA</div>
                  </div>
                  <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Default Payment Method</p>
                  <p className="text-xl font-black tracking-[0.2em] mb-6">•••• •••• •••• 4242</p>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 mb-10 text-left border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount to Charge</span>
                  <span className="text-xl font-black text-slate-900 dark:text-slate-100">{formatCurrency(payingInvoice.amount)}</span>
                </div>
                <div className="h-px bg-slate-200 dark:bg-slate-700 my-3"></div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-bold italic">
                  <Lock size={10} className="text-emerald-500" /> Secure transaction via BillingFlow Gateway
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={confirmPayment}
                  disabled={isProcessing}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4.5 rounded-2xl transition-all shadow-xl shadow-emerald-100 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70"
                >
                  {isProcessing ? <Loader2 size={24} className="animate-spin" /> : <><CheckCircle2 size={24} /> Confirm Payment</>}
                </button>
                <button
                  onClick={() => setPayingInvoice(null)}
                  disabled={isProcessing}
                  className="w-full bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 font-bold py-4 rounded-2xl transition-all border border-slate-200 dark:border-slate-700 active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </div>
            {!isProcessing && (
              <button
                onClick={() => setPayingInvoice(null)}
                className="absolute top-6 right-6 p-3 text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 bg-slate-50 dark:bg-slate-800 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
