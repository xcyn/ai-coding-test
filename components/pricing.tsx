"use client"

import { Check, Zap } from "lucide-react"

const plans = [
  {
    name: "基础卡",
    price: "299",
    period: "/月",
    description: "适合刚开始健身的新手",
    features: [
      "自由器械区使用",
      "基础团课参与",
      "更衣室与淋浴设施",
      "健身 App 数据追踪",
    ],
    popular: false,
  },
  {
    name: "精英卡",
    price: "599",
    period: "/月",
    description: "最受欢迎的全能训练方案",
    features: [
      "所有基础卡权益",
      "全部团课无限参与",
      "每月4次私教课程",
      "运动营养咨询",
      "体测与训练计划定制",
      "VIP更衣区",
    ],
    popular: true,
  },
  {
    name: "黑金卡",
    price: "1299",
    period: "/月",
    description: "顶级私人定制训练体验",
    features: [
      "所有精英卡权益",
      "每周2次私教课程",
      "专属训练时段预约",
      "运动损伤预防与康复",
      "全国门店通用",
      "专属停车位",
      "贵宾休息区",
    ],
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            会员计划
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            选择你的方案
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            灵活的会员计划，满足不同训练需求。所有方案均可随时升级。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl p-8 transition-all duration-500 ${
                plan.popular
                  ? "neon-border bg-primary/5 scale-[1.02]"
                  : "glass-card hover:neon-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                    <Zap className="h-3 w-3" />
                    最受欢迎
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-sm text-muted-foreground">{'¥'}</span>
                <span className="text-5xl font-black text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="mb-8 flex-1 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-lg py-3.5 text-sm font-bold transition-all ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:opacity-90 animate-pulse-glow"
                    : "border border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                立即订阅
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
