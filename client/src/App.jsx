import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { supabase } from './api/supabase.js';
import { useAuth } from './context/AuthContext.jsx';
import Browse from './pages/Browse.jsx';
import CreateListing from './pages/CreateListing.jsx';
import Dashboard from './pages/Dashboard.jsx';
import EditListing from './pages/EditListing.jsx';
import Home from './pages/Home.jsx';
import ListingDetail from './pages/ListingDetail.jsx';
import LogIn from './pages/LogIn.jsx';
import Messages from './pages/Messages.jsx';
import NotFound from './pages/NotFound.jsx';
import SignUp from './pages/SignUp.jsx';
import UserProfile from './pages/UserProfile.jsx';

export default function App() {
  const { user, loading } = useAuth();

  return (
    <>
      <Navbar user={user} onLogout={() => supabase.auth.signOut({ scope: 'local' })} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Browse />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/listings/:id" element={<ListingDetail />} />
          <Route path="/users/:id" element={<UserProfile />} />
          <Route element={<ProtectedRoute user={user} loading={loading} />}>
            <Route path="/listings/new" element={<CreateListing />} />
            <Route path="/listings/:id/edit" element={<EditListing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/messages/:conversationId" element={<Messages />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
