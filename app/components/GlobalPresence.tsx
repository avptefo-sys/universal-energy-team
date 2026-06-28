export default function GlobalPresence() {
  const countries = [
    "🇮🇷 Iran",
    "🇳🇬 Nigeria",
    "🇱🇷 Liberia",
    "🇹🇷 Türkiye",
    "🇦🇫 Afghanistan",
    "🇵🇰 Pakistan",
    "🇩🇪 Germany",
    "🇮🇶 Iraq",
    "🇸🇾 Syria",
  ];
  return (
    <section className="bg-[#06111F] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="uppercase tracking-[5px] text-sky-400 font-semibold">
            Global Presence
          </p>
          <h2 className="mt-4 text-5xl font-extrabold text-white">
            Connecting Leaders Across Borders
          </h2>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
            Universal Energy Team is expanding across multiple countries,
            creating one powerful international community built on leadership,
            entrepreneurship and personal growth.
          </p>
        </div>
        <div className="mt-20 flex justify-center">
          <img
            src="/images/world-map.svg"
            alt="World Map"
            className="w-full max-w-5xl opacity-70"
          />
        </div>
        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <div
              key={country}
              className="rounded-2xl border border-sky-800/40 bg-sky-950/20 p-6 text-center transition duration-300 hover:border-sky-400 hover:shadow-[0_0_30px_rgba(56,189,248,.30)]"
            >
              <p className="text-xl font-semibold text-white">
                {country}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <h3 className="text-4xl font-bold text-sky-400">
            9 Countries
          </h3>
          <p className="mt-5 text-xl text-zinc-300">
            One Vision • Unlimited Energy
          </p>
        </div>
      </div>
    </section>
  );
}