"use client";
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#030712] min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-900/30 via-[#030712] to-black" />
      {/* Blue Glow */}
      <div className="absolute -top-56 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full bg-sky-500/10 blur-[220px]" />
      {/* Stars */}
      <div
        className="
          absolute
          inset-0
          opacity-40
          bg-[radial-gradient(white_1px,transparent_1px)]
          [background-size:35px_35px]
        "
      />
      <div className="relative z-10 max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <div className="inline-block rounded-full border border-sky-400/30 px-5 py-2 text-sky-300 text-sm tracking-widest mb-8">
            GLOBAL ENTREPRENEURSHIP NETWORK
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Universal
          </h1>
          <h1 className="text-6xl md:text-8xl font-black text-sky-400 leading-none mt-2">
            Energy Team
          </h1>
          <p className="mt-8 text-xl text-zinc-300 leading-9 max-w-xl">
            Building successful entrepreneurs across the world through
            innovation, leadership and opportunity.
          </p>
          <div className="flex flex-wrap gap-5 mt-12">
            <a
              href="https://wa.me/2348137802166"
              target="_blank"
              className="
                rounded-full
                bg-orange-500
                hover:bg-orange-400
                transition
                px-8
                py-4
                font-bold
              "
            >
              Join Our Team
            </a>
            <a
              href="#products"
              className="
                rounded-full
                border
                border-sky-400
                px-8
                py-4
                hover:bg-sky-500/10
                transition
              "
            >
              Explore Products
            </a>
          </div>
        </div>
        {/* Right */}
        <div className="flex justify-center">
          <img
            src="/images/hero/earth.jpg"
            alt="Earth"
            className="
              w-[580px]
              rounded-full
              shadow-[0_0_180px_rgba(56,189,248,.45)]
              animate-[spin_120s_linear_infinite]
              select-none
              pointer-events-none
            "
          />
        </div>
      </div>
    </section>
  );
}