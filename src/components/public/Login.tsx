import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, Mail, Lock, Loader2, ArrowRight, AlertCircle, ShieldCheck, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/context/AuthContext';

export const Login = ({ setView }: { setView: (v: string) => void }) => {
  const { login, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isGoogleLoggingIn, setIsGoogleLoggingIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setIsGoogleLoggingIn(true);
    setError(null);
    try {
      await signInWithGoogle();
      setView('dashboard');
    } catch (err: any) {
      console.error('Google Sign In Error:', err);
      setError(err?.message || 'Google authentication failed. Please try again or use email sign-in.');
    } finally {
      setIsGoogleLoggingIn(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    setIsLoggingIn(true);
    setError(null);
    try {
      await login(email.trim(), password);
      setView('dashboard');
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please check your credentials and try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-900 px-6 py-20 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-20"
          alt="Pickleball Background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/60 to-transparent" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl relative z-10 my-auto"
      >
        <Card className="rounded-[40px] md:rounded-[48px] border-none shadow-3xl bg-white/95 backdrop-blur-xl overflow-hidden p-8 md:p-12">
          <CardContent className="p-0 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-neutral-900 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-2xl text-lime-400 font-black text-2xl">
                D
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter leading-none">WELCOME BACK</h1>
              <p className="text-neutral-500 font-medium text-sm md:text-base">
                Sign in to book courts, manage reservations, and view stats.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl flex items-start gap-3 text-sm font-semibold">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Google Sign In Button */}
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoggingIn || isLoggingIn}
              className="w-full h-14 bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-800 rounded-[20px] font-bold text-base flex items-center justify-center gap-3 transition-all shadow-sm hover:shadow-md"
            >
              {isGoogleLoggingIn ? (
                <Loader2 className="w-5 h-5 animate-spin text-neutral-600" />
              ) : (
                <>
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </Button>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-neutral-200 w-full" />
              <span className="bg-white px-3 text-[10px] font-black tracking-widest text-neutral-400 uppercase absolute">
                or sign in with email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-[0.15em] text-neutral-500 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-neutral-900 transition-colors" />
                  <Input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="h-14 pl-12 pr-5 rounded-[18px] border-neutral-200 bg-neutral-50 text-base font-bold focus:ring-0 focus:border-neutral-900 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-[0.15em] text-neutral-500 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 group-focus-within:text-neutral-900 transition-colors" />
                  <Input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="h-14 pl-12 pr-5 rounded-[18px] border-neutral-200 bg-neutral-50 text-base font-bold focus:ring-0 focus:border-neutral-900 transition-all"
                  />
                </div>
              </div>

              <Button 
                type="submit"
                disabled={isLoggingIn || isGoogleLoggingIn}
                className="w-full h-15 bg-neutral-900 text-white rounded-[20px] font-black text-lg hover:scale-[1.01] transition-all shadow-xl mt-2"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    Sign In
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </Button>
            </form>

            <div className="pt-4 border-t border-neutral-100 text-center space-y-3">
              <p className="text-sm font-bold text-neutral-500">
                Don't have an account?{' '}
                <button onClick={() => setView('register')} className="text-neutral-900 underline font-black hover:text-emerald-600 transition-colors">
                  Create an account
                </button>
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => setView('admin')} 
                  className="text-[11px] font-medium text-neutral-400 hover:text-neutral-600 inline-flex items-center gap-1 transition-colors"
                >
                  <ShieldCheck className="w-3 h-3 text-neutral-400" />
                  Authorized Personnel Portal
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};


