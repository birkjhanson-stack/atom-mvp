import { motion, useInView } from "motion/react";
import { useRef } from "react";
import emblem from "figma:asset/527c2b9abef1976c5aac3182fb4fc204587ae694.png";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-32 px-6 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="mb-8"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 900,
                color: '#0C0C0C',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              What is ATOTA?
            </motion.h2>

            <div className="space-y-6" style={{ color: '#717182', fontSize: '1.125rem', lineHeight: 1.8 }}>
              <p>
                ATOTA is not just an NFT. It's a movement that redefines digital identity for the modern age.
              </p>
              
              <p>
                We are building an exclusive global community where membership unlocks access to culture, 
                luxury brand experiences, and the future of verified digital identity.
              </p>
              
              <p>
                In a world where authenticity is everything, ATOTA represents permanence, prestige, and 
                the power to be part of something truly timeless.
              </p>
            </div>
          </motion.div>

          {/* Right: Animated Logo Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            {/* Animated background blur */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              <div
                className="w-80 h-80 rounded-full blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(212, 175, 55, 0.4) 0%, transparent 70%)" }}
              />
            </motion.div>

            {/* Large ATOTA emblem */}
            <motion.div
              className="relative z-10 w-80 h-80"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <img 
                src={emblem} 
                alt="ATOTA Emblem" 
                className="w-full h-full object-contain opacity-20"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
