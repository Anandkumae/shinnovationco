
'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithRedirect, getRedirectResult, GoogleAuthProvider, signOut, User } from 'firebase/auth';
import { auth } from '@/services/firebase';

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@example.com';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // This function will be called to handle the full authentication flow.
    const handleAuth = async () => {
      try {
        // First, check if a redirect sign-in just occurred.
        const result = await getRedirectResult(auth);
        if (result && result.user) {
          // If we have a result, a user has just signed in.
          // The onAuthStateChanged listener below will catch this user,
          // so we don't need to setUser here. The loading state will be handled by the listener.
        }
      } catch (error) {
        // Handle errors from getRedirectResult, e.g., if the user cancels.
        console.error("Error during redirect result processing:", error);
      }

      // After handling the potential redirect, set up the persistent auth state listener.
      // This listener will run whenever the auth state changes, including after a successful redirect.
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        if (currentUser) {
          setUser(currentUser);
          setIsAdmin(currentUser.email === ADMIN_EMAIL);
        } else {
          setUser(null);
          setIsAdmin(false);
        }
        // We are done loading once the listener gives us the initial state.
        setLoading(false);
      });

      // Return the cleanup function for the listener.
      return unsubscribe;
    };

    handleAuth();

    // The empty dependency array ensures this effect runs only once on mount.
  }, []);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true);
    try {
      // Start the redirect sign-in process.
      await signInWithRedirect(auth, provider);
    } catch (error) {
      console.error("Error starting Google sign-in redirect: ", error);
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      // The onAuthStateChanged listener will handle setting user and isAdmin to null/false.
    } catch (error) {
      console.error("Error signing out: ", error);
    } finally {
        // The listener will also set loading to false.
    }
  };

  return { user, loading, isAdmin, loginWithGoogle, logout };
}
