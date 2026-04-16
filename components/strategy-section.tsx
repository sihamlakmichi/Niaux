"use client";

import { useLanguage } from "@/lib/language-context";
import { TrendingUp, Search, MousePointerClick, Scale } from "lucide-react";

export function StrategySection() {
  const { t, dir } = useLanguage();

  const icons = [TrendingUp, Search, MousePointerClick, Scale];

  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            {t.strategy.title}
          </h2>
          <p className="text-lg opacity-80">{t.strategy.subtitle}</p>
        </div>

        {/* Strategy Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {t.strategy.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < t.strategy.steps.length - 1 && (
                  <div
                    className={`hidden lg:block absolute top-8 ${
                      dir === "rtl" ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"
                    } w-full h-0.5 bg-primary-foreground/20`}
                  />
                )}

                <div className="flex flex-col items-center text-center">
                  {/* Step Number */}
                  <div className="relative">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-foreground text-primary text-xl font-bold mb-4">
                      {index + 1}
                    </div>
                    <div className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm opacity-80">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
