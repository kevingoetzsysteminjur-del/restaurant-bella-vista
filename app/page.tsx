import Link from "next/link";
import Navigation from "@/components/Navigation";

const highlights = [
  {
    icon: "✦",
    title: "Authentische Küche",
    description:
      "Handgemachte Pasta, frische Zutaten direkt aus Italien – jedes Gericht ist ein Erlebnis für alle Sinne.",
  },
  {
    icon: "✦",
    title: "Elegantes Ambiente",
    description:
      "Warmes Licht, edles Interieur und eine ruhige Atmosphäre, die perfekt für besondere Momente ist.",
  },
  {
    icon: "✦",
    title: "Herz von Heidelberg",
    description:
      "Mitten in der Altstadt gelegen – ein Ort, an dem sich Genuss und Charme der Stadt verbinden.",
  },
];

const menuPreviews = [
  {
    category: "Vorspeisen",
    dish: "Burrata con Pomodori",
    price: "14,50 €",
    desc: "Cremige Burrata mit Heirloom-Tomaten und Basilikumöl",
  },
  {
    category: "Hauptgerichte",
    dish: "Tagliatelle al Tartufo",
    price: "28,00 €",
    desc: "Frische Tagliatelle mit schwarzem Trüffel und Parmesan",
  },
  {
    category: "Desserts",
    dish: "Panna Cotta al Limone",
    price: "9,00 €",
    desc: "Seidige Panna Cotta mit Amalfi-Zitronen-Caramel",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-lato)" }}>
      <Navigation />

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Gradient-Hintergrund */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950" />

        {/* Dekoratives Muster */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #d97706 0, #d97706 1px, transparent 0, transparent 50%)",
              backgroundSize: "30px 30px",
            }}
          />
        </div>

        {/* Goldene Leuchtkugel */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />

        {/* Inhalt */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p
            className="text-amber-500 text-sm tracking-[0.4em] uppercase mb-6"
          >
            Ristorante & Café · Heidelberg
          </p>

          <h1
            className="text-6xl md:text-8xl font-bold text-stone-50 mb-4 leading-none"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Bella
            <span className="text-amber-400"> Vista</span>
          </h1>

          <div className="flex items-center justify-center gap-4 my-6">
            <div className="h-px w-16 bg-amber-700" />
            <span className="text-amber-600 text-lg">◆</span>
            <div className="h-px w-16 bg-amber-700" />
          </div>

          <p className="text-stone-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 font-light">
            Wo italienische Tradition auf modernen Genuss trifft. Erleben Sie
            unvergessliche Abende mit Aromen, die Sie direkt ans Mittelmeer
            entführen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservierung"
              className="px-8 py-4 bg-amber-500 text-stone-950 font-bold tracking-widest uppercase text-sm hover:bg-amber-400 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20"
            >
              Tisch reservieren
            </Link>
            <Link
              href="/speisekarte"
              className="px-8 py-4 border border-stone-500 text-stone-300 font-light tracking-widest uppercase text-sm hover:border-amber-500 hover:text-amber-400 transition-all duration-300"
            >
              Speisekarte entdecken
            </Link>
          </div>
        </div>

        {/* Scroll-Indikator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-500">
          <span className="text-xs tracking-widest uppercase">Entdecken</span>
          <div className="w-px h-12 bg-gradient-to-b from-stone-500 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── HIGHLIGHTS ────────────────────────────────────────── */}
      <section className="py-28 px-6 bg-stone-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-500 text-xs tracking-[0.4em] uppercase mb-3">
              Was uns besonders macht
            </p>
            <h2
              className="text-4xl md:text-5xl text-stone-100"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ein Abend bei Bella Vista
            </h2>
            <div className="flex items-center justify-center gap-4 mt-5">
              <div className="h-px w-12 bg-amber-800" />
              <span className="text-amber-700 text-sm">◆</span>
              <div className="h-px w-12 bg-amber-800" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="group p-8 border border-stone-800 hover:border-amber-800/60 bg-stone-900/50 hover:bg-stone-900 transition-all duration-500"
              >
                <span className="text-amber-500 text-2xl block mb-5">
                  {item.icon}
                </span>
                <h3
                  className="text-xl text-stone-100 mb-3 group-hover:text-amber-400 transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {item.title}
                </h3>
                <p className="text-stone-400 leading-relaxed font-light text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPEISEKARTE VORSCHAU ───────────────────────────────── */}
      <section className="py-28 px-6 bg-gradient-to-b from-stone-950 to-stone-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-500 text-xs tracking-[0.4em] uppercase mb-3">
              Unsere Küche
            </p>
            <h2
              className="text-4xl md:text-5xl text-stone-100"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ausgewählte Gerichte
            </h2>
            <div className="flex items-center justify-center gap-4 mt-5">
              <div className="h-px w-12 bg-amber-800" />
              <span className="text-amber-700 text-sm">◆</span>
              <div className="h-px w-12 bg-amber-800" />
            </div>
          </div>

          <div className="space-y-0 divide-y divide-stone-800">
            {menuPreviews.map((item) => (
              <div
                key={item.dish}
                className="flex items-start justify-between py-8 gap-6 group"
              >
                <div>
                  <span className="text-amber-600 text-xs tracking-widest uppercase">
                    {item.category}
                  </span>
                  <h3
                    className="text-xl text-stone-100 mt-1 mb-2 group-hover:text-amber-400 transition-colors"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {item.dish}
                  </h3>
                  <p className="text-stone-500 text-sm font-light">{item.desc}</p>
                </div>
                <span className="text-amber-400 text-lg font-light shrink-0 mt-1">
                  {item.price}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/speisekarte"
              className="inline-block px-8 py-3 border border-amber-700/50 text-amber-500 text-sm tracking-widest uppercase hover:bg-amber-500 hover:text-stone-950 hover:border-amber-500 transition-all duration-300"
            >
              Zur vollständigen Speisekarte
            </Link>
          </div>
        </div>
      </section>

      {/* ── RESERVIERUNG BANNER ───────────────────────────────── */}
      <section className="py-24 px-6 bg-amber-950/40 border-y border-amber-900/30">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-amber-500 text-xs tracking-[0.4em] uppercase mb-4">
            Ihr besonderer Abend wartet
          </p>
          <h2
            className="text-4xl md:text-5xl text-stone-100 mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Reservieren Sie Ihren Tisch
          </h2>
          <p className="text-stone-400 font-light leading-relaxed mb-10 max-w-xl mx-auto">
            Genießen Sie ein unvergessliches Dinner. Wir freuen uns auf Sie –
            täglich geöffnet von 12:00 bis 23:00 Uhr.
          </p>
          <Link
            href="/reservierung"
            className="inline-block px-10 py-4 bg-amber-500 text-stone-950 font-bold tracking-widest uppercase text-sm hover:bg-amber-400 transition-all duration-300"
          >
            Jetzt reservieren
          </Link>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer className="bg-stone-950 border-t border-stone-800 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-10">
            {/* Logo */}
            <div>
              <p
                className="text-2xl font-bold text-amber-400"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Bella Vista
              </p>
              <p className="text-stone-500 text-xs tracking-widest uppercase mt-1">
                Ristorante & Café
              </p>
              <p className="text-stone-500 text-sm mt-3 font-light">
                Hauptstraße 42, 69117 Heidelberg
              </p>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-wrap gap-x-10 gap-y-3">
              {[
                { href: "/speisekarte", label: "Speisekarte" },
                { href: "/galerie", label: "Galerie" },
                { href: "/reservierung", label: "Reservierung" },
                { href: "/ueber-uns", label: "Über uns" },
                { href: "/kontakt", label: "Kontakt" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-stone-500 hover:text-amber-400 text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Öffnungszeiten */}
            <div className="text-sm text-stone-500 font-light space-y-1">
              <p className="text-stone-400 mb-2 text-xs tracking-widest uppercase">
                Öffnungszeiten
              </p>
              <p>Mo – Fr: 12:00 – 23:00</p>
              <p>Sa – So: 11:00 – 23:00</p>
            </div>
          </div>

          <div className="border-t border-stone-800 mt-10 pt-6 text-center text-stone-600 text-xs">
            © 2026 Bella Vista Ristorante & Café · Heidelberg
          </div>
        </div>
      </footer>
    </div>
  );
}
