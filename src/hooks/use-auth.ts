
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
      // First, set up the persistent auth state listener.
      // This listener will run whenever the auth state changes.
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

      try {
        // After setting the listener, check if a redirect sign-in just occurred.
        const result = await getRedirectResult(auth);
        if (result && result.user) {
          // If a user is returned, the onAuthStateChanged listener above will be
          // triggered, which will update the user state and set loading to false.
          // No need to manually set user here.
        }
      } catch (error) {
        // Handle errors from getRedirectResult, e.g., if the user cancels.
        console.error("Error during redirect result processing:", error);
      }
      
      return unsubscribe;
    };

    const unsubscribe = handleAuth();

    // The function returned by handleAuth is the unsubscribe function for onAuthStateChanged.
    // We need to make sure it's called on cleanup.
    return () => {
      unsubscribe.then(unsub => unsub());
    };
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
        // The listener will also set loading to false after state change.
    }
  };

  return { user, loading, isAdmin, loginWithGoogle, logout };
}
