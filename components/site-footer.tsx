const footerNav = [
  {
    title: "브랜드",
    links: ["브랜드 스토리", "지속가능성", "장인 정신", "저널"],
  },
  {
    title: "고객 지원",
    links: ["매장 안내", "배송 안내", "교환 및 반품", "자주 묻는 질문"],
  },
  {
    title: "팔로우",
    links: ["Instagram", "Pinterest", "YouTube", "Newsletter"],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="font-serif text-3xl font-medium tracking-[0.2em]">
              MAISON ÉLAN
            </p>
            <p className="mt-6 max-w-sm leading-relaxed text-primary-foreground/60">
              시간을 초월한 디자인과 정직한 소재로 완성하는 미니멀 럭셔리 의류
              브랜드.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerNav.map((col) => (
              <div key={col.title}>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-primary-foreground/20 pt-8 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MAISON ÉLAN. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-primary-foreground">
              개인정보처리방침
            </a>
            <a href="#" className="transition-colors hover:text-primary-foreground">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
