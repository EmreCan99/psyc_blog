import React from "react";
import { MapPin, Video } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Bio Preview Section                                                        */
/* Flat tonal block (no shadow) with credentials & in-person/online summary   */
/* -------------------------------------------------------------------------- */
export default function BioSection() {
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
              Yüz Yüze ·  Erzurum
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Cadde üzerinde sessiz, ulaşımı kolay ofis.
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
