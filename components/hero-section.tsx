import Image from "next/image"

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative grid min-h-screen grid-cols-1 lg:grid-cols-2"
    >
      {/* Text column */}
      <div className="order-2 flex flex-col justify-center px-6 pb-16 pt-10 lg:order-1 lg:px-12 lg:py-24 xl:px-20">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-muted-foreground">
          Est. 2014 — Seoul
        </p>
        <h1 className="text-balance font-serif text-5xl font-light leading-[1.05] text-foreground sm:text-6xl xl:text-7xl">
          시간을 입다,
          <br />
          본질에 머무르다
        </h1>
        <p className="mt-8 max-w-md text-pretty leading-relaxed text-muted-foreground">
          유행을 좇지 않는 절제된 디자인과 정직한 소재. 메종 엘랑은 오래 곁에 두고
          싶은 옷을 만듭니다.
        </p>
        <div className="mt-10">
          <a
            href="#collection"
            className="inline-flex items-center gap-3 border border-foreground/30 px-8 py-4 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            컬렉션 보기
          </a>
        </div>
      </div>

      {/* Image column */}
      <div className="relative order-1 min-h-[60vh] lg:order-2 lg:min-h-screen">
        <Image
          src="/images/hero.png"
          alt="메종 엘랑의 미니멀 럭셔리 컬렉션을 착용한 모델"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top"
        />
      </div>
    </section>
  )
}
