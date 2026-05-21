import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, ShieldAlert, Lock, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [key, setKey] = useState("");
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Admin Credentials
    const ADMIN_KEY = "123456789012345";
    const ADMIN_PASSCODE = "Admin@123";

    if (key.length !== 15 || !/^\d+$/.test(key)) {
      setError("Identity Key must be exactly 15 digits.");
      return;
    }

    if (key === ADMIN_KEY && passcode === ADMIN_PASSCODE) {
      sessionStorage.setItem('agaahi-admin', 'true');
      navigate('/admin');
    } else {
      setError("Invalid administrative credentials.");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="border-rose-500/20 bg-white dark:bg-slate-950 rounded-2xl shadow-2xl overflow-hidden">
          <div className="h-2 bg-rose-600 w-full" />
          <CardHeader className="text-center pt-8">
            <div className="mx-auto w-16 h-16 bg-rose-600/10 rounded-2xl flex items-center justify-center text-rose-600 mb-4 animate-pulse">
              <ShieldAlert size={32} />
            </div>
            <CardTitle className="text-3xl font-black tracking-tighter">SECURE ACCESS</CardTitle>
            <CardDescription className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mt-2">
              Unauthorized access is strictly prohibited
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Identity Key (15-Digit)</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input
                    type="text"
                    maxLength={15}
                    placeholder="•••••••••••••••"
                    className="h-12 pl-10 tracking-[0.5em] font-mono border-slate-200 dark:border-slate-800"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Service Passcode</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <Input
                    type="password"
                    placeholder="Enter passphrase"
                    className="h-12 pl-10 border-slate-200 dark:border-slate-800"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-rose-500 text-sm font-bold bg-rose-500/10 p-3 rounded-lg text-center"
                >
                  {error}
                </motion.div>
              )}

              <Button className="w-full h-12 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-lg group">
                Authenticate <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
