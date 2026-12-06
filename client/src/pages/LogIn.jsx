import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { supabase } from '../api/supabase.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function LogIn() {
  const { user, loading, recovering, setRecovering } = useAuth();
  const { search, state } = useLocation();
  const [email, setEmail] = useState('');
  const [requestingReset, setRequestingReset] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const recoveryLink = new URLSearchParams(search).has('reset') && !requestingReset;
  const requestedPath = state?.from;
  const destination = typeof requestedPath === 'string' && /^\/(?![\\/])[^\r\n\t]*$/.test(requestedPath)
    ? requestedPath
    : '/dashboard';

  if (user && !recovering && !recoveryLink) return <Navigate to={destination} replace />;

  function selectResetRequest(show) {
    setError('');
    setNotice('');
    setRequestingReset(show);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    setPending(true);
    setError('');
    setNotice('');

    try {
      if (recovering) {
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) throw authError;
        setRecovering(false);
        setRequestingReset(true);
      } else if (requestingReset) {
        const redirectTo = new URL('/login?reset', window.location.origin).href;
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
        if (authError) throw authError;
        setNotice('If an account exists for that address, you’ll receive a password reset link.');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) {
          if (authError.code === 'invalid_credentials') {
            setError('The email or password is incorrect.');
          } else if (authError.code === 'email_not_confirmed') {
            setError('Check your email for a confirmation link before logging in.');
          } else {
            throw authError;
          }
        }
      }
    } catch (authError) {
      setError(recovering && authError.code === 'weak_password'
        ? 'Choose a stronger password and try again.'
        : 'We couldn’t complete your request. Please try again.');
    } finally {
      setPending(false);
    }
  }

  const title = recovering ? 'Set a new password' : requestingReset ? 'Reset your password' : 'Log in';
  const expiredLink = recoveryLink && !recovering;

  return (
    <section className="page-shell auth-page" aria-labelledby="login-title">
      <h1 id="login-title">{title}</h1>
      {loading ? <p role="status">Checking your session…</p> : expiredLink ? (
        <>
          <p role="status">This password reset link is invalid or has expired.</p>
          <button type="button" onClick={() => selectResetRequest(true)}>Request a new link</button>
        </>
      ) : (
        <>
          {requestingReset && !recovering && <p>Enter your email to receive a reset link.</p>}
          <form key={title} onSubmit={handleSubmit}>
            <fieldset disabled={pending || !supabase}>
              {!recovering && (
                <label>Email
                  <input name="email" type="email" autoComplete="username" required
                    value={email} onChange={(event) => setEmail(event.target.value)} />
                </label>
              )}
              {(!requestingReset || recovering) && (
                <label>{recovering ? 'New password' : 'Password'}
                  <input name="password" type="password" required
                    autoComplete={recovering ? 'new-password' : 'current-password'} />
                </label>
              )}
              <button type="submit">
                {pending ? 'Please wait…' : recovering ? 'Save password' : requestingReset ? 'Send reset link' : 'Log in'}
              </button>
            </fieldset>
          </form>
          {!supabase && <p role="status">Login is currently unavailable.</p>}
          {error && <p role="alert">{error}</p>}
          {notice && <p role="status">{notice}</p>}
          {!recovering && (requestingReset ? (
            <Link to="/login" replace state={state} onClick={() => selectResetRequest(false)}>Back to log in</Link>
          ) : (
            <>
              <button type="button" disabled={pending}
                onClick={() => selectResetRequest(true)}>Forgot password?</button>
              <p>New to HooNeeds? <Link to="/signup">Create an account</Link></p>
            </>
          ))}
        </>
      )}
    </section>
  );
}
