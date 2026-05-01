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
            <h3 className="text-[10px] tracking-widest text-white/30 mb-5">サービス</h3>
            <ul className="space-y-3">
              {[
                { href: "/coaches", label: "講師一覧" },
                { href: "/account", label: "マイページ" },
                { href: "/pro", label: "講師登録" },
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
            <h3 className="text-[10px] tracking-widest text-white/30 mb-5">会社情報</h3>
            <ul className="space-y-3">
              {[
                { href: "#", label: "運営会社" },
                { href: "#", label: "プライバシーポリシー" },
                { href: "#", label: "利用規約" },
                { href: "/admin", label: "管理画面" },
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
          <p className="text-[10px] tracking-widest text-white/20">
            © 2024 Private Golf Pro Match
          </p>
          <p className="text-[10px] tracking-widest text-white/20">
            完全予約制
          </p>
        </div>
      </div>
    </footer>
  );
}
