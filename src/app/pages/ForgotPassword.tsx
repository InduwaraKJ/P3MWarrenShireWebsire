import { useState } from 'react';
import { Link } from 'react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, Mail, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import logoImage from '../../imports/Outlook-wehy2530_(2).jfif';

const BASE_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}`;

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resetLink, setResetLink] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error('Please enter a valid email address');
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setResetLink(data.resetLink || '');
      toast.success('Reset link generated!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, var(--council-blue-light) 0%, #ffffff 50%, var(--council-purple-light) 100%)' }}
    >
      <div className="fixed top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(to right, var(--council-blue), var(--council-purple))' }} />
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <a href="https://www.warren.nsw.gov.au/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center p-4 rounded-2xl shadow-md mb-4 bg-white hover:shadow-lg transition-shadow"
            style={{ border: '1px solid rgba(0,111,185,0.15)' }}>
            <img src={logoImage} alt="Warren Shire Council" className="h-20 object-contain" />
          </a>
          <h1 className="text-2xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-sm text-gray-500 mt-1">Enter your email to receive a reset link</p>
        </div>

        <Card className="shadow-lg border-gray-200">
          <CardContent className="pt-6 pb-6 px-6">
            {!resetLink ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input id="email" type="email" placeholder="you@council.gov" value={email}
                      onChange={e => setEmail(e.target.value)} className="pl-9 text-sm" disabled={isLoading} />
                  </div>
                </div>
                <Button type="submit" className="w-full gap-2 text-white font-semibold hover:opacity-90"
                  style={{ backgroundColor: 'var(--council-blue)' }} size="lg" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : 'Send Reset Link'}
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 p-3 rounded-lg" style={{ backgroundColor: 'var(--council-green-light)' }}>
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--council-green)' }} />
                  <p className="text-sm font-medium" style={{ color: 'var(--council-green)' }}>Reset link generated</p>
                </div>
                <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1 font-medium">Your reset link (no email server in demo):</p>
                  <a href={resetLink} className="text-xs break-all" style={{ color: 'var(--council-blue)' }}>{resetLink}</a>
                </div>
                <Button onClick={() => window.location.href = resetLink}
                  className="w-full text-white" style={{ backgroundColor: 'var(--council-blue)' }}>
                  Open Reset Link
                </Button>
              </div>
            )}
            <div className="mt-4">
              <Link to="/login">
                <Button type="button" variant="ghost" className="w-full gap-2 text-gray-500">
                  <ArrowLeft className="w-4 h-4" /> Back to Sign In
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
