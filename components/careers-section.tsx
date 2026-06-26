import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const positions = [
  {
    title: "MD (Merchandiser)",
    team: "상품기획 · 정규직",
    location: "서울 · 본사",
    href: "/careers",
  },
  {
    title: "시니어 패턴 디자이너",
    team: "디자인 · 정규직",
    location: "서울 · 성수 아틀리에",
    href: "/careers",
  },
  {
    title: "리테일 스타일 어드바이저",
    team: "리테일 · 정규직",
    location: "서울 · 한남 플래그십",
    href: "/careers",
  },
  {
    title: "이커머스 콘텐츠 매니저",
    team: "마케팅 · 정규직",
    location: "서울 · 본사",
    href: "/careers",
  },
  {
    title: "소재 소싱 스페셜리스트",
    team: "생산 · 계약직",
    location: "서울 · 본사",
    href: "/careers",
  },
]

export function CareersSection() {
  return (
    <section id="careers" className="bg-primary py-24 text-primary-foreground lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-primary-foreground/60">
            Careers
          </p>
          <h2 className="text-balance font-serif text-4xl font-light leading-tight lg:text-5xl">
            느리지만 단단하게,
            <br />
            함께 만들어 갈 사람을 찾습니다
          </h2>
          <p className="mt-6 leading-relaxed text-primary-foreground/70">
            메종 엘랑은 디테일에 진심인 동료를 환영합니다. 우리의 철학에 공감하는
            분이라면 언제든 문을 두드려 주세요.
          </p>
          <Link
            href="/careers"
            className="mt-8 inline-flex items-center border border-primary-foreground/30 px-8 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary"
          >
            채용정보 보기
          </Link>
        </div>

        <ul className="mt-16 border-t border-primary-foreground/20">
          {positions.map((position) => (
            <li key={position.title}>
              <Link
                href={position.href}
                className="group flex flex-col gap-3 border-b border-primary-foreground/20 py-7 transition-colors hover:bg-primary-foreground/5 sm:flex-row sm:items-center sm:justify-between sm:px-2"
              >
                <span className="font-serif text-2xl font-light lg:text-3xl">
                  {position.title}
                </span>
                <span className="flex items-center gap-6">
                  <span className="text-xs uppercase tracking-[0.15em] text-primary-foreground/60">
                    {position.team}
                  </span>
                  <span className="hidden text-xs uppercase tracking-[0.15em] text-primary-foreground/60 md:inline">
                    {position.location}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
