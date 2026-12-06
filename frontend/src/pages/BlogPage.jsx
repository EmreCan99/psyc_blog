import React, { useState, useEffect } from 'react';
import {
    Calendar,
    ArrowLeft,
    ArrowUpRight,
} from 'lucide-react';



export default function BlogPage(props) {


    const ALL_POSTS = [
        {
            id: 'yazi-sinirlar',
            category: 'sinirlar',
            categoryLabel: 'Sınırlar',
            date: '14 Ekim 2026',
            readTime: '4 dk okuma',
            title: 'Sınır Koymak Neden Suçluluk Hissettirir?',
            excerpt:
                'Hayır diyebilmenin ilişkileri zedelemek yerine nasıl daha dürüst ve sağlıklı bağlar kurduğuna dair kısa bir bakış.',
        },
        {
            id: 'yazi-belirsizlik',
            category: 'kaygi',
            categoryLabel: 'Kaygı',
            date: '28 Eylül 2026',
            readTime: '5 dk okuma',
            title: 'Belirsizlikle Başa Çıkmak ve Kontrol İhtiyacı',
            excerpt:
                'Her şeyi öngörmeye çalışmak zihni nasıl yorar ve belirsizliğe dayanıklılık günlük yaşamda nasıl gelişir?',
        },
        {
            id: 'yazi-ilk-seans',
            category: 'terapi',
            categoryLabel: 'Terapi Süreci',
            date: '11 Eylül 2026',
            readTime: '3 dk okuma',
            title: 'İlk Terapi Seansına Gelmeden Önce Bilmeniz Gerekenler',
            excerpt:
                'Hazırlık yapmanız gerekir mi, ilk görüşmede neler konuşulur ve süreç nasıl planlanır?',
        },
        {
            id: 'yazi-duygusal-yuk',
            category: 'iliskiler',
            categoryLabel: 'İlişkiler',
            date: '24 Ağustos 2026',
            readTime: '6 dk okuma',
            title: 'Yakın İlişkilerde Tekrarlayan Döngüleri Fark Etmek',
            excerpt:
                'Farklı kişilerle benzer hayal kırıklıkları yaşamanın ardındaki öğrenilmiş şemalar üzerine düşünceler.',
        },
        {
            id: 'yazi-uyku-kaygi',
            category: 'kaygi',
            categoryLabel: 'Kaygı',
            date: '05 Ağustos 2026',
            readTime: '4 dk okuma',
            title: 'Gece Yarısı Zihni Susturmak: Ruminasyonla Baş Etmek',
            excerpt:
                'Gün bittiğinde zihinde dönüp duran düşünceleri fark etmek ve bedeni dinlenmeye davet etmek için küçük adımlar.',
        },
    ];


    return (
        <div className="flex flex-col gap-gutter-xl">
            {/* Page Header */}
            <header className="flex flex-col gap-gutter-md">
                <button
                    type="button"
                    onClick={() => props.setWhichPage("landing")}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change w-fit"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Ana sayfaya dön</span>
                </button>

                <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">Blog</span>
                    <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                        Yazılar ve Notlar
                    </h1>
                </div>

                <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                    Psikoloji, günlük yaşam, ilişkiler ve terapi süreçleri üzerine sade ve anlaşılır okuma
                    notları.
                </p>

                {/* Topic Filter Chips --- For later */}
                {/* <div role="tablist" aria-label="Yazı kategorileri" className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    {CATEGORIES.map((cat) => {
                        const isSelected = selectedCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                role="tab"
                                aria-selected={isSelected}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-state-change ${isSelected
                                        ? 'bg-light-primary text-light-on-primary'
                                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div> */}
            </header>


            {/* Blog Posts List (Flat tonal rows, zero drop shadows) */}
            <section aria-label="Blog yazıları listesi" className="flex flex-col gap-gutter-md">
                {ALL_POSTS.map((post) => (
                    <a
                        key={post.id}
                        href={`#${post.id}`}
                        className="group rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-xs lg:gap-gutter-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container"
                    >
                        <header className="flex items-center justify-between gap-gutter-md">
                            <span className="font-label text-label-sm text-light-secondary">
                                {post.date} · {post.readTime} · {post.categoryLabel}
                            </span>
                            <ArrowUpRight
                                className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change"
                                aria-hidden="true"
                            />
                        </header>

                        <h2 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                            {post.title}
                        </h2>

                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                            {post.excerpt}
                        </p>
                    </a>
                ))}
            </section>

        </div>
    );
}