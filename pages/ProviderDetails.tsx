
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  User as UserIcon, 
  Calendar, 
  ShieldCheck,
  ExternalLink,
  MessageSquare,
  AlertTriangle,
  X,
  Loader2,
  CheckCircle2,
  Copy
} from 'lucide-react';
import { providerService } from '../services/providerService';
import { formatDate } from '../utils/formatDateTime';

export const ProviderDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const provider = id ? providerService.getById(id) : undefined;

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!provider) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center transition-colors">
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-full text-red-500 dark:text-red-400 mb-4">
          <ShieldCheck size={48} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Merchant Not Found</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">The merchant you are looking for does not exist or has been removed.</p>
        <button 
          onClick={() => navigate('/providers')}
          className="mt-6 flex items-center gap-2 text-sky-600 dark:text-sky-400 font-semibold hover:underline transition-colors"
        >
          <ArrowLeft size={18} /> Back to Merchants
        </button>
      </div>
    );
  }

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleReportIssue = async () => {
    setIsReporting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsReporting(false);
    setReportSuccess(true);
    setTimeout(() => {
      setIsReportModalOpen(false);
      setReportSuccess(false);
    }, 2000);
  };

  const statusColors = {
    Active: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-900/30',
    Paused: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/30',
    Canceled: 'bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30',
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <nav className="flex items-center gap-2 text-sm font-medium">
        <Link to="/providers" className="text-slate-400 dark:text-slate-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Merchants</Link>
        <span className="text-slate-300 dark:text-slate-700">/</span>
        <span className="text-slate-900 dark:text-slate-200">{provider.name}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
            <div className="h-32 bg-gradient-to-r from-sky-400 to-sky-600 dark:from-sky-600 dark:to-sky-800 relative">
              <div className="absolute -bottom-12 left-8 p-1 bg-white dark:bg-slate-900 rounded-2xl shadow-xl">
                <img src={provider.logo} alt={provider.name} className="h-24 w-24 rounded-xl object-cover ring-1 ring-slate-100 dark:ring-slate-800" />
              </div>
            </div>
            
            <div className="pt-16 pb-8 px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{provider.name}</h1>
                  <p className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-1">
                    <MapPin size={16} /> {provider.address}
                  </p>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold border uppercase tracking-widest ${statusColors[provider.status]}`}>
                  {provider.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-sky-200 dark:hover:border-sky-800 transition-colors">
                  <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 shadow-sm">
                    <UserIcon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Contact Person</p>
                    <p className="text-slate-900 dark:text-slate-200 font-semibold">{provider.contactPerson}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-sky-200 dark:hover:border-sky-800 transition-colors group relative">
                  <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 shadow-sm">
                    <Mail size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Email Address</p>
                    <div className="flex items-center gap-2">
                      <a 
                        href={`mailto:${provider.email}`}
                        className="text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-semibold break-all transition-colors flex items-center gap-1"
                      >
                        {provider.email}
                        <ExternalLink size={12} className="text-slate-300 dark:text-slate-600" />
                      </a>
                      <button 
                        onClick={() => handleCopy(provider.email, 'email')}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors text-slate-400 opacity-0 group-hover:opacity-100"
                        title="Copy to clipboard"
                      >
                        {copiedType === 'email' ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-sky-200 dark:hover:border-sky-800 transition-colors group">
                  <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 shadow-sm">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Phone Number</p>
                    <div className="flex items-center gap-2">
                      <a 
                        href={`tel:${provider.phone}`}
                        className="text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-semibold transition-colors flex items-center gap-1"
                      >
                        {provider.phone}
                        <ExternalLink size={12} className="text-slate-300 dark:text-slate-600" />
                      </a>
                      <button 
                        onClick={() => handleCopy(provider.phone, 'phone')}
                        className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors text-slate-400 opacity-0 group-hover:opacity-100"
                        title="Copy to clipboard"
                      >
                        {copiedType === 'phone' ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-sky-200 dark:hover:border-sky-800 transition-colors">
                  <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 shadow-sm">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Member Since</p>
                    <p className="text-slate-900 dark:text-slate-200 font-semibold">{formatDate(provider.memberSince)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm transition-colors">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              <MessageSquare size={20} className="text-sky-500" /> Additional Information
            </h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              This merchant handles various enterprise-level solutions. They have been consistently delivering high-quality service since their integration. 
              Billing is handled monthly and support tickets are responded to within 24 hours. For technical support, please use the contact details provided above.
            </p>
          </div>
        </div>

        <div className="w-full md:w-80 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm transition-colors">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-4">Quick Actions</h4>
            <div className="space-y-3">
              <button className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-sky-100 dark:shadow-sky-900/20 flex items-center justify-center gap-2">
                <ExternalLink size={18} /> Visit Website
              </button>
              <a 
                href={`mailto:${provider.email}`}
                className="w-full bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 font-bold py-3 rounded-xl transition-all border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2"
              >
                <Mail size={18} /> Email Merchant
              </a>
              <button 
                onClick={() => setIsReportModalOpen(true)}
                className="w-full bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 font-bold py-3 rounded-xl transition-all border border-red-100 dark:border-red-900/30 flex items-center justify-center gap-2"
              >
                <ShieldCheck size={18} /> Report Issue
              </button>
            </div>
          </div>

          <div className="bg-sky-50 dark:bg-sky-900/10 rounded-3xl p-6 border border-sky-100 dark:border-sky-900/20">
            <h4 className="font-bold text-sky-900 dark:text-sky-300 mb-2">Need Help?</h4>
            <p className="text-sm text-sky-700 dark:text-sky-400 leading-relaxed mb-4">
              If you have any questions regarding this merchant's billing or services, our support team is here to help.
            </p>
            <button className="text-sm font-bold text-sky-600 dark:text-sky-400 hover:text-sky-700 flex items-center gap-1 transition-colors">
              Contact Support <ArrowLeft className="rotate-180" size={14} />
            </button>
          </div>
        </div>
      </div>

      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => !isReporting && setIsReportModalOpen(false)}
          ></div>
          
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 text-center">
              {reportSuccess ? (
                <div className="space-y-4 animate-in fade-in scale-in duration-300">
                  <div className="mx-auto w-16 h-16 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Issue Reported</h3>
                  <p className="text-slate-500 dark:text-slate-400">Your report has been sent to our compliance team. We'll investigate and update you shortly.</p>
                </div>
              ) : (
                <>
                  <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-6">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Report an Issue?</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-8">
                    Are you sure you want to report an issue with <span className="font-bold text-slate-700 dark:text-slate-300">{provider.name}</span>? 
                    Our team will be notified immediately to investigate.
                  </p>
                  
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={handleReportIssue}
                      disabled={isReporting}
                      className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-red-100 dark:shadow-red-900/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70"
                    >
                      {isReporting ? <Loader2 size={20} className="animate-spin" /> : 'Yes, Report Issue'}
                    </button>
                    <button 
                      onClick={() => setIsReportModalOpen(false)}
                      disabled={isReporting}
                      className="w-full bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 font-bold py-3.5 rounded-2xl transition-all border border-slate-200 dark:border-slate-700 active:scale-95 disabled:opacity-70"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
            
            <button 
              onClick={() => setIsReportModalOpen(false)}
              disabled={isReporting}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
