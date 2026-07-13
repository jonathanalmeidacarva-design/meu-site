import { Infinity as InfinityIcon, MonitorPlay, Sparkles, Tv } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const features = [
  {
    icon: InfinityIcon,
    title: 'Acesso Ilimitado',
    desc: 'Assista quantos doramas quiser, sem limites de tempo ou dispositivos.',
  },
  {
    icon: Sparkles,
    title: 'Full HD & 4K',
    desc: 'Qualidade de imagem cinematográfica em todas as suas telas.',
  },
  {
    icon: MonitorPlay,
    title: 'Atualizações Diárias',
    desc: 'Novos episódios e lançamentos adicionados constantemente.',
  },
  {
    icon: Tv,
    title: 'Assista Onde Quiser',
    desc: 'Celular, tablet, notebook e smart TV — do seu jeito.',
  },
]

export function FeatureStrip() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} direction="up" delay={i * 0.08}>
            <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 text-lg font-bold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
