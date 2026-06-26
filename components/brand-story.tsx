import Image from "next/image"

const stats = [
  { value: "2014", label: "브랜드 설립" },
  { value: "100%", label: "천연 소재 사용" },
  { value: "12", label: "전국 매장" },
]

export function BrandStory() {
  return (
    <section id="story" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
          <div className="relative aspect-[4/5] w-full">
            <Image
              src="/images/story.png"
              alt="메종 엘랑 아틀리에에서 원단을 다루는 장인의 손"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-accent">
              Our Story
            </p>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground lg:text-5xl">
              한 벌의 옷에 담는
              <br />
              조용한 완성도
            </h2>
            <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
              <p>
                메종 엘랑은 &lsquo;덜어내는 것&rsquo;에서 아름다움을 찾습니다. 화려한 장식
                대신 정확한 재단과 균형 잡힌 실루엣으로, 입는 사람의 본연을 가장
                돋보이게 합니다.
              </p>
              <p>
                서울의 작은 아틀리에에서 시작된 우리는 지금도 모든 컬렉션을
                숙련된 장인의 손길로 마무리합니다. 좋은 옷은 빠르게 만들어지지
                않는다고 믿기 때문입니다.
              </p>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-serif text-4xl font-light text-foreground">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
