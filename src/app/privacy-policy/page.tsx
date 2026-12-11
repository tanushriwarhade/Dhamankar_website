import React from 'react';
import SectionHeader from '@/components/SectionHeader';

export const metadata = {
  title: 'Privacy Policy | Dhamankar Silver & Sons',
  description: 'Privacy Policy and client confidentiality practices of Dhamankar Silver & Sons.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Legal & Governance"
          title="Privacy Policy"
          description="At Dhamankar Silver & Sons, safeguarding client confidentiality is paramount."
          alignment="left"
        />

        <div className="prose prose-sm max-w-none text-silver-600 space-y-8 font-light leading-relaxed">
          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">1. Commitment to Client Confidentiality</h3>
            <p className="mt-2 text-sm">
              We treat all client consultations, purchases, and customization requests with the utmost discretion. Personal identification information collected during appointments or online inquiries is utilized solely for servicing your fine jewellery requests and concierge communications.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">2. Information We Collect</h3>
            <p className="mt-2 text-sm">
              We collect details you voluntarily provide including name, telephone number, email address, physical delivery addresses, and ring/wrist sizing requirements when booking appointments or submitting WhatsApp inquiries.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">3. Non-Disclosure & Security</h3>
            <p className="mt-2 text-sm">
              Dhamankar Silver & Sons will never sell, rent, or disclose your personal records to third-party commercial marketing entities. Data is maintained within secure, encrypted database environments.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">4. Contact & Inquiries</h3>
            <p className="mt-2 text-sm">
              For inquiries regarding personal data privacy, please connect with our compliance desk at{' '}
              <a href="mailto:concierge@dhamankarsilver.com" className="text-navy-950 underline font-medium">
                concierge@dhamankarsilver.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
