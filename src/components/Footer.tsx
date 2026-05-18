import React from 'react';
import { Twitter, Youtube, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-ink text-white px-10 py-10 flex items-center justify-between border-t border-black/10 selection:bg-brand-accent selection:text-white">
      <div className="text-[10px] letter-spacing-[1px] font-semibold uppercase tracking-widest opacity-80">
        &copy; 2026 GASTROLOG
      </div>
      <div className="text-[10px] letter-spacing-[1px] font-semibold uppercase tracking-widest opacity-80">
        TÜRKİYE'NİN DİJİTAL GASTRONOMİ ARŞİVİ
      </div>
    </footer>
  );
};
