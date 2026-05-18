import React from 'react';
import { Menu, Newspaper } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onHomeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onHomeClick }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-bg/90 backdrop-blur-md border-b border-black/10 px-10 py-6 flex items-center justify-between">
      <div onClick={onHomeClick} className="cursor-pointer">
        <span className="font-serif font-bold text-2xl tracking-tight text-brand-ink uppercase">
          GASTROLOG
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-[12px] font-semibold uppercase tracking-widest">
        <a href="#ogrenci-sofrasi" className="text-brand-ink hover:text-brand-accent transition-colors">Hikayeler</a>
        <a href="#glutensiz-yasam" className="text-brand-ink hover:text-brand-accent transition-colors">Hakkımızda</a>
        <a href="#annem-mi-daha-iyi" className="text-brand-ink hover:text-brand-accent transition-colors">Arşiv</a>
        <span className="text-brand-accent cursor-pointer">İletişim</span>
      </div>

      <button className="p-2 hover:bg-black/5 rounded-full transition-colors md:hidden">
        <Menu size={20} />
      </button>
    </nav>
  );
};
