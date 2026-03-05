"use client"

import Image from "next/image"
import { ArrowRight, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-gym.jpg"
          alt="健身训练场景"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            {"// 突破极限 · 锻造自我"}
          </p>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-foreground leading-[0.9]">
            <span className="block">锻造你的</span>
            <span className="block mt-2 text-glow text-primary">极限力量</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
            专业教练团队，顶级训练设备，科学训练体系。
            <br className="hidden sm:block" />
            在这里，你将重新定义身体的可能性。
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="group flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-base font-bold text-primary-foreground transition-all hover:opacity-90 animate-pulse-glow"
            >
              开始你的蜕变
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#programs"
              className="flex items-center gap-2 rounded-lg border border-border px-8 py-4 text-base font-medium text-foreground transition-all hover:border-primary hover:text-primary"
            >
              探索课程
            </a>
          </div>
        </div>
      </div>

      <a
        href="#programs"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
        aria-label="向下滚动"
      >
        <ChevronDown className="h-8 w-8 text-muted-foreground" />
      </a>
    </section>
  )
}
