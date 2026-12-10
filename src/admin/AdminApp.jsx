import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { PageLoader } from '../components/States';
import AdminLayout from './AdminLayout';
import Login from './Login';
import Dashboard from './Dashboard';
import ProductEditor from './ProductEditor';

/**
 * Client-side gate for a good UX. REAL security is enforced by Firestore rules,
 * which check admins/{uid} on every write, so bypassing this component gives no write access.
 */
function ProtectedRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <PageLoader label="Checking access…" />;
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return children;
}

// This whole module is lazy-loaded, so public visitors never download the auth SDK.
export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products/new" element={<ProductEditor />} />
          <Route path="products/:slug/edit" element={<ProductEditor />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}
