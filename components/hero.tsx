'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Play, Star } from 'lucide-react'
import { doramas } from '@/lib/data'
import { Particles } from '@/components/particles'

const columns = [
  [0, 1, 2, 3, 4, 5],
  [3, 4, 5, 6, 7, 0],
  [6, 7, 0, 1, 2, 3],
  [2, 3, 4, 5, 6, 7],
  [5, 6, 7, 0, 1, 2],
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      {/* Poster collage background */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 scale-125 [transform:rotate(-8deg)]"
      >
        <div className="flex h-full w-[130%] -translate-x-[12%] gap-3 opacity-40">
          {columns.map((col, i) => (
            <div
              key={i}
              className="flex flex-1 flex-col gap-3"
              style={{
                transform: `translateY(${i % 2 === 0 ? '-8%' : '-20%'})`,
              }}
            >
              {col.map((idx, j) => (
                <div
                  key={j}
                  className="relative aspect-2/3 w-full overflow-hidden rounded-xl"
                >
                  <Image
                    src={doramas[idx].poster || '/placeholder.svg'}
                    alt=""
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Overlays */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-background/70"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/40 to-background"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,6,6,0.85)_100%)]"
      />

      <Particles count={20} />

      {/* Content */}
      <div className="mx-auto w-full max-w-5xl px-5 py-32 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Novos títulos toda semana
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          A Maior Biblioteca de Doramas.
          <br />
          <span className="text-gradient">Assista Quando e Onde Quiser.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Milhares de doramas coreanos, chineses, japoneses e tailandeses em
          Full HD. Sem anúncios. Acesso instantâneo. Novos lançamentos toda
          semana.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#plans"
            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:brightness-110 hover:glow-primary"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Play className="h-4 w-4 fill-current" />
              Acesso Vitalício
            </span>
            <span className="absolute inset-0 z-0 block w-1/3 bg-white/25 opacity-0 group-hover:animate-[shine_1s_ease] group-hover:opacity-100" />
          </a>
          <a
            href="#catalog"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-8 py-4 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-secondary"
          >
            Explorar Catálogo
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-col items-center justify-center gap-2"
        >
          <div className="flex items-center gap-1 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Amado por mais de{' '}
            <span className="font-semibold text-foreground">10.000+</span> fãs
          </p>
        </motion.div>
      </div>
    </section>
  )
}
