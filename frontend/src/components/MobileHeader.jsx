import { useState } from "react";
import { Menu } from 'lucide-react';


/* -------------------------------------------------------------------------- */
/* Mobile Sticky Header                                                       */
/* Shown on mobile/tablet (< lg); hidden on desktop where SidebarNav takes    */
/* over.                                                                      */
/* -------------------------------------------------------------------------- */
export default function MobileHeader() {

  return (
    <header className="lg:hidden sticky top-0 z-20 px-page-margin py-gutter-md 
        flex items-center justify-between gap-gutter-sm bg-light-surface border-b border-light-outline-variant">

      {/* Brand identity */}
      <div className="flex flex-col shrink-0">
        <a
          href="#hero"
          className="font-headline text-title-lg text-light-on-surface whitespace-nowrap"
        >
          Psk. Melike Çiftçi
        </a>
        <span className="font-label text-label-sm text-light-secondary">
            Erzurum · Online
        </span>
      </div>

      {/* Compact CTA + Menu icon */}
      <div className="flex items-center gap-gutter-xs shrink-0">
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full px-3.5 py-2 font-label text-label-lg whitespace-nowrap 
            bg-light-primary text-light-on-primary hover:bg-light-primary-container
            transition-colors duration-state-change ease-state-change "
        >
          Randevu Al
        </a>
        <button
          type="button"
          aria-label="Menüyü aç"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full 
            bg-light-surface-container text-light-on-surface hover:bg-light-surface-variant
            transition-colors duration-state-change ease-state-change"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}