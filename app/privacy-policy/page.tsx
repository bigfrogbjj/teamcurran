import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Team Curran Academy Headquarters",
  description: "Privacy Policy for Team Curran Jiu-Jitsu Academy, Crystal Lake, IL.",
};

export default function PrivacyPolicy() {
  const updated = "December 13, 2026";

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="bg-gray-950 border-b border-gray-800 px-6 py-5">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-brand font-black uppercase tracking-widest text-sm hover:text-blue-400 transition-colors">
            ← Team Curran
          </Link>
          <p className="text-gray-500 text-xs">Last updated: {updated}</p>
        </div>
      </header>

      <main id="main-content" className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-black uppercase mb-2">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-10">Team Curran Jiu-Jitsu Academy · 102 W Woodstock St, Crystal Lake, IL 60014</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-10 text-gray-300 leading-relaxed">

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">1. Who We Are</h2>
            <p>
              Team Curran Jiu-Jitsu Academy (&ldquo;Team Curran,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates
              teamcurran.com. We are a martial arts academy located in Crystal Lake, Illinois. This Privacy
              Policy explains how we collect, use, and protect information when you visit our website or
              interact with our services.
            </p>
            <p className="mt-3">
              Questions? Contact us at{" "}
              <a href="mailto:chuck@teamcurran.com" className="text-brand hover:underline">
                chuck@teamcurran.com
              </a>{" "}
              or call <a href="tel:8153560454" className="text-brand hover:underline">(815) 356-0454</a>.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">2. Information We Collect</h2>

            <h3 className="text-white font-bold mb-2">a. Information You Provide</h3>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Contact form:</strong> name, phone number, email address, and message content when you submit our contact form.</li>
              <li><strong>Member portal registration:</strong> name and email address when you create or access a member account.</li>
              <li><strong>Class registration &amp; membership:</strong> name, email, and payment information processed through ZenPlanner, our membership management platform.</li>
              <li><strong>Shop purchases:</strong> name, email, and payment information for orders placed through our online store, processed by Clover.</li>
              <li><strong>Email list sign-up:</strong> email address if you subscribe to our newsletter or updates.</li>
            </ul>

            <h3 className="text-white font-bold mb-2 mt-5">b. Information Collected Automatically</h3>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Usage data:</strong> pages visited, time spent on pages, referring URL, browser type, and device type, collected through Google Analytics 4.</li>
              <li><strong>IP address:</strong> automatically logged by our hosting infrastructure (Vercel) and analytics tools.</li>
              <li><strong>Cookies and similar technologies:</strong> see our <Link href="/cookie-policy" className="text-brand hover:underline">Cookie Policy</Link> for details.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>To respond to your contact form inquiries and provide customer service.</li>
              <li>To manage your membership and provide access to the member portal and video library.</li>
              <li>To process class registrations, membership fees, and shop orders.</li>
              <li>To send you newsletters, event announcements, and academy updates (you may unsubscribe at any time).</li>
              <li>To analyze website traffic and improve our website and services.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">4. Third-Party Services</h2>
            <p>We use the following third-party services that may receive your information:</p>
            <div className="mt-4 space-y-3">
              {[
                { name: "Google Analytics 4", use: "Website traffic analysis. Google may transfer data to servers in the United States.", link: "https://policies.google.com/privacy" },
                { name: "Supabase", use: "Member portal authentication and database hosting.", link: "https://supabase.com/privacy" },
                { name: "ZenPlanner", use: "Membership management, class scheduling, and payment processing for memberships.", link: "https://zenplanner.com/privacy-policy/" },
                { name: "Clover", use: "Payment processing for online shop orders.", link: "https://www.clover.com/privacy-policy" },
                { name: "Brevo (formerly Sendinblue)", use: "Email newsletter delivery and marketing communications.", link: "https://www.brevo.com/legal/privacypolicy/" },
                { name: "Vimeo", use: "Video hosting for the member video library (Team Curran TV).", link: "https://vimeo.com/privacy" },
                { name: "Vercel", use: "Website hosting and delivery.", link: "https://vercel.com/legal/privacy-policy" },
              ].map((s) => (
                <div key={s.name} className="bg-gray-900 border border-gray-800 rounded-lg px-5 py-4">
                  <p className="text-white font-bold text-sm">{s.name}</p>
                  <p className="text-gray-400 text-sm mt-0.5">{s.use}</p>
                  <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-brand text-xs hover:underline mt-1 inline-block">
                    Privacy Policy →
                  </a>
                </div>
              ))}
            </div>
            <p className="mt-5">
              We do not sell, rent, or trade your personal information to third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">5. Data Retention</h2>
            <p>
              We retain your information for as long as necessary to provide our services and comply with
              legal obligations. Member account data is retained while your membership is active and for a
              reasonable period afterward. Contact form submissions are retained only as long as needed to
              respond to your inquiry. You may request deletion of your data at any time (see Section 7).
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">6. Children&rsquo;s Privacy</h2>
            <p>
              Our website is not directed at children under 13. We do not knowingly collect personal
              information from children under 13 without parental consent. Parents or guardians who enroll
              minors in our programs provide information on behalf of their child. If you believe we have
              inadvertently collected information from a child under 13, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">7. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2 mt-3">
              <li>Access the personal information we hold about you.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your personal information.</li>
              <li>Opt out of marketing emails by clicking &ldquo;Unsubscribe&rdquo; in any email we send.</li>
              <li>Opt out of Google Analytics by using the{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                  Google Analytics Opt-out Browser Add-on
                </a>.
              </li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, contact us at{" "}
              <a href="mailto:chuck@teamcurran.com" className="text-brand hover:underline">chuck@teamcurran.com</a>.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">8. Security</h2>
            <p>
              We use industry-standard measures to protect your information, including encrypted connections
              (HTTPS), authentication controls for the member portal, and secure payment processing through
              our third-party providers. No method of transmission over the internet is 100% secure, and we
              cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will revise the
              &ldquo;Last updated&rdquo; date at the top of this page. We encourage you to review this policy
              periodically.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">10. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-5 py-4 mt-4">
              <p className="text-white font-bold">Team Curran Jiu-Jitsu Academy</p>
              <p className="text-gray-400 text-sm mt-1">102 W Woodstock St, Crystal Lake, IL 60014</p>
              <a href="mailto:chuck@teamcurran.com" className="text-brand text-sm hover:underline block mt-1">chuck@teamcurran.com</a>
              <a href="tel:8153560454" className="text-brand text-sm hover:underline block">(815) 356-0454</a>
            </div>
          </section>

        </div>
      </main>

      <footer className="border-t border-gray-800 py-8 px-6 text-center">
        <div className="flex justify-center gap-6 text-xs text-gray-500">
          <Link href="/" className="hover:text-brand transition-colors">Home</Link>
          <Link href="/privacy-policy" className="hover:text-brand transition-colors">Privacy Policy</Link>
          <Link href="/cookie-policy" className="hover:text-brand transition-colors">Cookie Policy</Link>
        </div>
        <p className="text-gray-700 text-xs mt-4">© {new Date().getFullYear()} Team Curran Jiu-Jitsu Academy. All rights reserved.</p>
      </footer>
    </div>
  );
}
