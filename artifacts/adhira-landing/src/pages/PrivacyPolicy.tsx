import { Link } from "wouter";

export default function PrivacyPolicy() {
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
          <h1 className="font-recoleta text-4xl md:text-5xl text-white">Privacy Policy</h1>
          <p className="text-white/50 text-sm mt-4">Last updated: June 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose prose-lg max-w-none text-[#1E2339]/80">

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">1. Introduction</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              Adhira &amp; Appa Coffee ("we", "our", or "us") is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our franchise inquiry landing page and submit your details through our lead form.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">2. Information We Collect</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              When you complete the franchise inquiry form, we collect the following personal information:
            </p>
            <div className="bg-[#FFEEE6] p-6 mb-4">
              <p className="font-semibold text-[#1E2339] mb-3">Personal Information:</p>
              <ul className="list-disc pl-6 space-y-1 text-[#1E2339]/70 text-sm">
                <li>Full name</li>
                <li>Mobile number</li>
                <li>Email address</li>
                <li>City and state of residence</li>
              </ul>
            </div>
            <div className="bg-[#FFEEE6] p-6">
              <p className="font-semibold text-[#1E2339] mb-3">Investment Preference Information:</p>
              <ul className="list-disc pl-6 space-y-1 text-[#1E2339]/70 text-sm">
                <li>Planned investment range</li>
                <li>Preferred franchise format</li>
                <li>Investment timeline</li>
                <li>Professional profile / investor type</li>
                <li>Business ownership status</li>
                <li>Preferred contact time and communication mode</li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">3. How We Use Your Information</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              The information you provide is used solely for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[#1E2339]/70">
              <li>To contact you via your preferred communication channel regarding the franchise opportunity</li>
              <li>To schedule a franchise presentation or consultation call</li>
              <li>To send relevant franchise information, investment materials, and brochures</li>
              <li>To assess your investment profile and match you with the appropriate franchise format</li>
              <li>To maintain records for our Franchise Investment Team</li>
            </ul>
            <p className="text-[#1E2339]/70 leading-relaxed mt-4">
              We will not use your personal information for any purpose other than those stated above without obtaining your prior consent.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">4. Data Sharing &amp; Disclosure</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third parties. Your information may be shared only in the following limited circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[#1E2339]/70">
              <li><strong>Internal teams:</strong> Our Franchise Investment Team and senior management for the purpose of processing your inquiry</li>
              <li><strong>Service providers:</strong> Trusted third-party service providers who assist us in operating our website and CRM systems, bound by strict confidentiality agreements</li>
              <li><strong>Legal obligations:</strong> Where disclosure is required by law, regulation, or a valid court order</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">5. Data Security</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of electronic transmission or storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">6. Data Retention</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected or as required by applicable law. If you choose not to proceed with the franchise inquiry, you may request deletion of your data by contacting us directly.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">7. Your Rights</h2>
            <p className="text-[#1E2339]/70 leading-relaxed mb-4">
              Under applicable Indian data protection laws (including the Digital Personal Data Protection Act, 2023), you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[#1E2339]/70">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate or incomplete data</li>
              <li>Request deletion of your personal data (subject to legal obligations)</li>
              <li>Withdraw consent for future communications at any time</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="text-[#1E2339]/70 leading-relaxed mt-4">
              To exercise any of these rights, please contact us through the official website.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">8. Cookies &amp; Tracking</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              This website may use cookies and similar tracking technologies to improve your browsing experience, analyze website traffic, and understand user behavior. You may control cookie settings through your browser preferences. Disabling cookies may affect certain functionality of the website.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">9. WhatsApp &amp; Communication Consent</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              If you select WhatsApp as your preferred mode of communication, you consent to receiving franchise-related messages, updates, and information through WhatsApp on the mobile number provided. You may opt out at any time by informing our team.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">10. Changes to This Policy</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              We reserve the right to update this Privacy Policy at any time. Any changes will be reflected on this page with a revised "Last updated" date. We encourage you to review this policy periodically to stay informed about how we protect your information.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="font-recoleta text-2xl text-[#1E2339] mb-4">11. Contact Us</h2>
            <p className="text-[#1E2339]/70 leading-relaxed">
              For any questions, concerns, or requests related to this Privacy Policy or your personal data, please contact us through the official Adhira &amp; Appa Coffee website at{" "}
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
          <Link href="/terms-and-conditions" className="text-[#FF5100] text-sm hover:underline">
            Terms &amp; Conditions →
          </Link>
        </div>
      </div>
    </div>
  );
}
