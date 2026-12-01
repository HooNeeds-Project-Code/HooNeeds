import { Navigate, Outlet, useLocation } from 'react-router-dom';

export default function ProtectedRoute({ user }) {
  const { pathname, search, hash } = useLocation();

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: pathname + search + hash }} />
  );
}
