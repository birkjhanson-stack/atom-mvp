import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function JoinSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section className="relative py-40 px-6 overflow-hidden" style={{ background: '#0C0C0C' }} ref={ref}>
      {/* Animated gradient overlay */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 30% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)",
            "radial-gradient(circle at 70% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)",
            "radial-gradient(circle at 30% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 900,
            color: '#FAFAFA',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          Become part of something timeless.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
          style={{
            fontSize: '1.25rem',
            color: 'rgba(250, 250, 250, 0.7)',
            lineHeight: 1.6,
          }}
        >
          Join the waitlist for early access to ATOTA membership
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 60px rgba(212, 175, 55, 0.4)",
            }}
            whileTap={{ scale: 0.98 }}
            className="px-12 py-5 rounded-full transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)",
              color: '#0C0C0C',
              fontWeight: 500,
              fontSize: '1.125rem',
            }}
          >
            Join the Waitlist
          </motion.button>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full"
          style={{ background: '#D4AF37' }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 0,
          }}
        />
        
        <motion.div
          className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full"
          style={{ background: '#D4AF37' }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 1,
          }}
        />

        <motion.div
          className="absolute bottom-1/3 left-1/3 w-1 h-1 rounded-full"
          style={{ background: '#D4AF37' }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 2,
          }}
        />
      </div>
    </section>
  );
}
