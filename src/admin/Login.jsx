import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { friendlyAuthError } from '../services/auth';
import { isFirebaseConfigured } from '../lib/firebase';
import { useSeo } from '../hooks/useSeo';
import { LogoMark } from '../components/Logo';
import { PageLoader } from '../components/States';

export default function Login() {
  useSeo({ title: 'Admin Login', noindex: true });
  const { user, isAdmin, loading, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (loading) return <PageLoader />;
  if (user && isAdmin) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email, password);
      toast.success('Welcome back');
      navigate(location.state?.from && location.state.from.startsWith('/admin') ? location.state.from : '/admin', { replace: true });
    } catch (err) {
      setError(err.code === 'app/not-admin' ? err.message : friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pattern-islamic relative flex min-h-screen items-center justify-center bg-emerald px-4 py-10">
      <div className="card w-full max-w-md p-8 sm:p-10">
        <div className="text-center">
          <LogoMark className="mx-auto h-12 w-12 text-gold-dark" />
          <h1 className="mt-3 text-4xl font-semibold">Admin Sign In</h1>
          <p className="mt-1 text-sm text-charcoal-soft">AL SABEEL catalogue management</p>
        </div>

        {!isFirebaseConfigured && (
          <p className="mt-6 rounded-lg bg-amber-50 p-3 text-sm text-amber-900" role="alert">
            Firebase is not configured. Copy <code>.env.example</code> to <code>.env</code> and add your Firebase keys, then restart.
          </p>
        )}

        <form onSubmit={onSubmit} className="mt-7 space-y-5">
          <div>
            <label htmlFor="email" className="label">Email</label>
            <input id="email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="password" className="label">Password</label>
            <div className="relative">
              <input
                id="password"
                type={show ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input pr-11"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-soft hover:text-emerald"
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>
          )}

          <button type="submit" disabled={busy || !isFirebaseConfigured} className="btn-primary w-full">
            <Lock className="h-4 w-4" /> {busy ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-charcoal-soft">
          <Link to="/" className="hover:text-emerald">← Back to website</Link>
        </p>
      </div>
    </div>
  );
}
