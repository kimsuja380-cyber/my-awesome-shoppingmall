"use client"

import { useState } from "react"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-accent">
              Contact
            </p>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground lg:text-5xl">
              무엇이든
              <br />
              문의해 주세요
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              제휴, 홍보, 채용 등 어떤 내용이든 좋습니다. 영업일 기준 2일 이내에
              답변드리겠습니다.
            </p>

            <dl className="mt-12 space-y-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  General
                </dt>
                <dd className="mt-2 font-serif text-2xl font-light text-foreground">
                  hello@maisonelan.kr
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Press
                </dt>
                <dd className="mt-2 font-serif text-2xl font-light text-foreground">
                  press@maisonelan.kr
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Phone
                </dt>
                <dd className="mt-2 font-serif text-2xl font-light text-foreground">
                  02 1234 5678
                </dd>
              </div>
            </dl>
          </div>

          <div>
            {submitted ? (
              <div className="flex h-full min-h-64 flex-col items-start justify-center border border-border p-10">
                <p className="font-serif text-3xl font-light text-foreground">
                  감사합니다.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  문의가 정상적으로 접수되었습니다. 곧 연락드리겠습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="이름" id="name" />
                  <Field label="이메일" id="email" type="email" />
                </div>
                <Field label="제목" id="subject" />
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    내용
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="mt-3 w-full resize-none border-0 border-b border-border bg-transparent pb-3 text-foreground outline-none transition-colors focus:border-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 bg-primary px-10 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85"
                >
                  문의 보내기
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  type = "text",
}: {
  label: string
  id: string
  type?: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        className="mt-3 w-full border-0 border-b border-border bg-transparent pb-3 text-foreground outline-none transition-colors focus:border-accent"
      />
    </div>
  )
}
