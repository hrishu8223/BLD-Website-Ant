// Ye page admin ko access dene ke liye hai. Iska design bahut hi modern aur secure IT company jaisa hai.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Lock, Mail, ArrowRight, Eye, EyeOff } from "lucide-react";

interface AdminLoginProps {
  onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password.trim();

    if (email === "admin@boldvibe.com" && password === "admin123") {
      onLogin();
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-[400px]">
        {/* Logo/Header */}
        <div className="text-center mb-6">
          <div className="inline-flex p-4 bg-white border border-gray-100 rounded-[2rem] shadow-xl shadow-blue-500/5 mb-4 text-blue-600">
            <ShieldCheck size={40} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight italic">
            BOLDVIBE <span className="text-blue-600 not-italic font-extrabold uppercase text-sm tracking-widest ml-1">Admin</span>
          </h1>
          <Link
            to="/"
            className="inline-block mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
          >
            ← Back to Website Home
          </Link>
        </div>

        {/* Login Card */}
        <div className="bg-white border border-gray-200 p-8 rounded-[2.5rem] shadow-2xl shadow-blue-900/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Access Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  // ADDED VALUE HERE
                  value={credentials.email} 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                  placeholder="admin@boldvibe.com"
                  onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] ml-1">Security Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  // ADDED VALUE HERE
                  value={credentials.password}
                  className="w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm"
                  placeholder="••••••••"
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-95">
              Enter Admin Suite <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;