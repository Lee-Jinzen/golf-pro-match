import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-golf-ink text-white">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="block mb-5">
              <span className="font-serif text-[11px] tracking-widest uppercase text-golf-gold block">
                Private Golf
              </span>
              <span className="font-serif text-xl font-bold tracking-widest text-white">
                Pro Match
              </span>
            </Link>
            <p className="text-sm text-white/40 leading-loose max-w-xs">
              日本最高峰のツアープロ・元プロゴルファーとの
              完全プライベートラウンドセッションを提供します。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-[10px] tracking-widest uppercase text-white/30 mb-5">Service</h3>
            <ul className="space-y-3">
              {[
                { href: "/coaches", label: "Professionals" },
                { href: "/account", label: "My Sessions" },
                { href: "/pro", label: "Join as Pro" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-xs tracking-wide text-white/50 hover:text-golf-gold-light transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] tracking-widest uppercase text-white/30 mb-5">Company</h3>
            <ul className="space-y-3">
              {[
                { href: "#", label: "About" },
                { href: "#", label: "Privacy Policy" },
                { href: "#", label: "Terms of Service" },
                { href: "/admin", label: "Admin" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-xs tracking-wide text-white/50 hover:text-golf-gold-light transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[10px] tracking-widest uppercase text-white/20">
            © 2024 Private Golf Pro Match. All rights reserved.
          </p>
          <p className="text-[10px] tracking-widest uppercase text-white/20">
            By Appointment Only
          </p>
        </div>
      </div>
    </footer>
  );
}
