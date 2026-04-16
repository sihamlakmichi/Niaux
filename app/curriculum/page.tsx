"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, TrendingUp, Brain, Target, ChevronRight } from "lucide-react";

export default function CurriculumPage() {
  const { t, dir } = useLanguage();

  const weekKeys = Object.keys(t.curriculum.weeks) as Array<keyof typeof t.curriculum.weeks>;

  const getMonthInfo = (weekIndex: number) => {
    if (weekIndex < 4) {
      return { month: 1, color: "bg-primary", label: t.program.month1.subtitle };
    } else if (weekIndex < 8) {
      return { month: 2, color: "bg-primary/80", label: t.program.month2.subtitle };
    } else {
      return { month: 3, color: "bg-primary/60", label: t.program.month3.subtitle };
    }
  };

  const monthIcons = [BookOpen, Brain, Target];

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-40 h-40 border border-primary/10 rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-60 h-60 border border-primary/5 rounded-full" />
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              12 Weeks Program
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">{t.curriculum.title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
              {t.curriculum.subtitle}
            </p>
          </div>
        </section>

        {/* Program Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {[t.program.month1, t.program.month2, t.program.month3].map((month, index) => {
                const Icon = monthIcons[index];
                return (
                  <Card key={index} className="border border-primary/20 bg-card/50 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <span className="font-bold text-lg text-foreground">{month.title}</span>
                      </div>
                      <h3 className="font-semibold mb-2 text-primary">{month.subtitle}</h3>
                      <p className="text-sm text-muted-foreground">{month.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Weekly Curriculum */}
        <section className="py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                Week by Week
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Detailed Breakdown</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {weekKeys.map((weekKey, index) => {
                const week = t.curriculum.weeks[weekKey];
                const monthInfo = getMonthInfo(index);
                return (
                  <Card key={weekKey} className="border border-primary/10 bg-card/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-foreground">{week.title}</CardTitle>
                        <Badge className={`${monthInfo.color} text-primary-foreground`}>
                          {t.program[`month${monthInfo.month}` as keyof typeof t.program]?.title}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {week.topics.map((topic, topicIndex) => (
                          <li 
                            key={topicIndex} 
                            className="flex items-start gap-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors"
                          >
                            <ChevronRight className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Strategy Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                Final Method
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">{t.strategy.title}</h2>
              <p className="text-muted-foreground">{t.strategy.subtitle}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {t.strategy.steps.map((step, index) => (
                <Card key={index} className="text-center border border-primary/10 bg-card/50 hover:border-primary/30 transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
                  <CardContent className="p-6 pt-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-xl mx-auto mb-4 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                      {index + 1}
                    </div>
                    <h3 className="font-bold mb-2 text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
