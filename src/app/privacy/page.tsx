
"use client"
import { ScrollArea } from "@/components/ui/scroll-area";

const PrivacyPolicyContent = () => (
    <div className="space-y-6 text-muted-foreground">
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      
      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">1. Information We Collect</h2>
      <p>We collect information that you provide directly to us. For example, we collect information when you create an account, subscribe, participate in any interactive features of our services, fill out a form, request customer support, or otherwise communicate with us.</p>
      
      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">2. How We Use Your Information</h2>
      <p>We use the information we collect to provide, maintain, and improve our services, such as to process transactions, develop new products and services, and personalize the services. We may also use the information we collect to send you technical notices, updates, security alerts, and support and administrative messages.</p>
      
      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">3. Sharing of Information</h2>
      <p>We do not share your personal information with third parties except as described in this Privacy Policy. We may share information with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">4. Security</h2>
      <p>We take reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration, and destruction.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">5. Your Choices</h2>
      <p>You may update, correct or delete information about you at any time by logging into your online account or emailing us. If you wish to delete or deactivate your account, please email us, but note that we may retain certain information as required by law or for legitimate business purposes.</p>

      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">6. Changes to This Policy</h2>
      <p>We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the date at the top of the policy and, in some cases, we may provide you with additional notice (such as adding a statement to our homepage or sending you a notification).</p>
      
      <h2 className="text-2xl font-headline font-semibold text-foreground pt-4">7. Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us.</p>
    </div>
);

export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl font-bold font-headline text-center mb-12">Privacy Policy</h1>
            <ScrollArea className="h-[70vh] p-6 border rounded-lg">
                <PrivacyPolicyContent />
            </ScrollArea>
        </div>
    )
}
