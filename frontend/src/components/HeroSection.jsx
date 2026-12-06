import { useState } from "react";

import {Calendar, MessageCircle} from "lucide-react"

/* -------------------------------------------------------------------------- */
/* Hero Section                                                               */
/* Asymmetric split on desktop (text left, portrait right); stacked on mobile */
/* -------------------------------------------------------------------------- */
export default function HeroSection() {

const message = encodeURIComponent("Merhaba, randevu hakkında bilgi almak istiyorum.");
const waHref = `https://wa.me/393453528962?text=${message}`;


  return (
    <section
      id="hero"
      className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-gutter-lg lg:gap-gutter-xl items-center"
    >
      {/* Portrait: first on mobile, right column on desktop */}
      <div className="order-first lg:order-last rounded-xl overflow-hidden bg-light-surface-container-low">
        <img
          src="/melike_portrait.jpg"
          alt="Psk. Melike Çiftçi, Erzurum terapi ofisinde"
          className="w-full h-64 lg:h-80 object-cover object-top"
        />
      </div>

      {/* Headline, short intro, and primary/secondary actions */}
      <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <span className="font-label text-label-sm text-light-secondary">
          Kliniks Psikoterapi
        </span>

        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          Kendinize alan açtığınız yer.
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
          Erzurum &apos;daki ofisimde yüz yüze veya Türkiye&apos;nin her yerinden online
          seanslarla kaygı, ilişki döngüleri ve yaşam geçişlerinde yanınızdayım.
        </p>

        {/* Action buttons: stacked full-width on mobile, inline pills on desktop */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 lg:py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <Calendar className="w-4 h-4 lg:hidden" aria-hidden="true" />
            <span>Randevu Al</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-surface-variant text-light-on-surface-variant px-6 py-3.5 lg:py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp ile Yaz</span>
          </a>
        </div>
      </div>
    </section>
  );
}