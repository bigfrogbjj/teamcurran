import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy | Team Curran Academy Headquarters",
  description: "Cookie Policy for Team Curran Jiu-Jitsu Academy, Crystal Lake, IL.",
};

export default function CookiePolicy() {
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
        <h1 className="text-4xl font-black uppercase mb-2">Cookie Policy</h1>
        <p className="text-gray-400 text-sm mb-10">Team Curran Jiu-Jitsu Academy · 102 W Woodstock St, Crystal Lake, IL 60014</p>

        <div className="space-y-10 text-gray-300 leading-relaxed">

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">What Are Cookies?</h2>
            <p>
              Cookies are small text files stored on your device when you visit a website. They help the
              site remember your preferences, keep you logged in, and understand how visitors use the site.
              Some cookies are essential for the site to function; others are used for analytics or
              marketing.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">Cookies We Use</h2>
            <p className="mb-5">The following cookies may be set when you visit teamcurran.com:</p>

            <div className="space-y-4">

              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="bg-blue-900/40 border-b border-gray-800 px-5 py-3 flex items-center justify-between">
                  <span className="text-white font-bold text-sm">Essential Cookies</span>
                  <span className="text-blue-400 text-xs font-bold uppercase tracking-wide">Always Active</span>
                </div>
                <div className="px-5 py-4 space-y-4">
                  <div>
                    <p className="text-white text-sm font-semibold">Session Authentication (Supabase)</p>
                    <p className="text-gray-400 text-sm mt-1">
                      Cookies prefixed with <code className="text-blue-400 text-xs bg-gray-800 px-1 py-0.5 rounded">sb-</code> are set when you log into the member portal. These are strictly necessary to keep you signed in and are deleted when your session ends or you sign out.
                    </p>
                    <p className="text-gray-500 text-xs mt-1">Provider: Supabase · Duration: Session</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="bg-gray-800/60 border-b border-gray-800 px-5 py-3 flex items-center justify-between">
                  <span className="text-white font-bold text-sm">Analytics Cookies</span>
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-wide">Can Be Opted Out</span>
                </div>
                <div className="px-5 py-4 space-y-5">
                  <div>
                    <p className="text-white text-sm font-semibold">Google Analytics 4</p>
                    <p className="text-gray-400 text-sm mt-1">
                      We use Google Analytics to understand how visitors interact with our site — which pages are visited, how long visitors stay, and how they arrived. This data is aggregated and anonymous; it does not identify individual users.
                    </p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-xs text-gray-400 border-collapse">
                        <caption className="sr-only">Google Analytics cookies</caption>
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th scope="col" className="text-left py-2 pr-4 text-gray-300 font-semibold">Cookie</th>
                            <th scope="col" className="text-left py-2 pr-4 text-gray-300 font-semibold">Purpose</th>
                            <th scope="col" className="text-left py-2 text-gray-300 font-semibold">Duration</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: "_ga", purpose: "Distinguishes unique visitors", duration: "2 years" },
                            { name: "_ga_*", purpose: "Session state for GA4 property", duration: "2 years" },
                            { name: "_gid", purpose: "Distinguishes users (24-hour window)", duration: "24 hours" },
                          ].map((c) => (
                            <tr key={c.name} className="border-b border-gray-800">
                              <td className="py-2 pr-4"><code className="text-blue-400 bg-gray-800 px-1 py-0.5 rounded">{c.name}</code></td>
                              <td className="py-2 pr-4">{c.purpose}</td>
                              <td className="py-2">{c.duration}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-gray-500 text-xs mt-2">Provider: Google LLC · <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">Google Privacy Policy</a></p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="bg-gray-800/60 border-b border-gray-800 px-5 py-3">
                  <span className="text-white font-bold text-sm">Third-Party Embeds</span>
                </div>
                <div className="px-5 py-4 space-y-4">
                  <div>
                    <p className="text-white text-sm font-semibold">Vimeo</p>
                    <p className="text-gray-400 text-sm mt-1">
                      The member video library streams content through Vimeo using privacy-enhanced mode (<code className="text-blue-400 text-xs bg-gray-800 px-1 py-0.5 rounded">vimeo-nocookie.com</code>). Vimeo may set cookies on your device when you play a video. We do not control these cookies.
                    </p>
                    <p className="text-gray-500 text-xs mt-1">Provider: Vimeo LLC · <a href="https://vimeo.com/cookie_policy" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">Vimeo Cookie Policy</a></p>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">ZenPlanner</p>
                    <p className="text-gray-400 text-sm mt-1">
                      Our membership sign-up and class registration pages link to ZenPlanner. If you visit those pages, ZenPlanner may set its own cookies. We do not control those cookies.
                    </p>
                    <p className="text-gray-500 text-xs mt-1">Provider: ZenPlanner · <a href="https://zenplanner.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">ZenPlanner Privacy Policy</a></p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">How to Control Cookies</h2>
            <p className="mb-4">You have several options to control or limit how cookies are used:</p>
            <ul className="list-disc list-inside space-y-3 ml-2">
              <li>
                <strong className="text-white">Browser settings:</strong> Most browsers let you block or delete cookies through their privacy settings. Note that blocking essential cookies will prevent the member portal from working.
              </li>
              <li>
                <strong className="text-white">Google Analytics opt-out:</strong> Install the{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                  Google Analytics Opt-out Browser Add-on
                </a>{" "}
                to prevent your data from being used by Google Analytics on any website.
              </li>
              <li>
                <strong className="text-white">Do Not Track:</strong> We honor browser Do Not Track signals where technically feasible.
              </li>
            </ul>
            <div className="mt-5 bg-gray-900 border border-gray-800 rounded-lg px-5 py-4">
              <p className="text-gray-400 text-sm">
                <strong className="text-white">Note for EU/EEA visitors:</strong> If you are located in the European Economic Area, you have additional rights under the GDPR with respect to cookies and tracking technologies. Please contact us at{" "}
                <a href="mailto:chuck@teamcurran.com" className="text-brand hover:underline">chuck@teamcurran.com</a>{" "}
                if you have questions about your rights.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">Changes to This Policy</h2>
            <p>
              We may update this Cookie Policy if we add or change the tools and technologies we use. The
              &ldquo;Last updated&rdquo; date at the top of this page reflects when changes were last made.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl font-black uppercase mb-3">Contact Us</h2>
            <p>Questions about our use of cookies?</p>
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
