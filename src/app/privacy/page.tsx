export const dynamic = 'force-dynamic';

import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto prose prose-invert prose-lg text-muted-foreground">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-8">
              Privacy Policy
            </h1>

            <p>Last updated: {new Date().toLocaleDateString()}</p>
            
            <h2>1. Introduction</h2>
            <p>
              The Shinnovation Co. ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>

            <h2>2. Information We Collect</h2>
            <p>
              We may collect personal information that you provide to us directly, such as your name, email address, phone number, and payment information when you register for an account or book a service. We also collect non-personal information, such as browser type and usage data.
            </p>

            <h2>3. How We Use Your Information</h2>
            <p>
              We use the information we collect to:
              <ul>
                <li>Provide, operate, and maintain our services.</li>
                <li>Process your transactions and manage your bookings.</li>
                <li>Improve, personalize, and expand our services.</li>
                <li>Communicate with you, for customer service, and for marketing purposes.</li>
                <li>Prevent fraudulent activity.</li>
              </ul>
            </p>

            <h2>4. How We Share Your Information</h2>
            <p>
              We may share your information with service providers who need access to such information to carry out work on our behalf. We do not sell your personal information to third parties.
            </p>

            <h2>5. Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that no security measures are perfect or impenetrable.
            </p>

            <h2>6. Your Data Rights</h2>
            <p>
              Depending on your location, you may have rights regarding your personal data, such as the right to access, correct, or delete your information. Please contact us to exercise these rights.
            </p>

            <h2>7. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
