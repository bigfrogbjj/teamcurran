import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="text-white font-black text-xl tracking-widest uppercase mb-2">
              Team<span className="text-brand">Curran</span>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">
              Jiu-Jitsu Academy
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Passion · Persistence · Perfection
            </p>
            <p className="text-gray-500 text-xs italic mt-2">
              Proud Member of the Pedro Sauer Association
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "About Professor Curran", href: "#about" },
                { label: "Adult Brazilian Jiu-Jitsu", href: "/adult-bjj" },
                { label: "Kids Jiu-Jitsu", href: "/kids-jiu-jitsu" },
                { label: "Muay Thai", href: "/muay-thai" },
                { label: "Gracie Jiu-Jitsu Lineage", href: "/gracie-jiu-jitsu" },
                { label: "2-Week Free Trial", href: "/free-trial" },
                { label: "Contact Us", href: "#contact" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-gray-400 hover:text-brand text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-4">
              Contact
            </h4>
            <address className="not-italic space-y-2 text-sm text-gray-400">
              <p>102 W Woodstock St</p>
              <p>Crystal Lake, IL 60014</p>
              <a href="tel:8153560454" className="block hover:text-brand transition-colors">
                (815) 356-0454
              </a>
              <a href="mailto:chuck@teamcurran.com" className="block hover:text-brand transition-colors">
                chuck@teamcurran.com
              </a>
            </address>

            {/* Social */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.instagram.com/teamcurranbjj"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-blue-800 text-gray-300 hover:text-white p-2.5 rounded transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/teamcurranbjj"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-blue-800 text-gray-300 hover:text-white p-2.5 rounded transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col items-center gap-4">
          <a
            href="https://pedrosauer.com"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition-opacity"
            aria-label="Pedro Sauer Association"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/Team Curran Circle Logo.png"
              alt="Team Curran Jiu-Jitsu — Pedro Sauer Association"
              className="h-20 w-auto"
            />
          </a>
          <p className="text-gray-500 text-xs">Proud Member of the Pedro Sauer Association</p>
          <div className="flex gap-5 justify-center mb-3">
            <Link href="/privacy-policy" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">
              Cookie Policy
            </Link>
          </div>
          <p className="text-gray-600 text-xs pb-2">
            © {new Date().getFullYear()} Team Curran Jiu-Jitsu Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
