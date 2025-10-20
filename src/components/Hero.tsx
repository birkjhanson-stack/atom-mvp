import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import emblem from "figma:asset/527c2b9abef1976c5aac3182fb4fc204587ae694.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA]">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 60% 60%, rgba(212, 175, 55, 0.15) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 40%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto">
        {/* Logo Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-12"
        >
          <motion.div
            className="relative w-40 h-40 md:w-48 md:h-48 group cursor-pointer"
            whileHover={{ scale: 1.05, rotate: 5 }}
            animate={{
              filter: [
                "drop-shadow(0 0 20px rgba(212, 175, 55, 0.3))",
                "drop-shadow(0 0 40px rgba(212, 175, 55, 0.6))",
                "drop-shadow(0 0 20px rgba(212, 175, 55, 0.3))",
              ],
            }}
            transition={{
              filter: {
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              },
            }}
          >
            <img 
              src={emblem} 
              alt="ATOTA Emblem" 
              className="w-full h-full object-contain"
            />
          </motion.div>
        </motion.div>

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 900, lineHeight: 1.1, color: '#0C0C0C', letterSpacing: '-0.03em' }}
        >
          Identity. Lifestyle. Access.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-12 max-w-2xl mx-auto"
          style={{ fontSize: 'clamp(1.125rem, 2vw, 1.5rem)', color: '#717182', lineHeight: 1.6 }}
        >
          The next evolution of digital identity. Join an exclusive global network powered by NFT access.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(212, 175, 55, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 rounded-full text-[#0C0C0C] transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)",
              fontWeight: 500,
            }}
          >
            Mint Your ID
          </motion.button>

          <motion.a
            href="#about"
            whileHover={{ x: 5 }}
            className="px-6 py-4 transition-colors duration-300"
            style={{ color: '#717182', fontWeight: 300 }}
          >
            Learn More →
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6" style={{ color: '#D4AF37' }} />
      </motion.div>
    </section>
  );
}
