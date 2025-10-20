import { motion } from "motion/react";
import { Twitter, MessageCircle, Instagram } from "lucide-react";
import emblem from "figma:asset/527c2b9abef1976c5aac3182fb4fc204587ae694.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: MessageCircle, label: "Discord", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
  ];

  return (
    <footer className="py-12 px-6 border-t" style={{ background: '#FAFAFA', borderColor: 'rgba(12, 12, 12, 0.06)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <img 
              src={emblem} 
              alt="ATOTA" 
              className="w-12 h-12 object-contain"
            />
            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0C0C0C', letterSpacing: '0.05em' }}>
              ATOTA
            </span>
          </motion.div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="group"
                aria-label={social.label}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: 'rgba(12, 12, 12, 0.04)',
                  }}
                >
                  <social.icon
                    className="w-5 h-5 transition-colors duration-300"
                    style={{ color: '#717182' }}
                  />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p style={{ fontSize: '0.875rem', color: '#717182' }}>
            © {currentYear} ATOTA. All rights reserved.
          </p>
        </div>
      </div>

      {/* Add hover effect style for social icons */}
      <style>{`
        .group:hover div {
          background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%) !important;
        }
        .group:hover svg {
          color: #0C0C0C !important;
        }
      `}</style>
    </footer>
  );
}
