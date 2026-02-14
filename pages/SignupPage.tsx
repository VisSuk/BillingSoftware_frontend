
import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { SignupForm } from '../components/auth/SignupForm';

interface SignupPageProps {
  onSignup: (data: any) => Promise<void>;
}

export const SignupPage: React.FC<SignupPageProps> = ({ onSignup }) => {

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 py-12">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-4 bg-sky-500 rounded-[1.5rem] shadow-2xl shadow-sky-200 mb-6">
            <Layers className="text-white h-10 w-10" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Join BillingFlow</h2>
          <p className="text-slate-500 mt-2 font-medium">Simplify your subscription lifecycle management today.</p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
          <SignupForm onSignup={onSignup} />
          
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-slate-500 text-sm font-semibold">
              Already have an account?{' '}
              <Link to="/login" className="text-sky-600 hover:text-sky-700 font-black underline decoration-sky-200 underline-offset-4">
                Sign in instead
              </Link>
            </p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
          &copy; 2024 BillingFlow Inc. &bull; Secure Multi-Tenant Architecture
        </p>
      </div>
    </div>
  );
};
