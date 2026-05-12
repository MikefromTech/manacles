import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about.jpg";
import g1 from "@/assets/about/g1.jpeg";
import g2 from "@/assets/about/g2.jpeg";
import g3 from "@/assets/about/g3.jpeg";
import g4 from "@/assets/about/g4.jpeg";
import g5 from "@/assets/about/g5.jpeg";

type Floater = {
  src: string;
  alt: string;
  // position relative to the composition box
  style: React.CSSProperties;
  parallax: number; // px range
  delay?: number;
};

const FLOATERS: Floater[] = [
  {
    src: g2,
    alt: "Leadership at international trade exhibition",
    style: { top: "-6%", left: "-14%", width: "38%" },
    parallax: 60,
  },
  {
    src: g3,
    alt: "Agricultural machinery sourcing partnership",
    style: { top: "18%", right: "-18%", width: "44%" },
    parallax: -80,
    delay: 0.1,
  },
  {
    src: g4,
    alt: "Industrial manufacturing facility",
    style: { bottom: "8%", left: "-20%", width: "40%" },
    parallax: -50,
    delay: 0.2,
  },
  {
    src: g1,
    alt: "Heavy equipment cargo operations",
    style: { bottom: "-10%", right: "-10%", width: "36%" },
    parallax: 70,
    delay: 0.15,
  },
  {
    src: g5,
    alt: "Supplier verification on the ground",
    style: { top: "44%", left: "-28%", width: "26%" },
    parallax: 35,
    delay: 0.25,
  },
];

export function AboutMediaComposition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={ref} className="relative">
      {/* Anchor image */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.1, ease: [0.2, 0.65, 0.2, 1] }}
        className="aspect-[4/5] overflow-hidden relative shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]"
      >
        <img
          src={aboutImg}
          alt="Manacles Solutions global operations"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>

      {/* Floating editorial frames */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {FLOATERS.map((f, i) => (
          <Floater key={i} progress={scrollYProgress} {...f} />
        ))}
      </div>

      {/* Mobile: simple stacked editorial strip */}
      <div className="md:hidden mt-6 grid grid-cols-3 gap-2">
        {[g2, g3, g4, g1, g5].slice(0, 3).map((src, i) => (
          <div key={i} className="aspect-square overflow-hidden border border-border">
            <img src={src} alt="" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Floater({
  src,
  alt,
  style,
  parallax,
  delay = 0,
  progress,
}: Floater & { progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const y = useTransform(progress, [0, 1], [parallax, -parallax]);
  return (
    <motion.div
      className="absolute pointer-events-auto group"
      style={{ ...style, y }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.2, delay, ease: [0.2, 0.65, 0.2, 1] }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7 + Math.random() * 3, repeat: Infinity, ease: "easeInOut", delay }}
        className="relative overflow-hidden border border-white/70 bg-white p-1.5 shadow-[0_25px_60px_-25px_rgba(15,23,42,0.45)]"
      >
        <div className="overflow-hidden">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="block w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-[1200ms] ease-out scale-[1.02] group-hover:scale-100"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
