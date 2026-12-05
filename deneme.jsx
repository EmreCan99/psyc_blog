import React from 'react';
import {
  Calendar,
  MessageCircle,
  MapPin,
  Video,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  Menu,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* Mobile Sticky Header                                                       */
/* Shown on mobile/tablet (< lg); hidden on desktop where SidebarNav takes    */
/* over.                                                                      */
/* -------------------------------------------------------------------------- */
function MobileHeader() {
  return (
    <header className="lg:hidden sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
      {/* Brand identity */}
      <div className="flex flex-col shrink-0">
        <a
          href="#giris"
          className="font-headline text-title-lg text-light-on-surface whitespace-nowrap"
        >
          Psk. Elif Yılmaz
        </a>
        <span className="font-label text-label-sm text-light-secondary">
          Kadıköy · Online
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

/* -------------------------------------------------------------------------- */
/* Desktop Sticky Left-Rail Navigation                                        */
/* Shown on desktop (>= lg). Holds brand title, anchor links, and primary CTA */
/* -------------------------------------------------------------------------- */
function SidebarNav() {
  return (
    <aside className="hidden lg:flex sticky top-12 flex-col gap-gutter-xl">
      {/* Brand header */}
      <div className="flex flex-col gap-gutter-xs">
        <a
          href="#giris"
          className="font-headline text-headline-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
        >
          Psk. Elif Yılmaz
        </a>
        <span className="font-label text-label-sm text-light-secondary">
          Kadıköy, İstanbul · Online
        </span>
      </div>

      {/* In-page anchor links */}
      <nav aria-label="Sayfa içi menü" className="flex flex-col gap-gutter-sm">
        <a
          href="#giris"
          className="inline-flex items-center gap-gutter-sm py-1.5 font-label text-label-lg text-light-primary"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-light-primary" aria-hidden="true" />
          <span>Başlangıç</span>
        </a>
        <a
          href="#hakkinda"
          className="inline-flex items-center gap-gutter-sm py-1.5 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>Hakkımda</span>
        </a>
        <a
          href="#yazilar"
          className="inline-flex items-center gap-gutter-sm py-1.5 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>Yazılar</span>
        </a>
        <a
          href="#iletisim"
          className="inline-flex items-center gap-gutter-sm py-1.5 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-transparent" aria-hidden="true" />
          <span>İletişim</span>
        </a>
      </nav>

      {/* Primary sidebar CTA */}
      <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
        <a
          href="#iletisim"
          className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-5 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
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

/* -------------------------------------------------------------------------- */
/* Hero Section                                                               */
/* Asymmetric split on desktop (text left, portrait right); stacked on mobile */
/* -------------------------------------------------------------------------- */
function HeroSection() {
  return (
    <section
      id="giris"
      className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-gutter-lg lg:gap-gutter-xl items-center"
    >
      {/* Portrait: first on mobile, right column on desktop */}
      <div className="order-first lg:order-last rounded-xl overflow-hidden bg-light-surface-container-low">
        <img
          src="/images/elif_portrait.jpg"
          alt="Psk. Elif Yılmaz, Kadıköy terapi ofisinde"
          className="w-full h-64 lg:h-80 object-cover object-top"
        />
      </div>

      {/* Headline, short intro, and primary/secondary actions */}
      <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <span className="font-label text-label-sm text-light-secondary">
          Bireysel Psikoterapi · Türkçe
        </span>

        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
          Kendinize alan açtığınız yer.
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
          Kadıköy Moda&apos;daki ofisimde yüz yüze veya Türkiye&apos;nin her yerinden online
          seanslarla kaygı, ilişki döngüleri ve yaşam geçişlerinde yanınızdayım.
        </p>

        {/* Action buttons: stacked full-width on mobile, inline pills on desktop */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm lg:gap-gutter-md pt-gutter-xs">
          <a
            href="#iletisim"
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 lg:py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <Calendar className="w-4 h-4 lg:hidden" aria-hidden="true" />
            <span>Randevu Al</span>
          </a>

          <a
            href="https://wa.me/905320000000"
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

/* -------------------------------------------------------------------------- */
/* Bio Preview Section                                                        */
/* Flat tonal block (no shadow) with credentials & in-person/online summary   */
/* -------------------------------------------------------------------------- */
function BioSection() {
  return (
    <section
      id="hakkinda"
      className="rounded-xl bg-light-surface-container-low p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
        <span className="font-label text-label-sm text-light-secondary">Hakkımda</span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
          Yargısız, bilimsel ve size özel bir terapi süreci.
        </h2>
      </div>

      <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
        İstanbul Üniversitesi Psikoloji bölümünden mezun olduktan sonra Klinik Psikoloji yüksek
        lisansımı tamamladım. Bilişsel Davranışçı Terapi ve Şema Terapi yaklaşımlarını
        birleştirerek yetişkin danışanlarla çalışıyorum.
      </p>

      {/* Two-column modality breakdown separated by a hairline divider */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg pt-gutter-sm border-t border-light-outline-variant">
        <div className="flex items-start gap-gutter-sm">
          <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-lg text-light-on-surface">
              Yüz Yüze · Kadıköy
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Moda Caddesi üzerindeki sessiz, ulaşımı kolay ofis.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-gutter-sm">
          <Video className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-lg text-light-on-surface">
              Online Terapi
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Türkiye&apos;nin her ilinden güvenli görüntülü görüşme.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Blog Section                                                               */
/* Two featured essays in flat tonal rows with subtle hover background shift  */
/* -------------------------------------------------------------------------- */
const BLOG_POSTS = [
  {
    id: 'yazi-sinirlar',
    meta: '14 Ekim 2026 · 4 dk okuma',
    title: 'Sınır Koymak Neden Suçluluk Hissettirir?',
    excerpt:
      'Hayır diyebilmenin ilişkileri zedelemek yerine nasıl daha dürüst ve sağlıklı bağlar kurduğuna dair kısa bir bakış.',
  },
  {
    id: 'yazi-belirsizlik',
    meta: '28 Eylül 2026 · 5 dk okuma',
    title: 'Belirsizlikle Başa Çıkmak ve Kontrol İhtiyacı',
    excerpt:
      'Her şeyi öngörmeye çalışmak zihni nasıl yorar ve belirsizliğe dayanıklılık günlük yaşamda nasıl gelişir?',
  },
];

function BlogSection() {
  return (
    <section id="yazilar" className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
      {/* Section header */}
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-secondary">Blog</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Son Yazılar
          </h2>
        </div>

        <a
          href="#yazilar"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
        >
          <span>Tüm yazılar</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* Article rows */}
      <div className="flex flex-col gap-gutter-md">
        {BLOG_POSTS.map((post) => (
          <a
            key={post.id}
            href={`#${post.id}`}
            className="group rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-xs lg:gap-gutter-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container"
          >
            <header className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-sm text-light-secondary">
                {post.meta}
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change"
                aria-hidden="true"
              />
            </header>

            <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
              {post.title}
            </h3>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              {post.excerpt}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Contact & Session Request Section                                          */
/* Soft lavender tonal block combining direct contact info and booking form   */
/* -------------------------------------------------------------------------- */
function ContactSection() {
  return (
    <section
      id="iletisim"
      className="rounded-xl bg-light-surface-variant p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg lg:gap-gutter-xl items-start"
    >
      {/* Left column: intro & contact list */}
      <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-primary">
            İletişim &amp; Randevu
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            İlk adımı atın.
          </h2>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Yüz yüze veya online seans uygunluğu için formu doldurabilir ya da doğrudan WhatsApp
          üzerinden ulaşabilirsiniz.
        </p>

        <ul className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
          <li className="flex items-center gap-gutter-sm">
            <MapPin className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-body text-body-md text-light-on-surface">
              Caferağa Mah. Moda Cad. Kadıköy / İstanbul
            </span>
          </li>
          <li className="flex items-center gap-gutter-sm">
            <Phone className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <a
              href="tel:+905320000000"
              className="font-body text-body-md text-light-on-surface hover:text-light-primary tabular-nums"
            >
              0532 000 00 00
            </a>
          </li>
          <li className="flex items-center gap-gutter-sm">
            <Mail className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <a
              href="mailto:elif@pskelifyilmaz.com.tr"
              className="font-body text-body-md text-light-on-surface hover:text-light-primary"
            >
              elif@pskelifyilmaz.com.tr
            </a>
          </li>
        </ul>
      </div>

      {/* Right column: static appointment request form */}
      <form className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            Adınız Soyadınız
          </span>
          <input
            type="text"
            placeholder="Örn. Zeynep Demir"
            className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-on-surface">
            Telefon Numaranız
          </span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="absolute left-3.5 text-light-on-surface-variant pointer-events-none flex items-center"
            >
              <Phone className="w-4 h-4" />
            </span>
            <input
              type="tel"
              placeholder="05XX XXX XX XX"
              inputMode="tel"
              className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>
        </label>

        {/* Modality radio selection */}
        <div className="flex items-center gap-gutter-md">
          <label className="inline-flex items-center gap-gutter-xs cursor-pointer">
            <input
              type="radio"
              name="seans_turu"
              value="yuz_yuze"
              defaultChecked
              className="text-light-primary focus:ring-light-primary"
            />
            <span className="font-body text-body-md text-light-on-surface">
              Yüz yüze (Kadıköy)
            </span>
          </label>
          <label className="inline-flex items-center gap-gutter-xs cursor-pointer">
            <input
              type="radio"
              name="seans_turu"
              value="online"
              className="text-light-primary focus:ring-light-primary"
            />
            <span className="font-body text-body-md text-light-on-surface">Online</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 lg:py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          Randevu Talebi Gönder
        </button>
      </form>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="pt-gutter-md lg:pt-gutter-lg border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs text-light-on-surface-variant">
      <span className="font-label text-label-sm">
        © 2026 Psk. Elif Yılmaz · Tüm hakları saklıdır.
      </span>
      <span className="font-label text-label-sm">Kadıköy, İstanbul</span>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/* Root App Component                                                         */
/* -------------------------------------------------------------------------- */
export default function App() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
      <MobileHeader />

      <div className="max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-gutter-xl lg:py-12 grid grid-cols-1 lg:grid-cols-[240px_1fr] lg:gap-16 items-start">
        <SidebarNav />

        <main className="max-w-3xl flex flex-col gap-section-mobile lg:gap-section">
          <HeroSection />
          <BioSection />
          <BlogSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </div>
  );
}
