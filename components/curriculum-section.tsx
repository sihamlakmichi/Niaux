"use client";

import { useLanguage } from "@/lib/language-context";
import { Check } from "lucide-react";

export function CurriculumSection() {
  const { t } = useLanguage();

  const weeks = Object.entries(t.curriculum.weeks);

  return (
    <section id="curriculum" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            {t.curriculum.title}
          </h2>
          <p className="text-lg text-muted-foreground">{t.curriculum.subtitle}</p>
        </div>

        {/* Curriculum Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {weeks.map(([key, week], index) => {
            // Determine which month this week belongs to
            const monthIndex = Math.floor(index / 4);
            const monthColors = [
              "border-t-emerald-500",
              "border-t-blue-500",
              "border-t-amber-500",
            ];

            return (
              <div
                key={key}
                className={`bg-card rounded-xl border border-border border-t-4 ${monthColors[monthIndex]} p-6 hover:shadow-md transition-shadow`}
              >
                <h4 className="font-bold text-lg mb-4">{week.title}</h4>
                <ul className="space-y-3">
                  {week.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="flex gap-3 text-sm">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
