export default function Footer() {
  return (
    <footer className="border-t border-sky-900 bg-[#040B17] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold text-sky-400">
              Universal Energy Team
            </h2>
            <p className="mt-6 leading-8 text-zinc-400">
              Building leaders through entrepreneurship,
              personal development and premium lifestyle
              products across multiple countries.
            </p>
          </div>
          {/* Countries */}
          <div>
            <h3 className="mb-6 text-xl font-semibold text-sky-300">
              Countries We Operate
            </h3>
            <ul className="space-y-3 text-zinc-400">
              <li>🇮🇷 Iran</li>
              <li>🇳🇬 Nigeria</li>
              <li>🇱🇷 Liberia</li>
              <li>🇹🇷 Türkiye</li>
              <li>🇦🇫 Afghanistan</li>
              <li>🇵🇰 Pakistan</li>
              <li>🇩🇪 Germany</li>
              <li>🇮🇶 Iraq</li>
              <li>🇸🇾 Syria</li>
            </ul>
          </div>
          {/* Social */}
          <div>
            <h3 className="mb-6 text-xl font-semibold text-sky-300">
              Contact
            </h3>
            <div className="space-y-4">
              <a
                href="https://wa.me/2348137802166"
                target="_blank"
                className="block transition hover:text-sky-400"
              >
                WhatsApp
              </a>
              <a
                href="https://instagram.com/uenergy_ng"
                target="_blank"
                className="block transition hover:text-sky-400"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com/@uenergy_ng"
                target="_blank"
                className="block transition hover:text-sky-400"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-sky-900 pt-8 md:flex-row">
          <p className="text-sm text-zinc-500">
            ©️ 2026 Universal Energy Team. All Rights Reserved.
          </p>
          <a
            href="#"
            className="rounded-full border border-sky-700 px-5 py-2 text-sm transition hover:border-sky-400 hover:text-sky-300"
          >
            ↑ Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}