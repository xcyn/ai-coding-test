"use client"

import Image from "next/image"
import { Dumbbell, Heart, Swords, Sparkles } from "lucide-react"
import { useRef, useEffect, useState, type ReactNode } from "react"

const programs = [
  {
    title: "力量训练",
    description: "通过科学的负重训练，提升你的核心力量与肌肉量。私教一对一指导，确保每个动作精准到位。",
    image: "/images/strength.jpg",
    icon: <Dumbbell className="h-6 w-6" />,
    tag: "热门",
  },
  {
    title: "有氧燃脂",
    description: "高效的心肺训练课程，结合HIIT与稳态有氧，快速燃烧脂肪，提升耐力与心肺功能。",
    image: "/images/cardio.jpg",
    icon: <Heart className="h-6 w-6" />,
    tag: "推荐",
  },
  {
    title: "搏击格斗",
    description: "融合拳击、泰拳与综合格斗技术，在释放压力的同时，提升身体协调性与反应速度。",
    image: "/images/boxing.jpg",
    icon: <Swords className="h-6 w-6" />,
    tag: "新课",
  },
  {
    title: "身心平衡",
    description: "瑜伽与普拉提相结合的课程，注重柔韧性、核心稳定性与身心连接，让你由内而外焕发能量。",
    image: "/images/yoga.jpg",
    icon: <Sparkles className="h-6 w-6" />,
    tag: "舒缓",
  },
]

function AnimatedCard({ children, delay }: { children: ReactNode; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export function Programs() {
  return (
    <section id="programs" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            训练课程
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            多元化训练体系
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            无论你的目标是增肌、减脂还是提升体能，我们都有适合你的专业课程
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program, i) => (
            <AnimatedCard key={program.title} delay={i * 150}>
              <div className="group relative overflow-hidden rounded-xl glass-card hover:neon-border transition-all duration-500 cursor-pointer">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute top-4 right-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold text-primary-foreground">
                    {program.tag}
                  </div>
                </div>
                <div className="relative p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary">
                      {program.icon}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{program.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{program.description}</p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  )
}
