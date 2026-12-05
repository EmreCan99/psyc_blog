import { useState } from "react";
import { Menu } from 'lucide-react';


/* -------------------------------------------------------------------------- */
/* Mobile Sticky Header                                                       */
/* Shown on mobile/tablet (< lg); hidden on desktop where SidebarNav takes    */
/* over.                                                                      */
/* -------------------------------------------------------------------------- */
export default function MobileHeader() {

  return (
    <header className="lg:hidden sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
      {/* Brand identity */}
      <div className="flex flex-col shrink-0">
        <a
          href="#giris"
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
          href="#iletisim"
          className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-3.5 py-2 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"
        >
          Randevu Al
        </a>
        <button
          type="button"
          aria-label="Menüyü aç"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}