"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";


function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);

  const titles = useMemo(
    () => ["Simplified.", "Smarter.", "Humanized.", "Redefined.", "Streamlined."],
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="w-full">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-8 py-20 lg:py-40">
          
          {/* Top Button */}
          <button className="flex items-center gap-2 rounded-full border border-luminous/40 bg-midnight px-4 py-2 font-mono text-sm text-clarity shadow-[0_0_20px_rgba(0,200,224,0.12)] transition-all duration-300 hover:border-luminous hover:shadow-[0_0_30px_rgba(0,200,224,0.3)] cursor-pointer">
  Helping Hospitals with Human-Centered AI
  <MoveRight className="w-4 h-4" />
</button>

          {/* Hero Content */}
          <div className="flex flex-col items-center gap-6">
            
            {/* Heading */}
            <h1 className="max-w-3xl text-center text-5xl font-display tracking-tight md:text-7xl">
              
              <span className="block text-steel font-semibold">
                Surgery.
              </span>

              {/* Animated Word */}
              <div className="relative mt-4 flex h-[90px] items-center justify-center">
                {titles.map((title, index) => (
                  <motion.span
                    key={title}
                    className="absolute text-copper bg-clip-text font-mono "
                    initial={{ opacity: 0, y: 80 }}
                    animate={
                      titleIndex === index
                        ? {
                            opacity: 1,
                            y: 0,
                          }
                        : {
                            opacity: 0,
                            y: titleIndex > index ? -80 : 80,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 70,
                      damping: 15,
                    }}
                  >
                    {title}
                  </motion.span>
                ))}
              </div>
            </h1>

            {/* Description */}
            <p className="max-w-2xl text-center text-lg leading-relaxed tracking-tight text-muted-foreground md:text-xl">
              Managing a small business today is already tough. Avoid further
              complications by ditching outdated and tedious trade methods.
              Our goal is to streamline SMB trade, making it easier and faster
              than ever before.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row">

  {/* Secondary CTA */}
  <motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
    className="inline-flex items-center justify-center gap-2 rounded-full border border-luminous/40 bg-midnight px-6 py-3 font-mono text-sm text-clarity shadow-[0_0_20px_rgba(0,200,224,0.12)] transition-all duration-300 hover:border-luminous hover:shadow-[0_0_30px_rgba(0,200,224,0.3)] cursor-pointer"
  >
    Jump on a call
    <PhoneCall className="h-4 w-4" />
  </motion.button>

  {/* Primary CTA */}
  <motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
    className="inline-flex items-center justify-center gap-2 rounded-full border border-copper/30 bg-copper px-6 py-3 font-mono text-sm text-clarity shadow-[0_0_25px_rgba(196,123,63,0.18)] transition-all duration-300 hover:bg-[#d08950] hover:shadow-[0_0_35px_rgba(196,123,63,0.35)] cursor-pointer"
  >
    Get Started
    <MoveRight className="h-4 w-4" />
  </motion.button>

</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;