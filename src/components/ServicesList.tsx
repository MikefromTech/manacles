import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Arrow } from "./Arrow";

type Service = { title: string; desc: string; video: string };

const SERVICES: Service[] = [
  { title: "Global Sourcing", desc: "Identifying and securing the right products from verified manufacturers worldwide.", video: "/media/vid1.mp4" },
  { title: "Procurement & Supplying", desc: "End-to-end procurement built around price, quality, and on-time delivery.", video: "/media/vid2.mp4" },
  { title: "Third-Party Logistics", desc: "Integrated 3PL operations across freight, warehousing, and last-mile.", video: "/media/break.mp4" },
  { title: "In-House Brokerage", desc: "Customs clearance, documentation, and cross-border compliance handled internally.", video: "/media/vid1.mp4" },
  { title: "Product Design Support", desc: "Specification, prototyping, and supplier-side engineering collaboration.", video: "/media/vid2.mp4" },
  { title: "Distribution & Delivery", desc: "Reliable distribution networks reaching commercial and industrial endpoints.", video: "/media/break.mp4" },
];

export function ServicesList() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 items-start">
      <div className="lg:sticky lg:top-32">
        <p className="eyebrow text-muted-foreground mb-8">What We Do</p>
        <h2 className="display-xl text-[clamp(2.5rem,5vw,4.75rem)] text-charcoal max-w-xl">
          Six disciplines, one continuous supply chain.
        </h2>
        <div className="mt-12 aspect-[4/3] w-full max-w-md overflow-hidden bg-muted relative">
          <AnimatePresence mode="wait">
            <motion.video
              key={active ?? -1}
              src={active !== null ? SERVICES[active].video : "/media/vid1.mp4"}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.65, 0.2, 1] }}
            />
          </AnimatePresence>
        </div>
      </div>

      <ul className="border-t border-border">
        {SERVICES.map((s, i) => (
          <li
            key={s.title}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="border-b border-border group cursor-default"
          >
            <div className="flex items-baseline justify-between gap-8 py-10 lg:py-12 transition-colors">
              <div className="flex-1">
                <div className="flex items-baseline gap-6">
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="editorial text-[clamp(1.6rem,2.6vw,2.4rem)] text-charcoal transition-transform duration-700 group-hover:translate-x-2">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-4 max-w-md text-muted-foreground text-[15px] leading-relaxed pl-12">
                  {s.desc}
                </p>
              </div>
              <Arrow className="opacity-40 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500 shrink-0" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
