import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/Arrow";
import { ServicesList } from "@/components/ServicesList";
import { IndustriesScroller } from "@/components/IndustriesScroller";
import { ContactForm } from "@/components/ContactForm";
import { AboutMediaComposition } from "@/components/AboutMediaComposition";
import portImg from "@/assets/port.jpeg";
import logo from "@/assets/logo.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manacles Solutions — Global Sourcing, Supply & Logistics" },
      {
        name: "description",
        content:
          "Manacles Solutions provides global sourcing, procurement, brokerage, distribution, and logistics solutions across multiple industries worldwide.",
      },
      { property: "og:title", content: "Manacles Solutions — Global Sourcing, Supply & Logistics" },
      { property: "og:description", content: "No substitute for quality. Sourcing, procurement and logistics across continents." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "icon", type: "image/jpeg", href: "/favicon.ico" }],
  }),
  component: Index,
});

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] overflow-hidden bg-navy-deep">
      <video
        src="/media/hero1.mp4"
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 h-full mx-auto max-w-[1500px] px-6 lg:px-12 flex flex-col justify-end pb-24 lg:pb-32"
      >
        <p className="eyebrow text-white/70 mb-8">Manacles Solutions — Est. Global Operations</p>
        <h1 className="display-xl text-white text-[clamp(2.6rem,7vw,6.5rem)] max-w-5xl">
          Your Global Partner in
          <br />
          Sourcing, Supply & Logistics.
        </h1>
        <p className="mt-8 text-white/75 max-w-xl text-[15px] lg:text-base leading-relaxed">
          Providing reliable sourcing, procurement, supply chain, and logistics
          solutions across multiple industries worldwide.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-8 sm:gap-14 text-white">
          <a href="#what" className="link-arrow text-sm">Explore Services <Arrow /></a>
          <a href="#contact" className="link-arrow text-sm">Get in Touch <Arrow /></a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-white/40 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 w-px h-6 bg-white"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function Statement() {
  return (
    <section className="bg-background py-32 lg:py-56">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <Reveal>
          <p className="eyebrow text-muted-foreground mb-10">Who We Are</p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="editorial text-[clamp(1.8rem,4.4vw,4rem)] text-charcoal max-w-[22ch]">
            Global sourcing, procurement, logistics and distribution solutions
            built for modern international operations.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-16 max-w-md text-muted-foreground text-[15px] leading-relaxed">
            We move materials, finished goods and complex shipments across
            borders — combining deep supplier networks with disciplined
            execution and full operational ownership.
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VideoBreak() {
  return (
    <section className="h-[80vh] min-h-[520px] w-full overflow-hidden bg-black">
      <video
        src="/media/break.mp4"
        autoPlay muted loop playsInline
        className="w-full h-full object-cover"
      />
    </section>
  );
}

function GlobalCoverage() {
  return (
    <section id="global" className="relative bg-navy-deep overflow-hidden">
      <div className="relative h-[100vh] min-h-[640px]">
        <video
          src="/media/world-map.mp4"
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/60 via-navy-deep/30 to-navy-deep/90" />

        <div className="relative z-10 h-full mx-auto max-w-[1500px] px-6 lg:px-12 flex flex-col justify-between py-24 lg:py-32">
          <p className="eyebrow text-white/60">Global Coverage</p>

          <div>
            <Reveal>
              <h2 className="display-xl text-white text-[clamp(2.4rem,5.5vw,5.5rem)] max-w-4xl">
                A global operational network across Africa, Asia, and
                international markets.
              </h2>
            </Reveal>
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-10 max-w-3xl">
              {[
                ["40+", "Countries served"],
                ["12", "Industry verticals"],
                ["500+", "Verified suppliers"],
                ["24/7", "Operations"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="display-xl text-white text-3xl lg:text-5xl">{num}</div>
                  <div className="mt-2 text-white/60 text-xs tracking-widest uppercase">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ["Client Consultation", "Understanding scope, specifications, and operational targets."],
  ["Strategic Sourcing", "Mapping the right suppliers, regions, and routes for the brief."],
  ["Supplier Verification", "Quality, capacity, and compliance auditing on the ground."],
  ["Procurement & Order Management", "Negotiation, contracting, and production oversight."],
  ["Logistics & Distribution", "Multimodal freight, customs, warehousing, and delivery."],
  ["Delivery & Ongoing Support", "Final-mile execution and continuous account stewardship."],
];

function Process() {
  return (
    <section id="process" className="bg-background py-32 lg:py-48">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
          <div className="lg:sticky lg:top-32 self-start">
            <p className="eyebrow text-muted-foreground mb-8">Our Process</p>
            <h2 className="display-xl text-charcoal text-[clamp(2.2rem,4.4vw,4rem)]">
              From specification to delivery.
            </h2>
          </div>

          <ol className="border-t border-border">
            {STEPS.map(([title, desc], i) => (
              <li key={title} className="border-b border-border py-12 lg:py-16">
                <Reveal>
                  <div className="grid grid-cols-[auto_1fr] gap-10 lg:gap-16 items-baseline">
                    <span className="display-xl text-brand-orange text-4xl lg:text-6xl tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="editorial text-charcoal text-[clamp(1.4rem,2.4vw,2rem)]">{title}</h3>
                      <p className="mt-4 text-muted-foreground max-w-md leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="bg-offwhite py-32 lg:py-44">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-20 items-end">
          <Reveal>
            <p className="eyebrow text-muted-foreground mb-6">Partners</p>
            <h2 className="editorial text-charcoal text-[clamp(1.8rem,3.6vw,3rem)] max-w-2xl">
              Working alongside trusted manufacturers and operators across
              continents.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-8">
              <div className="border-t border-border pt-8">
                <div className="flex items-baseline gap-3">
                  <span className="display-xl text-charcoal text-3xl lg:text-4xl">Etth</span>
                  <span className="text-muted-foreground text-sm">— China</span>
                </div>
                <p className="mt-3 text-muted-foreground text-sm max-w-sm">
                  Strategic manufacturing and supply partnership across
                  industrial and consumer categories.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-background py-32 lg:py-48">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal>
          <p className="eyebrow text-muted-foreground mb-8">About Manacles</p>
          <h2 className="display-xl text-charcoal text-[clamp(2.2rem,4.6vw,4rem)] mb-12">
            No substitute for quality.
          </h2>
          <div className="space-y-10 max-w-lg">
            {[
              ["Mission", "To connect global manufacturers with the markets that need them — through sourcing, supply and logistics built on trust."],
              ["Vision", "A world where international supply chains are precise, transparent, and dependable."],
              ["Core Values", "Integrity. Precision. Accountability. Long-term partnership over short-term gain."],
            ].map(([h, p]) => (
              <div key={h} className="border-t border-border pt-6">
                <h3 className="text-charcoal text-lg mb-3">{h}</h3>
                <p className="text-muted-foreground leading-relaxed text-[15px]">{p}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative px-6 lg:px-12">
            <AboutMediaComposition />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contact" className="relative bg-navy-deep overflow-hidden">
      <video
        src="/media/break.mp4"
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy-deep/90 to-navy-deep" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12 py-32 lg:py-44">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow text-white/60 mb-10">Get in Touch</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display-xl text-white text-[clamp(2.4rem,6vw,5.5rem)] max-w-5xl mx-auto">
              Let's build your global supply network.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-white/70 text-sm">
              <a href="mailto:info@manaclessolutions.com" className="hover:text-white transition-colors">info@manaclessolutions.com</a>
              <span className="hidden sm:inline text-white/30">·</span>
              <a href="tel:+917998100092" className="hover:text-white transition-colors">+91 79981 00092</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <div className="mt-20 lg:mt-28 border-t border-white/15 pt-16">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-offwhite text-charcoal">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-4 gap-12 border-b border-border pb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Manacles Solutions" className="h-12 w-12 object-contain" />
              <div>
                <div className="font-display font-semibold tracking-tight">MANACLES SOLUTIONS</div>
                <div className="text-xs text-muted-foreground tracking-widest uppercase">No Substitute for Quality</div>
              </div>
            </div>
            <p className="mt-8 max-w-sm text-sm text-muted-foreground leading-relaxed">
              Global sourcing, procurement, logistics, brokerage, and
              distribution for enterprises operating across borders.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#what" className="hover:text-brand-blue transition-colors">What We Do</a></li>
              <li><a href="#industries" className="hover:text-brand-blue transition-colors">Industries</a></li>
              <li><a href="#global" className="hover:text-brand-blue transition-colors">Global Reach</a></li>
              <li><a href="#about" className="hover:text-brand-blue transition-colors">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="mailto:info@manaclessolutions.com" className="hover:text-brand-blue transition-colors">info@manaclessolutions.com</a></li>
              <li><a href="tel:+917998100092" className="hover:text-brand-blue transition-colors">+91 79981 00092</a></li>
              <li>
                <a
                  href="https://www.instagram.com/manacles_solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-blue transition-colors"
                >
                  Instagram ↗
                </a>
              </li>
              <li>Operations across Africa, Asia & EU</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Manacles Solutions. All rights reserved.</span>
          <span className="tracking-widest uppercase">Sourcing · Supply · Logistics</span>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="bg-background text-charcoal">
      <Header />
      <main>
        <Hero />
        <Statement />

        <section id="what" className="bg-offwhite py-32 lg:py-48">
          <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
            <ServicesList />
          </div>
        </section>

        <VideoBreak />

        <section id="industries" className="bg-navy-deep">
          <IndustriesScroller />
        </section>

        <GlobalCoverage />
        <Process />
        <Partners />
        <About />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
