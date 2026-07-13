import Image from 'next/image'
import { Laptop, Smartphone, Tablet, Tv } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Devices() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Uma assinatura, todas as telas
            </p>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Leve seus doramas para qualquer lugar
            </h2>
          </div>
        </Reveal>

        <Reveal direction="scale">
          <div className="flex flex-wrap items-end justify-center gap-6 sm:gap-8">
            {/* Smart TV + Laptop stack */}
            <div className="order-1 w-full max-w-2xl">
              <div className="rounded-2xl border-4 border-secondary bg-secondary p-2 shadow-2xl">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl">
                  <Image
                    src="/lifestyle/streaming-app.png"
                    alt="Interface da Dorama Web em uma smart TV"
                    fill
                    sizes="(max-width: 640px) 100vw, 640px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mx-auto mt-2 h-3 w-24 rounded-b-lg bg-secondary" />
              <div className="mx-auto h-1 w-40 rounded-full bg-secondary/70" />
            </div>

            {/* Tablet */}
            <div className="order-3 w-40 sm:w-48">
              <div className="rounded-[1.4rem] border-4 border-secondary bg-secondary p-1.5 shadow-2xl">
                <div className="relative aspect-3/4 w-full overflow-hidden rounded-xl">
                  <Image
                    src="/posters/poster-2.png"
                    alt="Dorama exibido em um tablet"
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="order-2 w-28 sm:w-32">
              <div className="rounded-[1.6rem] border-4 border-secondary bg-secondary p-1 shadow-2xl">
                <div className="relative aspect-9/19 w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/posters/poster-1.png"
                    alt="Dorama exibido em um smartphone"
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-4 text-muted-foreground">
            {[
              { icon: Tv, label: 'Smart TV' },
              { icon: Laptop, label: 'Notebook' },
              { icon: Tablet, label: 'Tablet' },
              { icon: Smartphone, label: 'Celular' },
            ].map((d) => (
              <div key={d.label} className="flex items-center gap-2">
                <d.icon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">{d.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
