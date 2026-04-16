"use client";

import { useLanguage } from "@/lib/language-context";
import { BarChart3, Brain, Target } from "lucide-react";

export function ProgramSection() {
  const { t } = useLanguage();

  const months = [
    {
      icon: BarChart3,
      ...t.program.month1,
      gradient: "from-primary/20 to-primary/5",
      iconBg: "bg-primary/20 text-primary",
    },
    {
      icon: Brain,
      ...t.program.month2,
      gradient: "from-primary/15 to-primary/5",
      iconBg: "bg-primary/20 text-primary",
    },
    {
      icon: Target,
      ...t.program.month3,
      gradient: "from-primary/20 to-primary/5",
      iconBg: "bg-primary/20 text-primary",
    },
  ];

  return (
    <section id="program" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            Our Program
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            {t.program.title}
          </h2>
          <p className="text-lg text-muted-foreground">{t.program.subtitle}</p>
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {months.map((month, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl border border-primary/10 p-8 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${month.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Month Number */}
              <div className="absolute -top-4 right-6 text-8xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors duration-500">
                {index + 1}
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl ${month.iconBg} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <month.icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold mb-2 text-foreground">{month.title}</h3>
                <p className="text-primary font-medium mb-4">{month.subtitle}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {month.description}
                </p>

                {/* Progress bar */}
                <div className="mt-6 h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-1000 group-hover:w-full"
                    style={{ width: `${((index + 1) / 3) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
