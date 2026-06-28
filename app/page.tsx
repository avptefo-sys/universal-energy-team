import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import GlobalPresence from "./components/GlobalPresence";
import Why from "./components/Why";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-900 text-white">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <GlobalPresence />
      <Why />
      <section
        id="contact"
        className="bg-[#071426] px-6 py-24 text-center"
      >
        <h2 className="mb-6 text-4xl font-bold text-sky-400">
          Contact Us
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-lg text-zinc-300">
          Get in touch with Universal Energy Team and start your journey
          toward entrepreneurship, leadership and financial growth.
        </p>
        <div className="space-y-4 text-lg">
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
      </section>
      <Footer />
    </main>
  );
}