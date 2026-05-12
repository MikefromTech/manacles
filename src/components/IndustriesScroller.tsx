import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Industry = { name: string; tag: string; media: { type: "video" | "image"; src: string } };

const INDUSTRIES: Industry[] = [
  { name: "Manufacturing", tag: "Industrial inputs & components", media: { type: "video", src: "/media/vid1.mp4" } },
  { name: "Mining", tag: "Heavy materials & equipment", media: { type: "video", src: "/media/mining.mp4" } },
  { name: "Pharmaceutical & Cosmetics", tag: "Regulated supply chains", media: { type: "video", src: "/media/pharmacy.mp4" } },
  { name: "Agriculture", tag: "Bulk produce & inputs", media: { type: "video", src: "/media/agri.mp4" } },
  { name: "Power & Energy", tag: "Project equipment", media: { type: "video", src: "/media/break.mp4" } },
  { name: "Logistics & Transportation", tag: "Carrier & fleet networks", media: { type: "video", src: "/media/vid2.mp4" } },
  { name: "Textiles", tag: "Apparel & fabric supply", media: { type: "video", src: "/media/textiles.mp4" } },
];

export function IndustriesScroller() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        });
      },
      { threshold: 0.6 }
    );
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-0 relative">
      {/* Sticky Media */}
      <div className="hidden lg:block">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.video
              key={active}
              src={INDUSTRIES[active].media.src}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.2, 0.65, 0.2, 1] }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/40 to-transparent" />
        </div>
      </div>

      {/* Scroll list */}
      <div className="px-6 lg:px-16 py-24 lg:py-40">
        <p className="eyebrow text-white/50 mb-10">Industries</p>
        <h2 className="display-xl text-[clamp(2.4rem,5vw,4.5rem)] text-white max-w-md mb-20">
          Trusted across sectors that move the world.
        </h2>

        <div className="space-y-32 lg:space-y-44">
          {INDUSTRIES.map((ind, i) => (
            <div
              key={ind.name}
              data-idx={i}
              ref={(el) => { refs.current[i] = el; }}
              className="lg:min-h-[40vh]"
            >
              <p className="text-xs text-white/40 tabular-nums mb-4">
                {String(i + 1).padStart(2, "0")} / {String(INDUSTRIES.length).padStart(2, "0")}
              </p>
              <h3 className="editorial text-[clamp(2rem,4vw,3.5rem)] text-white">
                {ind.name}
              </h3>
              <p className="mt-4 text-white/60 max-w-sm">{ind.tag}</p>

              {/* Mobile media */}
              <div className="lg:hidden mt-8 aspect-[4/3] overflow-hidden">
                <video
                  src={ind.media.src}
                  autoPlay muted loop playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
