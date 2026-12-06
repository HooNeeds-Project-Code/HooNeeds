// TODO: Logo, Browse, Sell an item, Messages, Log in / Log out depending on auth state
import { Link, NavLink, useLocation } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const location = useLocation();

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <Link className="site-brand" to="/">HooNeeds</Link>
      <div className="nav-links">
        <NavLink to="/listings" end>Browse</NavLink>
        <NavLink to="/listings/new">Sell an item</NavLink>
        <NavLink to="/messages">Messages</NavLink>
        {user ? (
          <button type="button" onClick={onLogout}>Log out</button>
        ) : (
          <NavLink to="/login" state={location.state}>Log in</NavLink>
        )}
      </div>
    </nav>
  );
}
