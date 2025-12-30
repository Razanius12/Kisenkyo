import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';

export function FinalCTA() {
  const { t } = useLanguage();
  
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#0a0015] to-[#1a0a2e]" />
      
      {/* Angular accent shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-fuchsia-500/5 to-transparent clip-path-polygon" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-tr from-fuchsia-500/5 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-white mb-6"
        >
          {t('finalCtaHeading')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto"
        >
          {t('finalCtaSubtext')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="https://wa.me/6281222081903"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-fuchsia-500 text-white rounded-sm hover:bg-fuchsia-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(232,121,249,0.5)]"
          >
            {t('contactWhatsApp')}
          </a>
          <a
            href="https://www.instagram.com/kisenkyo.art/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-transparent text-white border-2 border-white rounded-sm hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            {t('viewInstagram')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
