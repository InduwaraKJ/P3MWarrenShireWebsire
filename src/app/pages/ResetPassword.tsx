import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, Lock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import logoImage from '../../imports/Outlook-wehy2530_(2).jfif';

const BASE_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}`;

export function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token')?.trim() || '';
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) { toast.error('Missing reset token'); return; }
    if (!newPassword.trim()) { toast.error('Enter a new password'); return; }
    if (newPassword !== confirmPassword) { toast.error('Passwords do not match'); return; }
    setIsLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success('Password reset! Please sign in.');
      navigate('/login', { replace: true });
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
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
          <p className="text-sm text-gray-500 mt-1">Create a new password for your account</p>
        </div>

        <Card className="shadow-lg border-gray-200">
          <CardContent className="pt-6 pb-6 px-6">
            {!token && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-sm text-red-700">This link is missing a valid token. Please request a new reset link.</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-gray-700">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input type="password" placeholder="Enter new password" value={newPassword}
                    onChange={e => setNewPassword(e.target.value)} className="pl-9 text-sm" disabled={isLoading || !token} />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-gray-700">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input type="password" placeholder="Confirm new password" value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)} className="pl-9 text-sm" disabled={isLoading || !token} />
                </div>
              </div>
              <Button type="submit" className="w-full gap-2 text-white font-semibold hover:opacity-90"
                style={{ backgroundColor: 'var(--council-blue)' }} size="lg" disabled={isLoading || !token}>
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Resetting…</> : 'Reset Password'}
              </Button>
            </form>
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
