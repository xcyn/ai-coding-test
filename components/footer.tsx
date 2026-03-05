"use client"

import { Flame, MapPin, Phone, Mail, Clock } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-4">
              联系我们
            </p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground mb-8">
              准备好了吗？
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              无论你有任何问题，或者想要预约免费体验课，都可以随时联系我们。专业团队随时为你服务。
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">地址</p>
                  <p className="text-sm text-muted-foreground">北京市朝阳区建国路88号 FORGE大厦</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">电话</p>
                  <p className="text-sm text-muted-foreground">400-888-FORGE</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">邮箱</p>
                  <p className="text-sm text-muted-foreground">hello@forgegym.cn</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">营业时间</p>
                  <p className="text-sm text-muted-foreground">全年无休 · 06:00 - 24:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-6">预约免费体验</h3>
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                  姓名
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="你的姓名"
                  className="w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-muted-foreground mb-2">
                  手机号
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="你的手机号"
                  className="w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-muted-foreground mb-2">
                  感兴趣的课程
                </label>
                <select
                  id="interest"
                  className="w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">选择课程</option>
                  <option value="strength">力量训练</option>
                  <option value="cardio">有氧燃脂</option>
                  <option value="boxing">搏击格斗</option>
                  <option value="yoga">身心平衡</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                  留言
                </label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="告诉我们你的健身目标..."
                  className="w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-all hover:opacity-90 animate-pulse-glow"
              >
                提交预约
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <Flame className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold tracking-wider text-foreground">FORGE</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed">
              锻造你的极限力量。专业健身训练中心，为每一位追求卓越的你而生。
            </p>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">训练课程</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">力量训练</a></li>
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">有氧燃脂</a></li>
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">搏击格斗</a></li>
              <li><a href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">身心平衡</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">关于我们</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="#trainers" className="text-sm text-muted-foreground hover:text-primary transition-colors">教练团队</a></li>
              <li><a href="#stats" className="text-sm text-muted-foreground hover:text-primary transition-colors">品牌实力</a></li>
              <li><a href="#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">会员计划</a></li>
              <li><a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">联系我们</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">门店城市</h4>
            <ul className="flex flex-col gap-2">
              <li><span className="text-sm text-muted-foreground">北京 · 朝阳</span></li>
              <li><span className="text-sm text-muted-foreground">上海 · 静安</span></li>
              <li><span className="text-sm text-muted-foreground">深圳 · 南山</span></li>
              <li><span className="text-sm text-muted-foreground">成都 · 锦江</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {'© 2026 FORGE. All rights reserved.'}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">隐私政策</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">使用条款</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Cookie 设置</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
