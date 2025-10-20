import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Key, Sparkles, Crown } from "lucide-react";

const cards = [
  {
    icon: Key,
    title: "Identity",
    description: "Unlock private profiles & virtual ID. Your digital identity verified on the blockchain, permanent and prestigious.",
  },
  {
    icon: Sparkles,
    title: "Access",
    description: "Exclusive events, brand collabs, and drops. Experience luxury partnerships and members-only opportunities.",
  },
  {
    icon: Crown,
    title: "Legacy",
    description: "Long-term ownership benefits and DAO privileges. Shape the future of ATOTA with governance rights.",
  },
];

export function Membership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-32 px-6 bg-[#FAFAFA]" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2
            className="mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 900,
              color: '#0C0C0C',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            Your NFT. Your Access Key.
          </h2>
          <p style={{ fontSize: '1.125rem', color: '#717182' }}>
            Three pillars of membership
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-3xl p-10 overflow-hidden cursor-pointer"
              style={{
                border: '1px solid rgba(12, 12, 12, 0.06)',
              }}
            >
              {/* Hover gradient effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, transparent 100%)",
                }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  className="mb-6 inline-flex p-4 rounded-2xl"
                  style={{ background: 'rgba(212, 175, 55, 0.1)' }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <card.icon className="w-8 h-8" style={{ color: '#D4AF37' }} />
                </motion.div>

                {/* Title */}
                <h3
                  className="mb-4"
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 900,
                    color: '#0C0C0C',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p style={{ fontSize: '1rem', color: '#717182', lineHeight: 1.7 }}>
                  {card.description}
                </p>
              </div>

              {/* Decorative bottom line */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#D4AF37] to-transparent"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
