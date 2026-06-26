import Image from "next/image"
import { MapPin } from "lucide-react"

const stores = [
  {
    city: "서울",
    name: "한남 플래그십",
    address: "서울특별시 용산구 이태원로 245",
    hours: "매일 11:00 – 20:00",
  },
  {
    city: "서울",
    name: "성수 아틀리에",
    address: "서울특별시 성동구 연무장길 38",
    hours: "화–일 11:00 – 19:00",
  },
  {
    city: "부산",
    name: "해운대 스토어",
    address: "부산광역시 해운대구 우동 마린시티1로 38",
    hours: "매일 11:00 – 20:00",
  },
]

export function StoreLocations() {
  return (
    <section id="stores" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="relative aspect-[4/5] w-full lg:order-last">
            <Image
              src="/images/store.png"
              alt="메종 엘랑 한남 플래그십 매장 내부"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-accent">
              Visit Us
            </p>
            <h2 className="text-balance font-serif text-4xl font-light leading-tight text-foreground lg:text-5xl">
              매장에서 만나는
              <br />
              메종 엘랑
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              소재의 질감과 실루엣은 직접 마주할 때 가장 잘 전해집니다. 가까운
              매장으로 방문해 주세요.
            </p>

            <ul className="mt-12 divide-y divide-border border-y border-border">
              {stores.map((store) => (
                <li
                  key={store.name}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex gap-4">
                    <MapPin
                      className="mt-1 h-5 w-5 shrink-0 text-accent"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="font-serif text-xl text-foreground">
                        {store.name}
                        <span className="ml-3 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                          {store.city}
                        </span>
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {store.address}
                      </p>
                    </div>
                  </div>
                  <p className="pl-9 text-sm text-muted-foreground sm:pl-0 sm:text-right">
                    {store.hours}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
