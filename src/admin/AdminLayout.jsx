import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ExternalLink, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useSeo } from '../hooks/useSeo';
import Logo from '../components/Logo';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  useSeo({ title: 'Admin', noindex: true });

  const onLogout = async () => {
    await logout();
    toast.success('Signed out');
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-ivory">
      <header className="bg-emerald text-ivory">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo light to="/admin" />
            <span className="hidden rounded-full bg-gold/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-gold sm:inline">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm sm:gap-4">
            <span className="hidden max-w-[14rem] truncate text-ivory/70 md:inline">{user?.email}</span>
            <Link to="/" target="_blank" className="inline-flex items-center gap-1.5 hover:text-gold">
              <ExternalLink className="h-4 w-4" /> <span className="hidden sm:inline">View site</span>
            </Link>
            <button type="button" onClick={onLogout} className="inline-flex items-center gap-1.5 rounded-full border border-ivory/30 px-3 py-1.5 transition hover:border-gold hover:text-gold">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>
      <main className="container-page py-8 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
