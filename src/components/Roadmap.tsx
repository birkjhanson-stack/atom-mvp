import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Rocket, User, Gem, Users, Handshake } from "lucide-react";

const milestones = [
  {
    icon: Rocket,
    title: "Launch",
    description: "Platform genesis and community formation",
    quarter: "Q1 2025",
  },
  {
    icon: User,
    title: "Member Portal",
    description: "Exclusive dashboard and identity verification",
    quarter: "Q2 2025",
  },
  {
    icon: Gem,
    title: "NFT Mint",
    description: "Official ATOTA membership collection drop",
    quarter: "Q2 2025",
  },
  {
    icon: Users,
    title: "DAO",
    description: "Decentralized governance and member voting",
    quarter: "Q3 2025",
  },
  {
    icon: Handshake,
    title: "Luxury Collabs",
    description: "Partnerships with premium global brands",
    quarter: "Q4 2025",
  },
];

export function Roadmap() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-32 px-6 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto">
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
            The Journey Ahead
          </h2>
          <p style={{ fontSize: '1.125rem', color: '#717182' }}>
            Our roadmap to redefining digital identity
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/30 to-transparent" />

          {/* Milestones */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-row`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? "md:pr-16" : "md:pl-16"} pl-16 md:pl-0`}>
                    <div
                      className={`${isEven ? "md:text-right" : "md:text-left"} text-left`}
                    >
                      <span
                        className="inline-block mb-2 px-4 py-1 rounded-full"
                        style={{
                          background: 'rgba(212, 175, 55, 0.1)',
                          color: '#D4AF37',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                        }}
                      >
                        {milestone.quarter}
                      </span>
                      
                      <h3
                        className="mb-2"
                        style={{
                          fontSize: '1.75rem',
                          fontWeight: 900,
                          color: '#0C0C0C',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {milestone.title}
                      </h3>
                      
                      <p style={{ fontSize: '1rem', color: '#717182', lineHeight: 1.7 }}>
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Icon - centered */}
                  <motion.div
                    className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full flex items-center justify-center z-10"
                    style={{
                      background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)',
                      boxShadow: '0 4px 20px rgba(212, 175, 55, 0.3)',
                    }}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <milestone.icon className="w-7 h-7" style={{ color: '#0C0C0C' }} />
                  </motion.div>

                  {/* Spacer for opposite side on desktop */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
