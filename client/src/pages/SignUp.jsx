// TODO: Form: name, UVA email, password. Call register from AuthContext
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../api/supabase.js';
import { useAuth } from '../context/AuthContext.jsx';

const providerId = import.meta.env.VITE_UVA_SSO_PROVIDER_ID?.trim();

export default function SignUp() {
  const { user, loading } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const available = Boolean(supabase && providerId);

  async function startSignUp() {
    setPending(true);
    setError('');

    try {
      const { data, error: authError } = await supabase.auth.signInWithSSO({
        providerId,
        options: { redirectTo: new URL('/signup', window.location.origin).href },
      });

      if (authError || !data?.url) throw authError ?? new Error('Missing SSO redirect URL');
    } catch {
      setError('We couldn’t open UVA sign-in. Please try again.');
      setPending(false);
    }
  }

  return (
    <section className="page-shell auth-page" aria-labelledby="signup-title">
      <h1 id="signup-title">Create an account</h1>
      {loading ? (
        <p role="status">Checking your session…</p>
      ) : user ? (
        <>
          <p>You’re signed in to HooNeeds.</p>
          <Link to="/listings">Browse listings</Link>
        </>
      ) : (
        <>
          <p>HooNeeds is for current UVA students. Use UVA NetBadge to create your account.</p>
          <button type="button" onClick={startSignUp} disabled={!available || pending}>
            {pending ? 'Opening UVA sign-in…' : 'Continue with UVA'}
          </button>
          {!available && <p role="status">UVA sign-up is currently unavailable.</p>}
          {error && <p role="alert">{error}</p>}
          <p>Already have an account? <Link to="/login">Log in</Link></p>
        </>
      )}
    </section>
  );
}
