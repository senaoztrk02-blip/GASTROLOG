import React, { useState } from 'react';
import { Scrollama, Step } from 'react-scrollama';
import { motion, AnimatePresence } from 'motion/react';
import { Article, ArticleSection } from '../data/articles';
import { cn } from '../lib/utils';

interface ScrollytellingSectionProps {
  article: Article;
}

export const ScrollytellingSection: React.FC<ScrollytellingSectionProps> = ({ article }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const onStepEnter = ({ data }: { data: number }) => {
    setCurrentStepIndex(data);
  };

  return (
    <section id={article.id} className="relative min-h-screen bg-brand-bg">
      {/* Dynamic Header for active article */}
      <div className="px-6 py-32 border-b border-black/10 bg-[#EBE8E0]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-bold uppercase tracking-[4px] text-brand-accent mb-6 block"
          >
            {article.date} — {article.author}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif font-bold text-brand-ink leading-tight tracking-tighter"
          >
            {article.title}
          </motion.h1>
        </div>
      </div>

      <div className="md:flex">
        {/* Side Nav for Current Article Sections */}
      <aside className="hidden md:flex flex-col items-center justify-center w-24 border-r border-black/10 py-8 sticky top-0 h-screen">
        <div className="writing-mode-vertical rotate-180 text-[10px] font-bold tracking-[0.2em] opacity-40 mb-10 text-brand-ink">
          KAYDIRIN
        </div>
        <div className="flex flex-col gap-3">
          {article.sections.map((_, idx) => (
            <div 
              key={idx}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                currentStepIndex === idx ? "bg-brand-accent scale-150" : "bg-black/10"
              )}
            />
          ))}
        </div>
        <div className="mt-10 font-bold text-sm text-brand-ink">
          {String(currentStepIndex + 1).padStart(2, '0')}
          <span className="opacity-30 font-light ml-1">/ {String(article.sections.length).padStart(2, '0')}</span>
        </div>
      </aside>

      <div className="flex-1 flex flex-col md:flex-row relative">
        {/* Scrolling Text Container */}
        <div className="w-full md:w-1/2 px-10 md:px-20 relative z-10 order-2 md:order-1">
          <Scrollama onStepEnter={onStepEnter} offset={0.5}>
            {article.sections.map((section, index) => (
              <Step data={index} key={section.id}>
                <div 
                  className={cn(
                    "min-h-[70vh] md:min-h-screen py-32 flex flex-col justify-center transition-all duration-700",
                    currentStepIndex === index ? "opacity-100 translate-x-0" : "opacity-10 translate-x-4 grayscale"
                  )}
                >
                   <div className="max-w-xl relative">
                      {/* Background Large Number */}
                      <span className="absolute -top-16 -right-16 text-[180px] font-serif font-bold text-brand-accent/5 pointer-events-none select-none -z-10">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="text-[11px] font-bold uppercase tracking-[2px] text-brand-accent mb-4 block">
                        GASTRONOMİ & KÜLTÜR
                      </span>
                      
                      <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-brand-ink leading-[1.1] tracking-tight">
                        {section.title}
                      </h3>
                      
                      <div className="w-12 h-1.5 bg-brand-accent mb-10" />

                      <p className="text-lg md:text-xl text-brand-muted leading-relaxed font-sans font-light">
                        {section.content}
                      </p>

                      <a href="#" className="mt-12 inline-block text-[13px] font-bold text-brand-ink border-b-2 border-brand-ink pb-1 uppercase tracking-wider hover:text-brand-accent hover:border-brand-accent transition-colors">
                        Hikayeyi Keşfet
                      </a>
                   </div>
                </div>
              </Step>
            ))}
          </Scrollama>
        </div>

        {/* Sticky Graphic Container */}
        <div className="sticky top-0 md:top-0 w-full md:w-1/2 h-[50vh] md:h-screen bg-[#EBE8E0] overflow-hidden z-0 md:z-auto order-1 md:order-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={article.sections[currentStepIndex].id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full flex items-center justify-center p-8 md:p-12"
            >
              <div className="relative h-full aspect-[9/16] overflow-hidden shadow-2xl bg-white/20 border border-black/5">
                {article.sections[currentStepIndex].image && (
                  <img
                    src={article.sections[currentStepIndex].image}
                    alt={article.sections[currentStepIndex].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                {/* Vintage paper texture overlay */}
                <div className="absolute inset-0 bg-brand-bg/5 pointer-events-none mix-blend-multiply" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  </section>
);
};
