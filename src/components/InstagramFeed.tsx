import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { useEffect } from 'react';

export function InstagramFeed() {
  const { t } = useLanguage();


  useEffect(() => {
    // Load behold script only once
    const script = document.createElement("script");
    script.src = "https://w.behold.so/widget.js"; // Behold's script URL
    script.type = "module";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#1a0a2e] border-t border-fuchsia-900/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-white mb-4">
            {t('instagramFeedHeading')}
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            {t('instagramFeedSubtext')}
          </p>

          <a
            href="https://www.instagram.com/kisenkyo.art/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white rounded-sm hover:from-fuchsia-500 hover:to-pink-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(232,121,249,0.4)]"
          >
            <Instagram className="w-5 h-5" />
            {t('followOnInstagram')}
          </a>
        </motion.div>

        {/* This div is provided by Behold */}
        <motion.div
          className="w-full"
          data-behold-id="8r11b7XkcM8osWNj8p6n"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          @kisenkyo.art
        </motion.p>
      </div>
    </section>
  );
}
