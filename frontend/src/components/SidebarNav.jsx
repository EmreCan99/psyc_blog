import { useState } from "react";
import { Calendar } from 'lucide-react';


/* -------------------------------------------------------------------------- */
/* Desktop Sticky Left-Rail Navigation                                        */
/* Shown on desktop (>= lg). Holds brand title, anchor links, and primary CTA (call to action) */
/* -------------------------------------------------------------------------- */

export default function SidebarNav() {
  return (
    <aside className="hidden lg:flex sticky top-12 flex-col gap-gutter-xl">

      {/* Brand header */}
      <div className="flex flex-col gap-gutter-xs">

        <a
          href="https://melikeciftci.com"
          className="font-headline text-headline-md text-light-on-surface hover:text-light-primary 
            transition-colors duration-state-change"
        >
          Psk. Melike Çiftçi
        </a>
        <span className="font-label text-label-sm text-light-secondary">
          Erzurum · Online
        </span>
      </div>

      {/* In-page anchor links */}
      <nav aria-label="Sayfa içi menü" className="flex flex-col gap-gutter-sm">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm py-1.5 
            font-label text-label-lg text-light-on-surface-variant hover:text-light-primary 
            transition-colors duration-state-change"
        >
          {/* indicator pill --- for later */}
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>Başlangıç</span>
        </a>
        <a
          href="#about"
          className="inline-flex items-center gap-gutter-sm py-1.5 
            font-label text-label-lg text-light-on-surface-variant hover:text-light-primary 
            transition-colors duration-state-change"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>Hakkımda</span>
        </a>
        <a
          href="#blog"
          className="inline-flex items-center gap-gutter-sm py-1.5 
            font-label text-label-lg text-light-on-surface-variant hover:text-light-primary 
            transition-colors duration-state-change"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>Yazılar</span>
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-gutter-sm py-1.5 
            font-label text-label-lg text-light-on-surface-variant hover:text-light-primary 
            transition-colors duration-state-change"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>İletişim</span>
        </a>
      </nav>

      {/* Primary sidebar CTA */}
      <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-gutter-sm rounded-full 
            bg-light-primary text-light-on-primary px-5 py-3 font-label text-label-lg 
            transition-colors duration-state-change ease-state-change 
            hover:bg-light-primary-container"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Randevu Al</span>
        </a>
        <span className="font-label text-label-sm text-light-on-surface-variant text-center">
          Yüz yüze &amp; Online (50 dk)
        </span>
      </div>
    </aside>
  );
}