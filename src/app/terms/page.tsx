
"use client"
import { ScrollArea } from "@/components/ui/scroll-area";

const TermsOfServiceContent = () => (
    <div className="space-y-6 text-muted-foreground">
      <p>Last updated: {new Date().toLocaleDateString()}</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">1. Introduction</h2>
      <p>Welcome to Apartmento Deluxe! These Terms of Service ("Terms") govern your use of our website and services. By accessing or using our service, you agree to be bound by these Terms.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">2. Use of Our Service</h2>
      <p>You may use our service only for lawful purposes and in accordance with these Terms. You agree not to use the service in any way that violates any applicable federal, state, local, or international law or regulation.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">3. Accounts</h2>
      <p>When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our service.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">4. Intellectual Property</h2>
      <p>The service and its original content, features, and functionality are and will remain the exclusive property of Apartmento Deluxe and its licensors. The service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">5. Links To Other Web Sites</h2>
      <p>Our service may contain links to third-party web sites or services that are not owned or controlled by Apartmento Deluxe. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">6. Termination</h2>
      <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
      
      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">7. Governing Law</h2>
      <p>These Terms shall be governed and construed in accordance with the laws of the jurisdiction, without regard to its conflict of law provisions.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">8. Changes to Terms</h2>
      <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">9. Contact Us</h2>
      <p>If you have any questions about these Terms, please contact us.</p>
    </div>
);


export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold font-headline text-center mb-12">Terms of Service</h1>
            <ScrollArea className="h-[70vh] p-6 border rounded-lg">
                <TermsOfServiceContent />
            </ScrollArea>
        </div>
    )
}
