import Image from "next/image";
import Navbar from "@/components/Navbar";
import LoadingScreen from "@/components/LoadingScreen";
import Reveal from "@/components/Reveal";

const menuItems = [
  {
    tag: "CLÁSSICO",
    name: "Classic Bun",
    description:
      "Smash burger de angus, queijo cheddar americano, alface crocante, tomate, pickles e molho da casa",
    price: "€8.90",
    image: "/burguers/classic-bun.png",
  },
  {
    tag: "PICANTE",
    name: "Double Inferno",
    description:
      "Dois smash burgers, queijo duplo derretido, jalapeños frescos, cebola caramelizada e molho inferno",
    price: "€12.90",
    image: "/burguers/double-inferno.png",
  },
  {
    tag: "PREMIUM",
    name: "Grill Master",
    description:
      "Blend de costela e peito, bacon artesanal, queijo suíço, cogumelos salteados e aioli de alho negro",
    price: "€14.90",
    image: "/burguers/grill-master.png",
  },
  {
    tag: "ESPECIAL DA CASA",
    name: "Smoke & Fire",
    description:
      "Pork belly confitado, pimentos assados, queijo defumado, rúcula e mostarda de Dijon",
    price: "€13.50",
    image: "/burguers/smoke-and-fire.png",
  },
];

const stats = [
  { value: "50K+", label: "Hambúrgueres Servidos" },
  { value: "4.9★", label: "Avaliação no Google" },
  { value: "2019", label: "A Grelhar desde" },
  { value: "100%", label: "Carne Fresca" },
];

const marqueeText =
  "FEITO NA BRASA  ●  GRILL AND BUN  ●  HAMBÚRGUERES ARTESANAIS  ●  INGREDIENTES FRESCOS  ●  SABOR INESQUECÍVEL  ●  ";

export default function Home() {
  return (
    <div className="bg-surface text-snow min-h-screen">
      <LoadingScreen />
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-deep overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,_rgba(212,160,23,0.09)_0%,_transparent_70%)]" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto pt-20">
          {/* Logo with glow */}
          <div className="relative mb-10">
            <div className="absolute inset-0 blur-3xl bg-brand/20 rounded-full scale-110" />
            <Image
              src="/logo.png"
              alt="Grill and Bun"
              width={172}
              height={172}
              priority
              className="relative drop-shadow-[0_0_48px_rgba(212,160,23,0.22)]"
            />
          </div>

          {/* Brand kicker */}
          <p className="text-brand font-heading font-semibold text-[11px] tracking-[0.55em] mb-5">
            GRILL AND BUN
          </p>

          {/* Headline */}
          <h1
            className="font-heading font-bold text-snow leading-[0.88] tracking-tight mb-7"
            style={{ fontSize: "clamp(4rem, 13vw, 9.5rem)" }}
          >
            FEITO NA
            <br />
            <span className="text-brand">BRASA.</span>
          </h1>

          {/* Subline */}
          <p className="text-ash text-lg max-w-sm leading-relaxed mb-11">
            Hambúrgueres artesanais grelhados ao ponto.
            <br />
            Ingredientes frescos. Sabor inesquecível.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#menu"
              className="bg-flame text-snow px-9 py-4 font-heading font-semibold text-[11px] tracking-[0.25em] hover:brightness-110 transition-all duration-200"
            >
              VER MENU
            </a>
            <a
              href="#sobre"
              className="border border-divider text-snow px-9 py-4 font-heading font-semibold text-[11px] tracking-[0.25em] hover:bg-lift hover:border-ash/40 transition-all duration-200"
            >
              A NOSSA HISTÓRIA
            </a>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-surface to-transparent pointer-events-none" />

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ash/40 text-[9px] tracking-[0.35em]">
          <span>SCROLL</span>
          <div className="w-px h-10 bg-gradient-to-b from-ash/40 to-transparent" />
        </div>
      </section>

      {/* ── MARQUEE BAND ─────────────────────────────────── */}
      <div className="overflow-hidden bg-brand py-3.5 select-none">
        <div className="inline-flex whitespace-nowrap animate-marquee">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              className="font-heading font-semibold text-[11px] tracking-[0.3em] text-deep/70"
            >
              {marqueeText.repeat(5)}
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS BAR ────────────────────────────────────── */}
      <section className="bg-panel border-b border-edge py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }, i) => (
              <Reveal key={label} delay={i * 80} className="text-center">
                <p className="font-heading font-bold text-3xl text-brand">
                  {value}
                </p>
                <p className="text-ash text-[10px] tracking-[0.2em] mt-1.5">
                  {label.toUpperCase()}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section id="sobre" className="py-24 bg-deep">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <Reveal
              direction="left"
              className="relative flex items-center justify-center order-2 lg:order-1"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,160,23,0.12)_0%,_transparent_65%)]" />
              <div className="relative bg-panel border border-edge p-12 max-w-sm w-full text-center">
                <Image
                  src="/logo.png"
                  alt="Grill and Bun"
                  width={110}
                  height={110}
                  className="mx-auto mb-7"
                />
                <blockquote className="text-ash text-sm leading-relaxed italic">
                  &ldquo;O sabor certo começa com os ingredientes certos
                  e a chama que os transforma.&rdquo;
                </blockquote>
                <div className="w-8 h-[2px] bg-brand mx-auto mt-6" />
                <p className="text-brand text-[9px] tracking-[0.3em] mt-4">
                  — FUNDADOR, GRILL AND BUN
                </p>
              </div>
            </Reveal>

            {/* Text */}
            <Reveal direction="right" className="order-1 lg:order-2">
              <p className="text-brand font-heading text-[11px] tracking-[0.45em] mb-4">
                — A NOSSA HISTÓRIA —
              </p>
              <h2
                className="font-heading font-bold text-snow leading-tight mb-7"
                style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
              >
                PAIXÃO PELA
                <br />
                BRASA PERFEITA
              </h2>
              <div className="space-y-4 text-ash text-base leading-relaxed">
                <p>
                  Nascemos em 2019 com uma obsessão simples: fazer o hambúrguer
                  perfeito. Não o mais instagramável. O que sabe melhor.
                </p>
                <p>
                  Cada blend é desenvolvido em casa. Cada molho feito de raiz.
                  A brasa nunca apaga — é ela que transforma ingredientes bons
                  em experiências inesquecíveis.
                </p>
                <p>
                  Do primeiro Classic Bun às criações mais ousadas, mantemos o
                  mesmo compromisso: qualidade sem concessões.
                </p>
              </div>

              <div className="mt-9 grid grid-cols-3 gap-6">
                {[
                  { v: "6", l: "Anos de Brasa" },
                  { v: "12", l: "Receitas Originais" },
                  { v: "1", l: "Obsessão" },
                ].map(({ v, l }) => (
                  <div key={l} className="border-l-2 border-brand pl-4">
                    <p className="font-heading font-bold text-2xl text-brand">{v}</p>
                    <p className="text-ash text-[10px] tracking-wide mt-1">
                      {l.toUpperCase()}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── MENU ─────────────────────────────────────────── */}
      <section id="menu" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <Reveal className="text-center mb-16">
            <p className="text-brand font-heading text-[11px] tracking-[0.45em] mb-3">
              — O NOSSO MENU —
            </p>
            <h2
              className="font-heading font-bold text-snow"
              style={{ fontSize: "clamp(3rem, 8vw, 5rem)" }}
            >
              OS CLÁSSICOS
            </h2>
            <div className="w-12 h-[2px] bg-brand mx-auto mt-6" />
          </Reveal>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {menuItems.map((item, i) => (
              <Reveal key={item.name} delay={i * 100}>
                <div className="group bg-panel border border-edge hover:border-brand/30 hover:bg-lift transition-all duration-300 flex flex-col md:flex-row overflow-hidden">
                  {/* Imagem topo (mobile) / esquerda (desktop) */}
                  <div className="relative h-48 md:h-auto md:w-52 shrink-0 bg-deep overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 208px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Conteúdo direita */}
                  <div className="flex flex-col p-6 flex-1 min-w-0">
                    <div className="w-6 h-[2px] bg-brand mb-4 group-hover:w-14 transition-all duration-500" />
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <span className="text-brand/60 text-[9px] font-semibold tracking-[0.35em]">
                          {item.tag}
                        </span>
                        <h3 className="font-heading font-bold text-xl text-snow mt-1">
                          {item.name}
                        </h3>
                      </div>
                      <span className="font-heading font-bold text-2xl text-brand shrink-0 pt-4">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-ash text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Full menu CTA */}
          <Reveal className="text-center mt-14">
            <p className="text-ash text-sm mb-5">E muito mais para descobrir…</p>
            <a
              href="https://cardápio.app/grill-and-buclaun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-brand text-brand text-[11px] font-heading font-semibold tracking-[0.25em] px-10 py-4 hover:bg-brand hover:text-deep transition-all duration-200"
            >
              MENU COMPLETO
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,_rgba(230,57,70,0.06)_0%,_transparent_70%)]" />
        <Reveal className="relative max-w-7xl mx-auto px-6 text-center">
          <p className="text-brand font-heading text-[11px] tracking-[0.45em] mb-4">
            — PRONTO PARA PROVAR? —
          </p>
          <h2
            className="font-heading font-bold text-snow leading-tight mb-5"
            style={{ fontSize: "clamp(3rem, 9vw, 6.5rem)" }}
          >
            A BRASA
            <br />
            <span className="text-brand">ESPERA POR TI.</span>
          </h2>
          <p className="text-ash text-lg max-w-sm mx-auto mb-11">
            Faz a tua encomenda online ou visita-nos.
            A grelha está sempre quente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="bg-flame text-snow px-11 py-4 font-heading font-semibold text-[11px] tracking-[0.25em] hover:brightness-110 transition-all duration-200"
            >
              VER MENU
            </a>
            <a
              href="#localizacao"
              className="border border-divider text-snow px-11 py-4 font-heading font-semibold text-[11px] tracking-[0.25em] hover:bg-lift hover:border-ash/40 transition-all duration-200"
            >
              COMO CHEGAR
            </a>
          </div>
        </Reveal>
      </section>

      {/* ── CONTACTO ─────────────────────────────────────── */}
      <section id="contacto" className="py-24 bg-deep">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <Reveal className="text-center mb-16">
            <p className="text-brand font-heading text-[11px] tracking-[0.45em] mb-3">
              — ONDE ESTAMOS —
            </p>
            <h2
              className="font-heading font-bold text-snow"
              style={{ fontSize: "clamp(3rem, 8vw, 5rem)" }}
            >
              CONTACTO
            </h2>
            <div className="w-12 h-[2px] bg-brand mx-auto mt-6" />
          </Reveal>

          {/* Grid: info + mapa */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            {/* Info */}
            <Reveal direction="left" className="flex flex-col gap-10">
              <div>
                <h4 className="font-heading font-semibold text-snow text-[11px] tracking-[0.25em] mb-4">
                  MORADA
                </h4>
                <p className="text-ash text-base leading-relaxed">
                  Rua da Brasa, 42
                  <br />
                  1200-001 Lisboa
                  <br />
                  Portugal
                </p>
              </div>
              <div>
                <h4 className="font-heading font-semibold text-snow text-[11px] tracking-[0.25em] mb-4">
                  TELEFONE
                </h4>
                <a
                  href="tel:+351910000000"
                  className="text-brand text-base hover:underline"
                >
                  +351 910 000 000
                </a>
              </div>
              <div id="localizacao">
                <h4 className="font-heading font-semibold text-snow text-[11px] tracking-[0.25em] mb-4">
                  HORÁRIO
                </h4>
                <ul className="space-y-3 text-ash text-base">
                  {[
                    ["Seg – Sex", "12:00 – 23:00"],
                    ["Sábado", "11:00 – 00:00"],
                    ["Domingo", "11:00 – 22:00"],
                  ].map(([day, hours]) => (
                    <li key={day} className="flex justify-between gap-4 max-w-xs">
                      <span>{day}</span>
                      <span>{hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Mapa */}
            <Reveal
              direction="right"
              className="min-h-80 lg:min-h-0 border-4 border-brand overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps?q=Rua+da+Brasa+42+Lisboa+Portugal&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "360px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Grill and Bun"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="bg-deep border-t border-edge">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <Image src="/logo.png" alt="Grill and Bun" width={38} height={38} />
                <span className="font-heading font-bold text-lg text-snow tracking-wider">
                  GRILL <span className="text-brand">&</span> BUN
                </span>
              </div>
              <p className="text-ash text-sm leading-relaxed">
                Feito na brasa.
                <br />
                Servido com paixão.
              </p>
            </div>

            {/* Navegar */}
            <div>
              <h4 className="font-heading font-semibold text-snow text-[11px] tracking-[0.25em] mb-5">
                NAVEGAR
              </h4>
              <ul className="space-y-3">
                {["Menu", "Sobre Nós", "Localização", "Contacto"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-ash text-sm hover:text-snow transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Horário */}
            <div>
              <h4 className="font-heading font-semibold text-snow text-[11px] tracking-[0.25em] mb-5">
                HORÁRIO
              </h4>
              <ul className="space-y-2.5 text-ash text-sm">
                {[
                  ["Seg – Sex", "12:00 – 23:00"],
                  ["Sábado", "11:00 – 00:00"],
                  ["Domingo", "11:00 – 22:00"],
                ].map(([day, hours]) => (
                  <li key={day} className="flex justify-between gap-4">
                    <span>{day}</span>
                    <span>{hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Localização */}
            <div>
              <h4 className="font-heading font-semibold text-snow text-[11px] tracking-[0.25em] mb-5">
                LOCALIZAÇÃO
              </h4>
              <p className="text-ash text-sm leading-relaxed mb-4">
                Rua da Brasa, 42
                <br />
                1200-001 Lisboa
                <br />
                Portugal
              </p>
              <a
                href="tel:+351910000000"
                className="text-brand text-sm hover:underline"
              >
                +351 910 000 000
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-edge mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-ash/40 text-xs tracking-wide">
              © 2025 Grill and Bun. Todos os direitos reservados.
            </p>
            <div className="flex gap-7">
              {["Instagram", "Facebook", "TikTok"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-ash/60 text-[10px] tracking-[0.2em] hover:text-snow transition-colors"
                >
                  {s.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
