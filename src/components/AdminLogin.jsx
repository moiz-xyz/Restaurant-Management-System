import { useState } from 'react';
import { DB } from '../data/mockDb';
import { Lock, Mail, ArrowLeft, ShieldCheck, ChevronRight } from 'lucide-react';

export default function AdminLogin({ onLogin, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const admin = DB.admins.find(a => a.email === email && a.password === password);
    if (admin) {
      onLogin();
    } else {
      setError('Invalid credentials. Try: admin@restaurant.com / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      
      {/* 1. Left Side: Visual Branding (Hidden on mobile, beautiful on desktop) */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-gradient-to-br from-gray-900 via-gray-800 to-orange-600 p-12 flex-col justify-between text-white relative overflow-hidden">
        {/* Abstract background decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-black/20 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-orange-500 p-2 rounded-lg">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">RestoSecure</span>
          </div>
          
          <h2 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            Command Center <br />
            <span className="text-orange-500">Access.</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-md">
            The heart of your restaurant operations. Manage orders, tables, and staff from one centralized dashboard.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-sm text-gray-400 font-medium">
          <span>Enterprise Grade Security</span>
          <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
          <span>v2.4.0</span>
        </div>
      </div>

      {/* 2. Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 lg:p-24 bg-gray-50">
        <div className="max-w-md w-full">
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="md:hidden flex flex-col items-center mb-10">
            <div className="bg-orange-500 p-3 rounded-2xl mb-4 shadow-lg shadow-orange-200">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black text-gray-900">Admin Login</h1>
          </div>

          <div className="hidden md:block mb-10">
            <h1 className="text-4xl font-black text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-500">Please enter your management credentials.</p>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-xl animate-in fade-in slide-in-from-left-2">
              <div className="flex">
                <div className="flex-shrink-0">
                  <XCircle className="h-5 w-5 text-red-500" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black-400 group-focus-within:text-orange-500 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-black-100 text-gray-900 rounded-2xl outline-none focus:border-orange-500 transition-all font-semibold"
                  placeholder="name@restaurant.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 text-gray-900 border-black-100 rounded-2xl outline-none focus:border-orange-500 transition-all font-semibold"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 hover:bg-orange-600 text-white font-black py-4 rounded-2xl transition-all transform active:scale-95 flex items-center justify-center gap-2 group shadow-xl shadow-gray-200"
            >
              Authorize Access
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onBack}
              className="w-full bg-transparent hover:bg-gray-100 text-gray-500 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </form>

          <p className="mt-12 text-center text-xs text-gray-400">
            Protected by hardware-level encryption. <br />
            Unauthorized access is strictly monitored.
          </p>
        </div>
      </div>
    </div>
  );
}