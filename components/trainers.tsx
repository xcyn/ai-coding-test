"use client"

import Image from "next/image"
import { Instagram, Award } from "lucide-react"

const trainers = [
  {
    name: "陈铁军",
    role: "力量训练总监",
    image: "/images/trainer1.jpg",
    specialty: "力量举 · 体能",
    experience: "12年执教经验",
    certifications: ["NSCA-CSCS", "ACE-CPT"],
  },
  {
    name: "林可欣",
    role: "综合体能教练",
    image: "/images/trainer2.jpg",
    specialty: "HIIT · 功能性训练",
    experience: "8年执教经验",
    certifications: ["ACSM-EP", "NASM-PES"],
  },
  {
    name: "赵威",
    role: "搏击训练主教练",
    image: "/images/trainer3.jpg",
    specialty: "拳击 · 综合格斗",
    experience: "15年执教经验",
    certifications: ["WBA认证教练", "MMA Level 3"],
  },
]

export function Trainers() {
  return (
    <section id="trainers" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary mb-4">
            精英教练
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
            顶级教练团队
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            每一位教练都拥有丰富的实战经验与国际认证，为你量身定制专属训练计划
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="group relative overflow-hidden rounded-xl glass-card hover:neon-border transition-all duration-500"
            >
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              </div>
              <div className="relative p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">{trainer.name}</h3>
                  <button className="text-muted-foreground hover:text-primary transition-colors" aria-label={`${trainer.name}的社交媒体`}>
                    <Instagram className="h-5 w-5" />
                  </button>
                </div>
                <p className="text-primary font-medium text-sm">{trainer.role}</p>
                <p className="text-muted-foreground text-sm mt-1">{trainer.specialty}</p>
                <p className="text-muted-foreground text-sm">{trainer.experience}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {trainer.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      <Award className="h-3 w-3" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
