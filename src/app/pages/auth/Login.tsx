import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('admin@sahara.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('isAuthenticated', 'true');
      // Require 2FA after login
      localStorage.removeItem('isVerified'); 
      navigate('/verify');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#13131A] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1C1C24] rounded-2xl shadow-2xl border border-white/5 p-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-tr from-[#FF9F43] to-[#E07B22] rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(201,106,43,0.4)] mb-4">
            <Shield size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h1>
          <p className="text-[#A0A0B2] text-sm mt-2">Sign in to the Premium Admin Dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-[#A0A0B2] mb-1.5">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#13131A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all"
              placeholder="admin@sahara.com"
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-sm font-medium text-[#A0A0B2]">Password</label>
              <a href="#" className="text-xs text-[#FF9F43] hover:text-[#FF9F43]/80 transition-colors">Forgot password?</a>
            </div>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#13131A] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#FF9F43] focus:ring-1 focus:ring-[#FF9F43] transition-all"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-[#FF9F43] hover:bg-[#E07B22] text-white rounded-xl font-bold transition-all shadow-[0_4px_15px_rgba(201,106,43,0.3)] hover:shadow-[0_6px_25px_rgba(201,106,43,0.5)] hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 mt-4"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
