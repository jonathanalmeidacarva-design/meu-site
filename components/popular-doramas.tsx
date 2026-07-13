'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react'
import { doramas } from '@/lib/data'
import { Reveal } from '@/components/reveal'

export function PopularDoramas() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    scrollerRef.current?.scrollBy({
      left: dir * (scrollerRef.current.clientWidth * 0.8),
      behavior: 'smooth',
    })
  }

  return (
    <section id="catalog" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                Em alta agora
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Doramas Populares
              </h2>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Próximo"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-secondary"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {doramas.map((d) => (
          <article
            key={d.title}
            className="group relative w-[62vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-card sm:w-[300px]"
          >
            <div className="relative aspect-2/3 w-full overflow-hidden">
              <Image
                src={d.poster || '/placeholder.svg'}
                alt={`Pôster de ${d.title}`}
                fill
                sizes="(max-width: 640px) 62vw, 300px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-90" />
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:shadow-[inset_0_0_60px_rgba(255,45,117,0.4)]" />

              <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-background/70 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                <Star className="h-3 w-3 fill-primary text-primary" />
                {d.rating.toFixed(1)}
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 scale-50 items-center justify-center rounded-full bg-primary/90 text-primary-foreground opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Play className="h-6 w-6 fill-current" />
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <span className="rounded-full bg-primary/20 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {d.country}
                  </span>
                  <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    {d.genre}
                  </span>
                </div>
                <h3 className="text-base font-bold leading-tight">{d.title}</h3>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
