import { motion } from 'motion/react';
import { Languages } from 'lucide-react';
import logoImage from '@/assets/logo.png';
import { useLanguage } from '../lib/LanguageContext';

export function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0a0015]/80 backdrop-blur-md border-b border-fuchsia-900/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src={logoImage} 
            alt="Kisenkyo Logo" 
            className="h-12 w-auto"
          />
        </div>

        <nav className="flex items-center gap-4 sm:gap-6">
          <a
            href="https://www.instagram.com/kisenkyo.art/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block text-gray-300 hover:text-fuchsia-400 transition-colors duration-300"
          >
            {t('portfolio')}
          </a>
          <a
            href="https://wa.me/6281222081903"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block text-fuchsia-400 hover:text-fuchsia-300 transition-colors duration-300"
          >
            {t('contact')}
          </a>
          
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
            className="flex items-center gap-2 px-3 py-2 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-sm hover:bg-fuchsia-500/20 transition-all duration-300"
            aria-label="Toggle language"
          >
            <Languages className="w-4 h-4 text-fuchsia-400" />
            <span className="text-fuchsia-400 text-sm uppercase">
              {language === 'id' ? 'EN' : 'ID'}
            </span>
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
