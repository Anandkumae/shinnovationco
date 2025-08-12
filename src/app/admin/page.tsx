export const dynamic = 'force-dynamic';

'use client';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Loader2, ShieldX, LogOut, MessageSquare, Eye, EyeOff } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ContactMessages from '@/components/admin/contact-messages';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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
  const { loginWithEmailPassword, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await loginWithEmailPassword(email, password);
    setIsSubmitting(false);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
           <div className="flex items-center gap-2 mb-2 justify-center">
             <MessageSquare className="w-8 h-8 text-primary" />
             <h1 className="text-3xl font-bold font-headline text-primary">Admin Panel</h1>
           </div>
          <CardDescription>
            Please sign in with your administrator credentials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  <span className="sr-only">{showPassword ? 'Hide password' : 'Show password'}</span>
                </button>
              </div>
            </div>
             {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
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
