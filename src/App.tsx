import { LanguageProvider } from './lib/LanguageContext';
import { useLanguage } from './lib/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { InstagramFeed } from './components/InstagramFeed';
import { FinalCTA } from './components/FinalCTA';
import liveryImage1 from '@/assets/KaorukoWaguri-1.jpg';
import liveryImage2 from '@/assets/KaorukoWaguri-2.jpg';
import liveryImage3 from '@/assets/KaorukoWaguri-3.jpg';
import liveryImage4 from '@/assets/TsurugiKenzaki-1.jpg';
import liveryImage5 from '@/assets/TsurugiKenzaki-2.jpg';
import liveryImage6 from '@/assets/TsurugiKenzaki-3.jpg';
import liveryImage7 from '@/assets/IchikaNakano-1.jpg';
import liveryImage8 from '@/assets/IchikaNakano-2.jpg';
import liveryImage9 from '@/assets/IchikaNakano-3.jpg';
import liveryImage10 from '@/assets/TsukatsukiRio-1.webp';
import liveryImage11 from '@/assets/TsukatsukiRio-2.webp';
import liveryImage12 from '@/assets/TsukatsukiRio-3.webp';
import liveryImage13 from '@/assets/Noctis-1.jpg';
import liveryImage14 from '@/assets/Noctis-2.jpg';
import liveryImage15 from '@/assets/Noctis-3.jpg';
import liveryImage16 from '@/assets/PinkBaseBlueTribalS14-1.webp';
import liveryImage17 from '@/assets/PinkBaseBlueTribalS14-2.webp';
import liveryImage18 from '@/assets/PinkBaseBlueTribalS14-3.jpg';

// All livery images for slideshow
const heroSlides = [
  liveryImage1,
  liveryImage2,
  liveryImage3,
  liveryImage4,
  liveryImage5,
  liveryImage6,
  liveryImage7,
  liveryImage8,
  liveryImage9,
  liveryImage10,
  liveryImage11,
  liveryImage12,
  liveryImage13,
  liveryImage14,
  liveryImage15,
  liveryImage16,
  liveryImage17,
  liveryImage18,
];

// Portfolio showcase images
const portfolioImages = [
  liveryImage1,
  liveryImage2,
  liveryImage3,
  liveryImage4,
  liveryImage5,
  liveryImage6,
  liveryImage7,
  liveryImage8,
  liveryImage9,
  liveryImage10,
  liveryImage11,
  liveryImage12,
  liveryImage13,
  liveryImage14,
  liveryImage15,
  liveryImage16,
  liveryImage17,
  liveryImage18,
];

function AppContent() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-[#0a0015]">
      <Header />
      <main>
        <Hero slides={heroSlides} />
        <About />
        <Testimonials images={portfolioImages} />
        <InstagramFeed />
        <FinalCTA />
      </main>
      
      {/* Footer */}
      <footer className="bg-[#1a0a2e] border-t border-fuchsia-900/20 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            {t('footerText')}
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <a
              href="https://www.instagram.com/kisenkyo.art/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors duration-300"
            >
              {t('instagram')}
            </a>
            <a
              href="https://wa.me/6281222081903"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors duration-300"
            >
              {t('whatsapp')}
            </a>
          </div>
          <br></br>
          <div className="mt-6 pt-6">
            <p className="text-gray-500 text-sm">
              Website made by{' '}
              <a
                href="https://github.com/Razanius12"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors duration-300"
              >
                Razanius12
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
