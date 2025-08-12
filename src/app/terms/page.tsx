export const dynamic = 'force-dynamic';

import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto prose prose-invert prose-lg text-muted-foreground">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-8">
              Terms of Service
            </h1>

            <p>Last updated: {new Date().toLocaleDateString()}</p>

            <h2>1. Introduction</h2>
            <p>
              Welcome to The Shinnovation Co. ("Company", "we", "our", "us")! These Terms of Service ("Terms") govern your use of our website and services. By accessing or using our service, you agree to be bound by these Terms.
            </p>

            <h2>2. Services</h2>
            <p>
              The Shinnovation Co. provides a platform to connect users seeking professional services with verified service providers. We act as a facilitator but are not responsible for the services rendered by the providers.
            </p>

            <h2>3. User Accounts</h2>
            <p>
              To access certain features, you may need to create an account. You are responsible for safeguarding your account information and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
            </p>
            
            <h2>4. Payments</h2>
            <p>
              You agree to pay for all services you book through our platform. All payments are processed securely. Prices are quoted upfront, but may be subject to change if the scope of work changes.
            </p>

            <h2>5. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, The Shinnovation Co. shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.
            </p>

            <h2>6. Governing Law</h2>
            <p>
              These Terms shall be governed by the laws of the jurisdiction in which our company is based, without regard to its conflict of law provisions.
            </p>
            
            <h2>7. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. We will provide notice of changes by posting the new terms on our site. Your continued use of the service after any such changes constitutes your acceptance of the new Terms.
            </p>

            <h2>8. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us through the form on our contact page.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
