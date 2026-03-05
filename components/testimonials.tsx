"use client"

import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "张明远",
    role: "精英卡会员 · 2年",
    content: "在FORGE训练两年，体重从90kg降到了72kg，卧推从40kg到120kg。教练们非常专业，每次训练都有不同的挑战。",
    rating: 5,
  },
  {
    name: "刘晓琳",
    role: "黑金卡会员 · 1年",
    content: "搏击课程让我释放了所有的工作压力。赵威教练的教学方式特别好，循序渐进，让我从零基础成长为可以参加业余赛事的水平。",
    rating: 5,
  },
  {
    name: "王浩然",
    role: "精英卡会员 · 3年",
    content: "FORGE的训练氛围是我体验过最好的。深夜训练区的灯光和音乐太让人上头了，每次训练都像是一场仪式。",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            会员心声
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            他们的蜕变故事
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="glass-card rounded-xl p-8 hover:neon-border transition-all duration-500 flex flex-col"
            >
              <Quote className="h-8 w-8 text-primary/30 mb-4" />
              <p className="text-foreground leading-relaxed flex-1">{item.content}</p>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="font-bold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
