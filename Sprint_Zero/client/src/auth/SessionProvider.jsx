import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabase.js';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signUp(email, password) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    // Supabase hides duplicate emails when confirmation is on: no session, no identities.
    if (!data.session) {
      throw new Error(
        data.user && data.user.identities && data.user.identities.length === 0
          ? 'An account with this email already exists.'
          : 'Sign up did not start a session. Check that email confirmation is turned off.'
      );
    }
    setSession(data.session);
  }

  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    setSession(data.session);
  }

  async function signOut() {
    await supabase.auth.signOut({ scope: 'local' });
    setSession(null);
  }

  const value = {
    session,
    user: session ? session.user : null,
    accessToken: session ? session.access_token : null,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  return useContext(SessionContext);
}
