import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "채용정보 — MAISON ÉLAN",
  description:
    "메종 엘랑 MD(머천다이저) 채용 안내. 브랜드의 상품 기획과 매장 운영을 함께할 인재를 모집합니다.",
}

const qualifications = [
  "패션·의류 관련 학과 졸업 또는 동등한 실무 경력 3년 이상",
  "시즌별 상품 기획, 바잉, 판매 분석 경험 보유",
  "매장·본사 간 재고 및 발주 운영에 대한 이해",
  "데이터 기반의 판매 트렌드 분석 및 MD 회의 리포팅 가능",
  "원활한 커뮤니케이션 능력과 팀 협업에 적극적인 태도",
]

const preferred = [
  "럭셔리·컨템포러리 브랜드 MD 경력",
  "영문 커뮤니케이션 가능자",
  "POS·ERP 등 리테일 시스템 활용 경험",
]

const responsibilities = [
  "시즌 컬렉션 상품 기획 및 바잉 지원",
  "매장별 판매 데이터 분석 및 재고 최적화",
  "프로모션·VMD 방향 제안 및 실행 협업",
  "생산·디자인·리테일 팀과의 일정 조율",
]

export default function CareersPage() {
  return (
    <main className="bg-background">
      <SiteHeader />

      <article className="mx-auto max-w-3xl px-6 pb-24 pt-32 lg:px-10 lg:pt-40">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-muted-foreground">
          Careers
        </p>
        <h1 className="text-balance font-serif text-4xl font-light leading-tight text-foreground lg:text-5xl">
          채용정보
        </h1>
        <p className="mt-6 leading-relaxed text-muted-foreground">
          메종 엘랑은 브랜드의 상품 가치를 매장과 고객에게 일관되게 전달할 MD를
          모집합니다.
        </p>

        <section className="mt-16 border-t border-border pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl font-light text-foreground">
              MD (Merchandiser)
            </h2>
            <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              상품기획 · 정규직 · 서울 본사
            </p>
          </div>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            시즌 상품 전략 수립부터 매장 판매 운영까지, 브랜드의 미니멀 럭셔리
            무드를 상품과 데이터로 연결하는 역할입니다.
          </p>
        </section>

        <section className="mt-12">
          <h3 className="text-xs uppercase tracking-[0.3em] text-accent">
            주요 업무
          </h3>
          <ul className="mt-5 space-y-3">
            {responsibilities.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-foreground/90"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h3 className="text-xs uppercase tracking-[0.3em] text-accent">
            자격 요건
          </h3>
          <ul className="mt-5 space-y-3">
            {qualifications.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-foreground/90"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/40" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h3 className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            우대 사항
          </h3>
          <ul className="mt-5 space-y-3">
            {preferred.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/40" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-border pt-10">
          <p className="text-sm leading-relaxed text-muted-foreground">
            지원 방법: 이력서와 포트폴리오를{" "}
            <a
              href="mailto:careers@maisonelan.com"
              className="text-foreground underline-offset-4 transition-colors hover:underline"
            >
              careers@maisonelan.com
            </a>
            으로 보내 주세요. 서류 검토 후 개별 연락드립니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center border border-foreground/30 px-8 py-4 text-xs uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              지원 문의하기
            </Link>
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              홈으로 돌아가기
            </Link>
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  )
}
