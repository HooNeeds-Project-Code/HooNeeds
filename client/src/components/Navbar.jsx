// TODO: Logo, Browse, Sell an item, Messages, Log in / Log out depending on auth state
import { Link, NavLink, useLocation } from 'react-router-dom';


export default function Navbar({ user, onLogout }) {
  const location = useLocation();

  function accountLink(path) {
    return user
      ? { to: path }
      : { to: '/login', state: { from: path } };
  }

  return (
    <nav aria-label="Main navigation">
      <Link to="/">HooNeeds</Link>
      {' · '}
      <NavLink to="/listings" end>Browse</NavLink>
      {' · '}
      <Link {...accountLink('/listings/new')}>Sell an item</Link>
      {' · '}
      <Link {...accountLink('/messages')}>Messages</Link>
      {' · '}
      {user ? (
        <button type="button" onClick={onLogout}>
          Log out
        </button>
      ) : (
        <NavLink to="/login" state={location.state}>
          Log in
        </NavLink>
      )}
    </nav>
  );
}