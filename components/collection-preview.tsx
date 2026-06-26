import Image from "next/image"

const collections = [
  {
    image: "/images/collection-1.png",
    name: "에센셜 아우터",
    season: "2026 Pre-Fall",
    description: "정제된 실루엣의 울 코트 라인",
  },
  {
    image: "/images/collection-2.png",
    name: "데일리 니트",
    season: "2026 Pre-Fall",
    description: "부드러운 캐시미어 블렌드 니트웨어",
  },
  {
    image: "/images/collection-3.png",
    name: "이브닝 테일러링",
    season: "2026 Pre-Fall",
    description: "절제된 무드의 테일러드 셋업",
  },
]

export function CollectionPreview() {
  return (
    <section id="collection" className="bg-secondary py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-accent">
              The Collection
            </p>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground lg:text-5xl">
              이번 시즌의 제안
            </h2>
          </div>
          <a
            href="#contact"
            className="text-xs uppercase tracking-[0.18em] text-foreground/70 underline-offset-8 transition-colors hover:text-foreground hover:underline"
          >
            전체 컬렉션 문의
          </a>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-3">
          {collections.map((item) => (
            <article key={item.name} className="group">
              <Image
                src={item.image}
                alt={`${item.name} 컬렉션`}
                width={1024}
                height={1024}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="block h-auto w-full"
              />
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">
                  {item.season}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-light text-foreground">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
