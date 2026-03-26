import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Chrome, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: (credentials?: any) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onLogin({ email, password });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSSOLogin = async () => {
    setIsLoading(true);
    try {
      await onLogin(); // Trigger default login logic
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <div className="flex-1 bg-primary p-12 flex flex-col justify-between text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -mr-64 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl" />
        
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <ShieldCheck className="text-primary w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tight">EquityFlow</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-5xl font-black leading-tight mb-6">Manage your equity with confidence.</h1>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            EquityFlow helps employees track, exercise, and model their stock options in a secure, high-fidelity platform.
          </p>
        </div>

        <div className="relative z-10 text-sm font-medium opacity-60">
          © 2026 EquityFlow Platforms Inc.
        </div>
      </div>

      <div className="flex-1 bg-background flex items-center justify-center p-8 md:p-20">
        <div className="w-full max-w-sm space-y-8">
          <div>
            <h2 className="text-3xl font-black text-foreground mb-2">Welcome back</h2>
            <p className="text-muted-foreground">Sign in to manage your portfolio.</p>
          </div>

          <button 
            onClick={handleSSOLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white dark:bg-card border border-border rounded-xl font-bold text-foreground hover:bg-muted transition-all shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin text-primary" /> : <Chrome className="w-5 h-5 text-primary" />}
            Sign in with SSO
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-4 text-muted-foreground font-bold tracking-widest">or email</span>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@company.com"
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-sm text-foreground focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Password</label>
                <a href="#" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-wider">Forgot?</a>
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-sm text-foreground focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
            
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all active:scale-95 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-muted-foreground">
            Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Contact your HR team.</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
