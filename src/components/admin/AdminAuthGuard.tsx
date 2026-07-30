import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Lock, Mail, ShieldAlert, ArrowLeft, Loader2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/context/AuthContext';

interface AdminAuthGuardProps {
  onBackToApp: () => void;
  children: React.ReactNode;
}

export const AdminAuthGuard: React.FC<AdminAuthGuardProps> = ({ onBackToApp, children }) => {
  const { user, login, signInWithGoogle, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isGoogleLoggingIn, setIsGoogleLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If user is authenticated AND holds admin or staff permissions
  if (user && (user.role === 'admin' || user.role === 'staff')) {
    return <>{children}</>;
  }

  // If user is authenticated BUT is NOT an admin/staff
  if (user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-6 py-20 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md relative z-10"
        >
          <Card className="rounded-[36px] border border-neutral-800 bg-neutral-900 text-white shadow-2xl p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl mx-auto flex items-center justify-center">
              <ShieldAlert className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-black tracking-tight">ACCESS RESTRICTED</h2>
              <p className="text-neutral-400 text-sm font-medium">
                Signed in as <span className="text-white font-bold">{user.email}</span>. This account does not have Administrative or Staff privileges.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <Button
                onClick={logout}
                variant="outline"
                className="w-full h-12 border-neutral-800 bg-neutral-800 hover:bg-neutral-700 text-white rounded-2xl font-bold text-sm"
              >
                Sign Out & Switch Account
              </Button>
              <Button
                onClick={onBackToApp}
                className="w-full h-12 bg-white text-neutral-900 hover:bg-neutral-100 rounded-2xl font-black text-sm"
              >
                Return to Player Portal
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  // If user is not logged in: Discrete Admin Login Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoggingIn(true);
    setError(null);
    try {
      await login(email.trim(), password);
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your admin credentials.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoggingIn(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setError(err?.message || 'Google authentication failed.');
    } finally {
      setIsGoogleLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-6 py-20 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="mb-6">
          <button 
            onClick={onBackToApp}
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Public Site
          </button>
        </div>

        <Card className="rounded-[40px] border border-neutral-800 bg-neutral-900/90 backdrop-blur-2xl text-white shadow-2xl p-8 md:p-10 space-y-6">
          <CardContent className="p-0 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl mx-auto flex items-center justify-center mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight uppercase">Staff & Admin Portal</h1>
              <p className="text-neutral-400 text-xs md:text-sm font-medium">
                Authorized management access only. Enter administrative credentials to manage settings and courts.
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoggingIn || isLoggingIn}
              className="w-full h-13 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-3 transition-all"
            >
              {isGoogleLoggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Sign In with Admin Google Account</span>
                </>
              )}
            </Button>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-neutral-800 w-full" />
              <span className="bg-neutral-900 px-3 text-[10px] font-black tracking-widest text-neutral-500 uppercase absolute">
                or admin email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-[0.15em] text-neutral-400 ml-1">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <Input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@dayoskitchen.com"
                    className="h-12 pl-11 pr-4 rounded-xl border-neutral-800 bg-neutral-950 text-white text-sm font-semibold focus:border-amber-500 focus:ring-0 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-[0.15em] text-neutral-400 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <Input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="h-12 pl-11 pr-4 rounded-xl border-neutral-800 bg-neutral-950 text-white text-sm font-semibold focus:border-amber-500 focus:ring-0 transition-all"
                  />
                </div>
              </div>

              <Button 
                type="submit"
                disabled={isLoggingIn || isGoogleLoggingIn}
                className="w-full h-13 bg-amber-500 hover:bg-amber-600 text-neutral-950 rounded-2xl font-black text-sm transition-all shadow-lg shadow-amber-500/10 mt-2"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    Authenticate Admin
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
