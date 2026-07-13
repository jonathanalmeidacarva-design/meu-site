'use client'

import { useEffect, useRef, useState } from 'react'

type Stat = {
  value: number
  suffix: string
  decimals?: number
  label: string
}

const stats: Stat[] = [
  { value: 1500, suffix: '+', label: 'Doramas' },
  { value: 10000, suffix: '+', label: 'Clientes felizes' },
  { value: 99.9, suffix: '%', decimals: 1, label: 'Disponibilidade' },
  { value: 4.9, suffix: '★', decimals: 1, label: 'Avaliação média' },
]

function useCounter(target: number, active: boolean, decimals = 0) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    let raf = 0
    const duration = 1800
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active])

  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function StatItem({ stat, active }: { stat: Stat; active: boolean }) {
  const display = useCounter(stat.value, active, stat.decimals ?? 0)
  return (
    <div className="text-center">
      <div className="text-4xl font-extrabold tracking-tight text-gradient sm:text-5xl lg:text-6xl">
        {display}
        {stat.suffix}
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground sm:text-base">
        {stat.label}
      </p>
    </div>
  )
}

export function Statistics() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-8 rounded-3xl border border-border bg-card px-6 py-12 lg:grid-cols-4 lg:px-10"
        >
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  )
}
