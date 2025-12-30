import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';

export function About() {
  const { t } = useLanguage();
  
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#1a0a2e]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white mb-6">
            {t('aboutHeading')}
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            {t('aboutText1')}
          </p>
          <p className="text-fuchsia-400">
            {t('aboutText2')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
