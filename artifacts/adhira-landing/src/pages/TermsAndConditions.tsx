import { Link } from "wouter";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#1E2339] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-[#FF5100] text-sm mb-8 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back to Home
          </Link>
          <p className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase mb-4">Legal</p>
          <h1 className="font-recoleta text-4xl md:text-5xl text-white">Terms &amp; Conditions</h1>
          <p className="text-white/50 text-sm mt-4">Last updated: June 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg max-w-none text-[#1E2339]/80">

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">1. Acceptance of Terms</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              By accessing and using this website and submitting your information through the lead form, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use this website or submit your information. These terms govern your use of the Adhira &amp; Appa Coffee franchise inquiry platform.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">2. Nature of Information</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              The information provided on this website, including investment details, projected returns, and franchise formats, is for general informational purposes only. It does not constitute a formal offer, investment advice, or binding commitment of any kind.
            </p>
            <p className="text-[#1E2339]/70 leading-relaxed">
              All investment decisions should be made after reviewing the official Franchise Disclosure Document (FDD) and Franchise Agreement. Past performance of any outlet or investment is not indicative of future results.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">3. Investment Returns Disclaimer</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              References to "2% monthly guaranteed returns" or "10% of gross revenue" are indicative projections based on operational models and are subject to the terms and conditions outlined in the executed Franchise Agreement. These figures are not guaranteed and may vary based on:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[#1E2339]/70">
              <li>Location performance and foot traffic</li>
              <li>Market conditions and economic factors</li>
              <li>Operational costs and regulatory changes</li>
              <li>Force majeure events or circumstances beyond reasonable control</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">4. Franchise Inquiry &amp; Lead Form</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              By submitting the inquiry form on this website, you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[#1E2339]/70">
              <li>Consent to being contacted by our Franchise Investment Team via the preferred communication channel selected</li>
              <li>Acknowledge that submission does not constitute a franchise agreement or any binding obligation</li>
              <li>Confirm that the information provided is accurate and truthful to the best of your knowledge</li>
              <li>Agree to the use of your data as described in our Privacy Policy</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">5. Intellectual Property</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              All content on this website, including but not limited to text, graphics, logos, images, the Adhira &amp; Appa brand identity, and software, is the exclusive property of Adhira &amp; Appa Coffee and is protected under applicable intellectual property laws. Unauthorized reproduction, distribution, or use of any content is strictly prohibited.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">6. Limitation of Liability</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              Adhira &amp; Appa Coffee and its directors, officers, employees, and agents shall not be liable for any direct, indirect, incidental, or consequential damages arising from: the use or inability to use this website; reliance on any information provided herein; or any decision made based on information presented on this platform without independent due diligence.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">7. Third-Party Links</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              This website may contain links to third-party websites. These links are provided solely for convenience and do not imply endorsement. Adhira &amp; Appa Coffee has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">8. Governing Law</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">9. Modifications to Terms</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              Adhira &amp; Appa Coffee reserves the right to update these Terms and Conditions at any time without prior notice. Continued use of the website following any changes constitutes your acceptance of the revised terms. We encourage you to review this page periodically.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">10. Contact</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              If you have any questions about these Terms and Conditions, please contact us through the official Adhira &amp; Appa Coffee website at{" "}
              <a
                href="https://adhiraandappacoffee.com"
                target="_blank"
                rel="noreferrer"
                className="text-[#FF5100] hover:underline"
              >
                adhiraandappacoffee.com
              </a>.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1E2339]/10 flex justify-between items-center">
          <Link href="/" className="text-[#FF5100] text-sm hover:underline">
            ← Back to Home
          </Link>
          <Link href="/privacy-policy" className="text-[#FF5100] text-sm hover:underline">
            Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  );
}
