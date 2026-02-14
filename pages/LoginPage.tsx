
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';
import { Layers, Info, MousePointer2 } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, pass: string) => Promise<void>;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [demoCreds, setDemoCreds] = useState({ email: '', password: '' });



  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-4 bg-sky-500 rounded-[1.5rem] shadow-2xl shadow-sky-200 mb-6">
            <Layers className="text-white h-10 w-10" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">BillingFlow Portal</h2>
          <p className="text-slate-500 mt-2 font-medium">Log in to manage your professional services.</p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
          <button 
            // onClick={fillDemo}
            className="w-full mb-8 p-5 bg-sky-50/50 border border-sky-100 rounded-3xl text-left hover:bg-sky-50 transition-all group relative border-dashed"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sky-700">
                <Info size={18} />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Quick Test Access</span>
              </div>
              <span className="text-[9px] font-black bg-sky-500 text-white px-2 py-0.5 rounded-full flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <MousePointer2 size={10} /> Auto-fill
              </span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Email</span>
                <code className="font-bold text-sky-600">admin@example.com</code>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Pass</span>
                <code className="font-bold text-sky-600">admin123</code>
              </div>
            </div>
          </button>

          <LoginForm 
            onLogin={onLogin} 
            initialEmail={demoCreds.email} 
            initialPassword={demoCreds.password} 
          />

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-slate-500 text-sm font-semibold">
              New to our platform?{' '}
              <Link to="/signup" className="text-sky-600 hover:text-sky-700 font-black underline decoration-sky-200 underline-offset-4">
                Create Account
              </Link>
            </p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
          &copy; 2024 BillingFlow Inc. &bull; Enterprise Grade Billing
        </p>
      </div>
    </div>
  );
};
