import Image from 'next/image'
import { Check, Clapperboard, Zap } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const rows = [
  {
    image: '/lifestyle/couch-watching.png',
    alt: 'Pessoa relaxando no sofá assistindo dorama na TV',
    tag: 'Experiência premium',
    tagIcon: Clapperboard,
    title: 'A maior coleção, sem interrupções',
    desc: 'Mergulhe em uma biblioteca gigantesca com os melhores doramas da Ásia — totalmente livre de anúncios, do começo ao fim.',
    benefits: ['Maior coleção do mercado', 'Zero anúncios', 'Novos títulos toda semana'],
    reverse: false,
  },
  {
    image: '/lifestyle/streaming-app.png',
    alt: 'Interface do aplicativo de streaming em um notebook',
    tag: 'Rápido e sem limites',
    tagIcon: Zap,
    title: 'Streaming instantâneo em qualquer tela',
    desc: 'Comece a assistir em segundos, sem downloads e sem espera. Continue de onde parou em qualquer dispositivo.',
    benefits: ['Streaming ultrarrápido', 'Acesso instantâneo', 'Funciona em todos os dispositivos'],
    reverse: true,
  },
]

export function WhyChooseUs() {
  return (
    <section id="benefits" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Por que a Dorama Web
            </p>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Feita para quem ama maratonar
            </h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-16 lg:gap-24">
          {rows.map((row) => (
            <div
              key={row.title}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal
                direction={row.reverse ? 'left' : 'right'}
                className={row.reverse ? 'lg:order-2' : ''}
              >
                <div className="relative overflow-hidden rounded-3xl border border-border">
                  <div className="relative aspect-4/3 w-full">
                    <Image
                      src={row.image || '/placeholder.svg'}
                      alt={row.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                </div>
              </Reveal>

              <Reveal direction={row.reverse ? 'right' : 'left'}>
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
                    <row.tagIcon className="h-3.5 w-3.5 text-primary" />
                    {row.tag}
                  </div>
                  <h3 className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {row.title}
                  </h3>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    {row.desc}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {row.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm font-medium">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
