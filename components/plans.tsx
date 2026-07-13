import { Check, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Standard',
    description: 'Perfeito para começar a maratonar.',
    oldPrice: 'R$ 39,90',
    price: 'R$ 19,90',
    period: '',
    highlighted: false,
    cta: 'Assinar Standard',
    features: [
      'Acesso a toda a biblioteca',
      'Streaming em Full HD',
      'Assista em 1 dispositivo',
      'Legendas em português',
      'Novos títulos toda semana',
    ],
  },
  {
    name: 'Premium',
    description: 'Acesso vitalício. Pague uma vez, assista para sempre.',
    oldPrice: 'R$ 497',
    price: 'R$ 25,42',
    period: 'pagamento único',
    highlighted: true,
    cta: 'Garantir Acesso Vitalício',
    features: [
      'Tudo do plano Standard',
      'Qualidade Full HD & 4K',
      'Até 5 dispositivos simultâneos',
      'Downloads para assistir offline',
      'Sem anúncios, para sempre',
      'Acesso antecipado aos lançamentos',
      'Acesso às Minisséries Exclusivas',
      'Acesso a novos nichos adicionados futuramente',
      'Atualizações vitalícias sem custo adicional',
      'Pagamento único. Sem renovação mensal.',
    ],
  },
]

export function Plans() {
  return (
    <section id="plans" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Planos
            </p>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Escolha o seu acesso
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Sem contratos escondidos. Cancele quando quiser no plano mensal.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} direction="up" delay={i * 0.1}>
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300',
                  plan.highlighted
                    ? 'border-primary/60 bg-card animate-[pulse-glow_4s_ease-in-out_infinite]'
                    : 'border-border bg-card hover:border-primary/30',
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1.5 text-xs font-bold text-white">
                      <Sparkles className="h-3.5 w-3.5" />
                      Mais Popular
                    </span>
                  </div>
                )}

                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-end gap-2">
                  <span className="text-sm text-muted-foreground line-through">
                    {plan.oldPrice}
                  </span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="pb-2 text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                          plan.highlighted
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-primary/15 text-primary',
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://compraonlineseguura.com/c/6f1b93d447"
                  className={cn(
                    'group relative mt-8 inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all',
                    plan.highlighted
                      ? 'bg-primary text-primary-foreground hover:brightness-110 hover:glow-primary'
                      : 'border border-border bg-secondary text-foreground hover:bg-secondary/70',
                  )}
                >
                  <span className="relative z-10">{plan.cta}</span>
                  {plan.highlighted && (
                    <span className="absolute inset-0 z-0 block w-1/3 bg-white/30 opacity-0 group-hover:animate-[shine_1s_ease] group-hover:opacity-100" />
                  )}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
