"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Star, Lightbulb, Heart, Rocket, CheckCircle } from "lucide-react";

export default function AboutPage() {
  const { t, dir } = useLanguage();

  const valueIcons = [Star, Heart, Lightbulb, Rocket];

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rounded-full animate-pulse" />
          <div className="absolute bottom-20 right-10 w-32 h-32 border border-primary/10 rounded-full" />
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
              {t.about.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
              {t.about.subtitle}
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
                      <Target className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">{t.about.mission.title}</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {t.about.mission.description}
                  </p>
                </CardContent>
              </Card>

              <Card className="border border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
                      <Eye className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">{t.about.vision.title}</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {t.about.vision.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                Our Core
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t.about.values.title}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.about.values.items.map((value, index) => {
                const Icon = valueIcons[index];
                return (
                  <Card key={index} className="text-center border border-primary/10 bg-card/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                    <CardContent className="p-8">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg mb-3 text-foreground">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                  Benefits
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">{t.about.whyUs.title}</h2>
              </div>
              <div className="grid gap-4">
                {t.about.whyUs.reasons.map((reason, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-4 p-5 rounded-xl border border-primary/10 bg-card/50 hover:border-primary/30 hover:bg-card transition-all duration-300 group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                      <CheckCircle className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
