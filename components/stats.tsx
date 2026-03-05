"use client"

import { useRef, useEffect, useState } from "react"
import { Users, Trophy, Clock, MapPin } from "lucide-react"

const stats = [
  {
    icon: <Users className="h-8 w-8" />,
    value: 12000,
    suffix: "+",
    label: "活跃会员",
  },
  {
    icon: <Trophy className="h-8 w-8" />,
    value: 50,
    suffix: "+",
    label: "专业教练",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    value: 200,
    suffix: "+",
    label: "每周课程",
  },
  {
    icon: <MapPin className="h-8 w-8" />,
    value: 8,
    suffix: "",
    label: "城市门店",
  },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 2000
          const steps = 60
          const stepValue = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += stepValue
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="text-5xl sm:text-6xl font-black text-foreground">
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section id="stats" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            实力证明
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            数字说话
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-8 text-center hover:neon-border transition-all duration-500"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                {stat.icon}
              </div>
              <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
