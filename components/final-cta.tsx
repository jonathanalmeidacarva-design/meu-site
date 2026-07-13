import { Play } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Particles } from '@/components/particles'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-[#1a0812] to-background"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[130px]"
      />
      <Particles count={16} />

      <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
        <Reveal direction="scale">
          <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Pronto para a sua próxima{' '}
            <span className="text-gradient">obsessão</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Junte-se a milhares de fãs que já estão assistindo aos melhores
            doramas da Ásia.
          </p>
          <div className="mt-10 flex justify-center">
            <a
              href="#plans"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-10 py-5 text-lg font-bold text-primary-foreground transition-all hover:brightness-110 hover:glow-primary animate-[pulse-glow_3.5s_ease-in-out_infinite]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Play className="h-5 w-5 fill-current" />
                Garantir Acesso Vitalício
              </span>
              <span className="absolute inset-0 z-0 block w-1/3 bg-white/30 opacity-0 group-hover:animate-[shine_1s_ease] group-hover:opacity-100" />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Pagamento único • Acesso imediato • Garantia de 7 dias
          </p>
        </Reveal>
      </div>
    </section>
  )
}
