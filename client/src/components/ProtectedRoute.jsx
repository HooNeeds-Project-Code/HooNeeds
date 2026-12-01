import { Navigate, Outlet, useLocation } from 'react-router-dom';

export default function ProtectedRoute({ user, loading }) {
  const { pathname, search, hash } = useLocation();

  if (loading) return <p role="status">Checking your session…</p>;

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: pathname + search + hash }} />
  );
}
