import { ArrowRight, ArrowUpRight } from "lucide-react"

/* -------------------------------------------------------------------------- */
/* Blog Section                                                               */
/* Two featured essays in flat tonal rows with subtle hover background shift  */
/* -------------------------------------------------------------------------- */


export default function BlogSection(props) {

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



  return (
    <section id="blog" className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
      {/* Section header */}
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-secondary">Blog</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Son Yazılar
          </h2>
        </div>

        <button
          onClick={() => props.setWhichPage("blogPage")}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
        >
          <span>Tüm yazılar</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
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