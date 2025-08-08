import Link from "next/link";
import { Twitter, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-headline text-xl font-semibold mb-4">Apartmento Deluxe</h3>
            <p className="text-sm text-muted-foreground">Exquisite furniture for the discerning homeowner.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm hover:text-primary">Products</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="link" className="text-sm hover:text-primary p-0 h-auto text-secondary-foreground">Terms of Service</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="text-4xl font-bold font-headline text-center mb-8">Terms of Service</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="h-[70vh] p-6">
                      <TermsOfServiceContent />
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
              </li>
              <li>
                <Dialog>
                  <DialogTrigger asChild>
                     <Button variant="link" className="text-sm hover:text-primary p-0 h-auto text-secondary-foreground">Privacy Policy</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="text-4xl font-bold font-headline text-center mb-8">Privacy Policy</DialogTitle>
                    </DialogHeader>
                    <ScrollArea className="h-[70vh] p-6">
                      <PrivacyPolicyContent />
                    </ScrollArea>
                  </DialogContent>
                </Dialog>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} U-Best Apartmento Deluxe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
