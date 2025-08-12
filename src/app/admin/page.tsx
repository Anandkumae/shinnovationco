
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Loader2, ShieldX, LogOut, MessageSquare } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ContactMessages from '@/components/admin/contact-messages';

function AdminDashboard() {
  const { logout } = useAuth();
  return (
    <div className="flex-1 w-full">
      <header className="bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-primary">Admin Dashboard</h1>
          </div>
          <Button variant="outline" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <ContactMessages />
      </main>
    </div>
  );
}

function AccessDenied() {
  const { logout } = useAuth();
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background text-center p-4">
      <ShieldX className="w-16 h-16 text-destructive mb-4" />
      <h1 className="text-3xl font-bold text-destructive">Access Denied</h1>
      <p className="text-muted-foreground mt-2 max-w-md">
        You are not authorized to view this page. Please sign in with an administrator account.
      </p>
      <Button variant="outline" onClick={logout} className="mt-6">
        Sign Out and Try Again
      </Button>
    </div>
  );
}

function LoginPage() {
  const { loginWithGoogle } = useAuth();
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background text-center p-4">
       <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-10 h-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline text-primary">Admin Panel</h1>
      </div>
      <p className="text-muted-foreground mb-8">Please sign in with your admin Google account.</p>
      <Button size="lg" onClick={loginWithGoogle}>
         <svg className="mr-2 -ml-1 w-4 h-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 62.9l-67.7 67.7C313.6 114.5 283.5 96 248 96c-88.8 0-160.1 71.1-160.1 160.1s71.4 160.1 160.1 160.1c98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
        Sign in with Google
      </Button>
    </div>
  );
}

export default function AdminPage() {
  const { user, loading, isAdmin } = useAuth();

  return (
     <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col">
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : user ? (
          isAdmin ? (
            <AdminDashboard />
          ) : (
            <AccessDenied />
          )
        ) : (
          <LoginPage />
        )}
      </main>
      <Footer />
    </div>
  );
}
