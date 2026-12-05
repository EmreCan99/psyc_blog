import { MapPin, Phone, Mail } from "lucide-react"


/* -------------------------------------------------------------------------- */
/* Contact & Session Request Section                                          */
/* Soft lavender tonal block combining direct contact info and booking form   */
/* -------------------------------------------------------------------------- */
export default function ContactSection() {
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
              xxx - Erzurum - xxx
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
              href="mailto:melike@pskmelikeçiftçi.com.tr"
              className="font-body text-body-md text-light-on-surface hover:text-light-primary"
            >
              Melike@pskMelikeçiftçi.com.tr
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
              Yüz yüze ( Erzurum)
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