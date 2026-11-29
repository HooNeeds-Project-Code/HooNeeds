import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
// TODO: import the other pages as they get built, then add their routes below

export default function App() {
  // TODO: <Navbar /> above <Routes>
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* TODO routes:
          /signup /login /listings /listings/:id /listings/new /listings/:id/edit
          /users/:id /dashboard /messages /messages/:conversationId  * (404)
          Protect: new, edit, dashboard, messages (needs ProtectedRoute) */}
    </Routes>
  );
}
