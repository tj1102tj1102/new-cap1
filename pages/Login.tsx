'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/authStore';
import { LoginSchema } from '@/lib/schemas';
import { toast } from 'sonner';
import LoginHeader from '@/components/LoginHeader';
import Image from 'next/image';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const router = useRouter();
  const { login, isLoading, error, isAuthenticated, clearError } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      clearError();
    }
  }, [error, clearError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Validate with Zod
    const result = LoginSchema.safeParse({ username, password });
    if (!result.success) {
      setValidationError(result.error.issues[0].message);
      return;
    }

    const success = await login(username, password);
    if (success) {
      toast.success('Welcome back!');
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <LoginHeader />
      {/* Login Form */}
      <main className="flex-1 px-6 pb-8 mt-20">
        <div className="max-w-md mx-auto">
          <div className="bg-white p-16 py-11 pt-0 border border-[#121212]/20 rounded">
            <div className="flex flex-col gap-3 items-center justify-center py-7">
              <Image src="https://i.imgur.com/TkzF2ZR.png" width={215} height={75} className="w-[215px] h-[75px]" alt="logo" />
              <span className="text-[#121212] font-semibold text-lg">Sign In</span>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-foreground">
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="h-12 rounded bg-white border border-[#121212]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="h-12 rounded bg-white borde border-[#121212] pr-12"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors">
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {validationError && <p className="text-sm text-[#ef4343]">{validationError}</p>}

              <div className="flex flex-col gap-3 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#121212] accent-primary" />
                  <span className="text-[#121212] font-semibold">Remember me</span>
                </label>

                <p className="text-xs text-gray-600">To help keep your account secure, save your username only on devices that aren't used by other people.</p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#0070a8] text-white rounded font-semibold text-base transition-opacity hover:opacity-90 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
          </div>

          {/* Security Notice */}
          <div className="mt-6 text-center">
            <p className="text-xs border-b-gray-400">🔒 Your connection is secure and encrypted</p>
          </div>

          <div className="mt-6">
            <h3 className="text-sm text-center border-b-gray-400">All users of our online services are subject to our Privacy Statement and agree to be bound by the Terms of Service.</h3>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 flex gap-3 items-center justify-center">
        <Image src="https://i.postimg.cc/NjsMW5T3/fdic.png" width={49} height={32} alt="dsjds" />
        <Image src="https://i.postimg.cc/wjwvHgcW/equal_housing_lender.png" width={39} height={24} alt="dhshdj" />
      </footer>
    </div>
  );
}
