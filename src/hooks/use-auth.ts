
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
    // First, check for the redirect result. This is crucial for the redirect flow.
    getRedirectResult(auth)
      .then((result) => {
        if (result && result.user) {
          // A user signed in via redirect.
          setUser(result.user);
          setIsAdmin(result.user.email === ADMIN_EMAIL);
        }
      })
      .catch((error) => {
        console.error("Error processing redirect result:", error);
      })
      .finally(() => {
        // After processing the redirect, set up the normal auth state listener.
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
          if (currentUser) {
            setUser(currentUser);
            setIsAdmin(currentUser.email === ADMIN_EMAIL);
          } else {
            // No user is signed in.
            setUser(null);
            setIsAdmin(false);
          }
          // We are done loading only after the listener has been set up.
          setLoading(false);
        });

        // Clean up the listener when the component unmounts.
        return () => unsubscribe();
      });
  }, []);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    setLoading(true); // Set loading to true before redirecting
    try {
      await signInWithRedirect(auth, provider);
    } catch (error) {
      console.error("Error signing in with Google: ", error);
      setLoading(false); // Reset loading state on error
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
       setUser(null);
       setIsAdmin(false);
    } catch (error) {
      console.error("Error signing out: ", error);
    } finally {
        setLoading(false);
    }
  };

  return { user, loading, isAdmin, loginWithGoogle, logout };
}
