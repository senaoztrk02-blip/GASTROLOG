import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { articles, Article } from './data/articles';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollytellingSection } from './components/ScrollytellingSection';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export default function App() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleBack = () => {
    setSelectedArticle(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-brand-bg min-h-screen text-brand-ink selection:bg-brand-accent selection:text-white">
      <Navbar onHomeClick={() => setSelectedArticle(null)} />

      <main className="pt-24">
        <AnimatePresence mode="wait">
          {!selectedArticle ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-6 py-12"
            >
              {/* Hero Banner for Home */}
              <div className="mb-20 text-center">
                <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter mb-6 uppercase">
                  GASTRONOMİ <span className="italic font-normal text-brand-accent">ARŞİVİ.</span>
                </h1>
                <p className="text-xl text-brand-muted max-w-2xl mx-auto font-light leading-relaxed">
                  Türkiye'nin mutfak kültüründen toplumsal gerçeklerine uzanan derinlemesine bir yolculuk.
                </p>
              </div>

              {/* News Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-4 bg-black/10 border border-black/10">
                {articles.map((article, idx) => (
                  <motion.div
                    key={article.id}
                    whileHover={{ y: -5 }}
                    onClick={() => setSelectedArticle(article)}
                    className="bg-brand-bg p-10 flex flex-col justify-between relative overflow-hidden cursor-pointer group min-h-[500px]"
                  >
                    <div className="absolute -top-4 -right-4 text-[120px] font-serif font-bold text-brand-accent/10 leading-none pointer-events-none">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    
                    <div className="relative z-10">
                      <span className="text-[11px] font-bold uppercase tracking-[2px] text-brand-accent mb-4 block">
                        Hikaye {idx + 1}
                      </span>
                      <h2 className="text-3xl font-serif font-bold mb-6 leading-tight group-hover:text-brand-accent transition-colors">
                        {article.title}
                      </h2>
                      <div className="w-12 h-1 bg-brand-accent mb-6 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                      <p className="text-brand-muted font-light leading-relaxed mb-8">
                        {article.sections[0].content.substring(0, 120)}...
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[13px] font-bold border-b-2 border-brand-ink pb-1 uppercase tracking-wider group-hover:border-brand-accent transition-colors">
                        HİKAYEYİ KEŞFET
                      </span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all text-brand-accent" />
                    </div>
                    
                    {/* Active hover border bottom hack */}
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-accent group-hover:w-full transition-all duration-700" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="relative"
            >
              {/* Back Button Overlay */}
              <button 
                onClick={handleBack}
                className="fixed bottom-10 right-10 z-[60] bg-brand-accent text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2 group"
              >
                <ArrowLeft size={20} />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold text-xs uppercase whitespace-nowrap">Geri Dön</span>
              </button>

              <ScrollytellingSection article={selectedArticle} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
