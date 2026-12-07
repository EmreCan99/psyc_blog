import React, { useState } from 'react';
import {
    PanelLeftClose,
    PanelLeftOpen,
    LayoutGrid,
    FileText,
    Users,
    Calendar,
    Settings,
    LogOut,
    ExternalLink,
    Plus,
    ChevronLeft,
    ChevronRight,
    Menu,
    X,
} from 'lucide-react';

/* Hardcoded sample data for UI preview */
const PATIENT_REQUESTS = [
    { name: 'Zeynep Demir', phone: '0532 418 22 10', type: 'Yüz yüze (Kadıköy)', date: '06 Ara 2026', status: 'Yeni' },
    { name: 'Mert Kaya', phone: '0541 902 14 77', type: 'Online', date: '05 Ara 2026', status: 'Yeni' },
    { name: 'Ayşe Çelik', phone: '0505 711 38 92', type: 'Yüz yüze (Kadıköy)', date: '04 Ara 2026', status: 'Arandı' },
    { name: 'Caner Aydın', phone: '0533 640 55 01', type: 'Online', date: '02 Ara 2026', status: 'Arandı' },
];

const CALENDAR_DAYS = [
    { day: null },
    { day: 1 }, { day: 2 }, { day: 3 }, { day: 4 }, { day: 5 },
    { day: 6, today: true },
    { day: 7 }, { day: 8, dot: 'primary' }, { day: 9 }, { day: 10, dot: 'primary' }, { day: 11 }, { day: 12 }, { day: 13 },
    { day: 14, dot: 'secondary' }, { day: 15 }, { day: 16 }, { day: 17, dot: 'primary' }, { day: 18 }, { day: 19 }, { day: 20 },
    { day: 21 }, { day: 22, dot: 'primary' }, { day: 23 }, { day: 24 }, { day: 25 }, { day: 26 }, { day: 27 },
];

export default function AdminPanel({ onLogout, onViewSite }) {
    // UI-only state for the slidable left menu (desktop collapse & mobile drawer)
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);






    return (
        <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased flex flex-col lg:flex-row">

            {/* ------------------------------------------------------------------ */}
            {/* Desktop Slidable Left Panel                                        */}
            {/* ------------------------------------------------------------------ */}
            <aside
                className={`hidden lg:flex shrink-0 sticky top-0 h-screen
            bg-light-surface-container-low flex-col justify-between 
            transition-all duration-surface-enter ease-surface-enter overflow-hidden ${sidebarOpen ? 'w-64 p-gutter-lg border-r border-light-outline-variant' : 'w-0 p-0 border-r-0'
                    }`}
            >
                <div className="flex flex-col gap-gutter-xl min-w-[208px]">
                    <div className="flex items-center justify-between gap-gutter-sm">
                        <div className="flex flex-col">
                            <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
                                Psk. Melike Çiftçi
                            </span>
                            <span className="font-label text-label-sm text-light-secondary">
                                Yönetici Paneli
                            </span>
                        </div>
                        <button
                            type="button"
                            aria-label="Menüyü kapat"
                            onClick={() => setSidebarOpen(false)}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-variant transition-colors duration-state-change"
                        >
                            <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
                        </button>
                    </div>

                    <nav aria-label="Yönetim menüsü" className="flex flex-col gap-gutter-xs">
                        <a
                            href="#genel"
                            className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-variant text-light-primary px-4 py-2.5 font-label text-label-lg whitespace-nowrap"
                        >
                            <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Genel Bakış</span>
                        </a>
                        <a
                            href="#blog-yonetimi"
                            className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface px-4 py-2.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                        >
                            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Blog Yazıları</span>
                        </a>
                        <a
                            href="#talepler"
                            className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface px-4 py-2.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                        >
                            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Danışan Talepleri</span>
                        </a>
                        <a
                            href="#takvim"
                            className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface px-4 py-2.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                        >
                            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Takvim</span>
                        </a>
                        <a
                            href="#ayarlar"
                            className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface px-4 py-2.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                        >
                            <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Ayarlar</span>
                        </a>
                    </nav>
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant min-w-[208px]">
                    <button
                        type="button"
                        onClick={() => onLogout()}
                        className="w-full inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-error px-4 py-2.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change"
                    >
                        <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Çıkış Yap</span>
                    </button>
                </div>
            </aside>

            {/* ------------------------------------------------------------------ */}
            {/* Mobile Slidable Drawer + Backdrop                                  */}
            {/* ------------------------------------------------------------------ */}
            {mobileDrawerOpen && (
                <div
                    onClick={() => setMobileDrawerOpen(false)}
                    className="lg:hidden fixed inset-0 z-30 bg-light-on-surface/30 transition-opacity duration-surface-enter"
                />
            )}
            <aside
                className={`lg:hidden fixed inset-y-0 left-0 z-40 w-72 bg-light-surface-container-low border-r border-light-outline-variant p-gutter-lg flex flex-col justify-between transition-transform duration-surface-enter ease-surface-enter ${mobileDrawerOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex flex-col gap-gutter-xl">
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="font-headline text-title-lg text-light-on-surface">Psk. Melike Çiftçi</span>
                            <span className="font-label text-label-sm text-light-secondary">Yönetici Paneli</span>
                        </div>
                        <button
                            type="button"
                            aria-label="Menüyü kapat"
                            onClick={() => setMobileDrawerOpen(false)}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface"
                        >
                            <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                    </div>

                    <nav aria-label="Mobil yönetim menüsü" className="flex flex-col gap-gutter-xs">
                        <a href="#genel" onClick={() => setMobileDrawerOpen(false)} className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-variant text-light-primary px-4 py-2.5 font-label text-label-lg">
                            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                            <span>Genel Bakış</span>
                        </a>
                        <a href="#blog-yonetimi" onClick={() => setMobileDrawerOpen(false)} className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant px-4 py-2.5 font-label text-label-lg">
                            <FileText className="w-4 h-4" aria-hidden="true" />
                            <span>Blog Yazıları</span>
                        </a>
                        <a href="#talepler" onClick={() => setMobileDrawerOpen(false)} className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant px-4 py-2.5 font-label text-label-lg">
                            <Users className="w-4 h-4" aria-hidden="true" />
                            <span>Danışan Talepleri</span>
                        </a>
                        <a href="#takvim" onClick={() => setMobileDrawerOpen(false)} className="inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant px-4 py-2.5 font-label text-label-lg">
                            <Calendar className="w-4 h-4" aria-hidden="true" />
                            <span>Takvim</span>
                        </a>
                    </nav>
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant">
                    <button
                        type="button"
                        onClick={onLogout}
                        className="w-full inline-flex items-center gap-gutter-sm rounded-full text-light-on-surface-variant px-4 py-2.5 font-label text-label-lg"
                    >
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                        <span>Çıkış Yap</span>
                    </button>
                </div>
            </aside>

            {/* ------------------------------------------------------------------ */}
            {/* Main Content Workspace                                             */}
            {/* ------------------------------------------------------------------ */}
            <div className="flex-1 min-w-0 flex flex-col">
                {/* Top Bar */}
                <header className="sticky top-0 z-20 bg-light-surface border-b border-light-outline-variant px-page-margin lg:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm lg:gap-gutter-md">
                        {/* Mobile drawer trigger */}
                        <button
                            type="button"
                            aria-label="Menüyü aç"
                            onClick={() => setMobileDrawerOpen(true)}
                            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface"
                        >
                            <Menu className="w-5 h-5" aria-hidden="true" />
                        </button>

                        {/* Desktop reopen trigger (shown when sidebar is collapsed) */}
                        {!sidebarOpen && (
                            <button
                                type="button"
                                aria-label="Menüyü aç"
                                onClick={() => setSidebarOpen(true)}
                                className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-variant transition-colors duration-state-change"
                            >
                                <PanelLeftOpen className="w-5 h-5" aria-hidden="true" />
                            </button>
                        )}

                        <h1 className="font-headline text-title-lg lg:text-headline-md text-light-on-surface">
                            Genel Bakış
                        </h1>
                    </div>

                    <div className="flex items-center gap-gutter-sm">
                        <a
                            href="https://melikeciftci.com" target="_blank" rel="noopener noreferrer"
                            className="hidden sm:inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant px-4 py-2 font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
                        >
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            Siteye Git
                        </a>

                        <a
                            href="#blog-yonetimi"
                            className="inline-flex items-center justify-center gap-gutter-xs lg:gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-4 lg:px-5 py-2 lg:py-2.5 font-label text-label-lg whitespace-nowrap transition-colors duration-state-change hover:bg-light-primary-container"
                        >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            <span>Yeni Yazı</span>
                        </a>
                    </div>
                </header>

                {/* Main Grid */}
                <main id="genel" className="px-page-margin lg:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-gutter-xl items-start">
                        {/* 1. Blog Post Editor */}
                        <section id="blog-yonetimi" className="rounded-xl bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                                <div className="flex flex-col gap-gutter-xs">
                                    <span className="font-label text-label-sm text-light-secondary">Blog Yönetimi</span>
                                    <h2 className="font-headline text-headline-md text-light-on-surface">Yazı Düzenle</h2>
                                </div>

                                <select
                                    aria-label="Düzenlenecek yazıyı seçin"
                                    className="rounded-sm lg:rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2 font-label text-label-lg text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                                >
                                    <option value="new">+ Yeni Yazı Oluştur</option>
                                    <option value="1">Sınır Koymak Neden Suçluluk Hissettirir?</option>
                                    <option value="2">Belirsizlikle Başa Çıkmak ve Kontrol İhtiyacı</option>
                                </select>
                            </div>

                            <form className="flex flex-col gap-gutter-md">
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-gutter-md">
                                    <label className="flex flex-col gap-gutter-xs">
                                        <span className="font-label text-label-lg text-light-on-surface">Başlık</span>
                                        <input
                                            type="text"
                                            placeholder="Örn. Duygusal Yorgunlukla Baş Etmek"
                                            className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                                        />
                                    </label>

                                    <label className="flex flex-col gap-gutter-xs">
                                        <span className="font-label text-label-lg text-light-on-surface">Kategori</span>
                                        <select className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">
                                            <option>Sınırlar</option>
                                            <option>Kaygı</option>
                                            <option>İlişkiler</option>
                                            <option>Terapi Süreci</option>
                                        </select>
                                    </label>
                                </div>

                                <label className="flex flex-col gap-gutter-xs">
                                    <span className="font-label text-label-lg text-light-on-surface">İçerik</span>
                                    <textarea
                                        rows="5"
                                        placeholder="Yazı metnini buraya yazın..."
                                        className="w-full rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                                    />
                                </label>

                                <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-gutter-sm">
                                    <button
                                        type="button"
                                        className="rounded-full bg-light-surface-variant text-light-on-surface-variant px-5 py-2.5 font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change"
                                    >
                                        Taslak Kaydet
                                    </button>
                                    <button
                                        type="button"
                                        className="rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                                    >
                                        Yayınla
                                    </button>
                                </div>
                            </form>
                        </section>

                        {/* 2. Minimal Calendar */}
                        <section id="takvim" className="rounded-xl bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
                            <header className="flex items-center justify-between gap-gutter-sm">
                                <div className="flex flex-col">
                                    <span className="font-label text-label-sm text-light-secondary">Takvim</span>
                                    <h2 className="font-headline text-title-lg text-light-on-surface">Aralık 2026</h2>
                                </div>
                                <div className="flex items-center gap-gutter-xs">
                                    <button
                                        type="button"
                                        aria-label="Önceki ay"
                                        className="w-8 h-8 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-variant"
                                    >
                                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Sonraki ay"
                                        className="w-8 h-8 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-variant"
                                    >
                                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                                    </button>
                                </div>
                            </header>

                            <div className="grid grid-cols-7 gap-1 text-center">
                                {['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'].map((d) => (
                                    <span key={d} className="font-label text-label-sm text-light-on-surface-variant py-1">
                                        {d}
                                    </span>
                                ))}

                                {CALENDAR_DAYS.map((item, idx) =>
                                    item.day === null ? (
                                        <span key={`empty-${idx}`} />
                                    ) : item.today ? (
                                        <span
                                            key={item.day}
                                            className="w-8 h-8 mx-auto rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-lg tabular-nums"
                                        >
                                            {item.day}
                                        </span>
                                    ) : (
                                        <span
                                            key={item.day}
                                            className="py-1.5 font-body text-body-md text-light-on-surface tabular-nums flex flex-col items-center"
                                        >
                                            {item.day}
                                            {item.dot && (
                                                <span
                                                    className={`w-1 h-1 rounded-full ${item.dot === 'secondary' ? 'bg-light-secondary' : 'bg-light-primary'
                                                        }`}
                                                />
                                            )}
                                        </span>
                                    )
                                )}
                            </div>
                        </section>
                    </div>

                    {/* 3. Patient Contact Requests */}
                    <section id="talepler" className="rounded-xl bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
                        <div className="flex items-center justify-between gap-gutter-md">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="font-label text-label-sm text-light-secondary">İletişim Formu</span>
                                <h2 className="font-headline text-headline-md text-light-on-surface">Danışan Talepleri</h2>
                            </div>
                            <span className="shrink-0 font-label text-label-sm rounded-full bg-light-surface-variant text-light-primary px-3 py-1">
                                4 yeni talep
                            </span>
                        </div>

                        {/* Desktop table */}
                        <div className="hidden sm:block overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-light-outline-variant text-light-on-surface-variant">
                                        <th className="py-3 pr-4 font-label text-label-sm">Ad Soyad</th>
                                        <th className="py-3 px-4 font-label text-label-sm">Telefon</th>
                                        <th className="py-3 px-4 font-label text-label-sm">Tarih</th>
                                        <th className="py-3 pl-4 font-label text-label-sm">Durum</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-light-outline-variant">
                                    {PATIENT_REQUESTS.map((req) => (
                                        <tr key={req.phone}>
                                            <td className="py-3.5 pr-4 font-body text-body-md text-light-on-surface font-medium">
                                                {req.name}
                                            </td>
                                            <td className="py-3.5 px-4 font-body text-body-md text-light-on-surface-variant tabular-nums">
                                                {req.phone}
                                            </td>
                                            <td className="py-3.5 px-4 font-body text-body-md text-light-on-surface-variant tabular-nums">
                                                {req.date}
                                            </td>
                                            <td className="py-3.5 pl-4">
                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1 font-label text-label-sm ${req.status === 'Yeni'
                                                            ? 'bg-light-surface-variant text-light-primary'
                                                            : 'bg-light-surface-container text-light-on-surface-variant'
                                                        }`}
                                                >
                                                    {req.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile stacked list */}
                        <div className="sm:hidden flex flex-col divide-y divide-light-outline-variant">
                            {PATIENT_REQUESTS.map((req) => (
                                <div key={req.phone} className="py-3 flex items-center justify-between gap-gutter-sm">
                                    <div className="flex flex-col gap-gutter-xs">
                                        <span className="font-body text-body-md font-medium text-light-on-surface">
                                            {req.name}
                                        </span>
                                        <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                                            {req.phone}
                                        </span>
                                    </div>
                                    <span
                                        className={`shrink-0 rounded-full px-3 py-1 font-label text-label-sm ${req.status === 'Yeni'
                                                ? 'bg-light-surface-variant text-light-primary'
                                                : 'bg-light-surface-container text-light-on-surface-variant'
                                            }`}
                                    >
                                        {req.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
