"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Youtube, MessageCircle, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const { t, dir } = useLanguage();
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("success");
    setTimeout(() => setFormStatus("idle"), 3000);
  };

  const contactInfo = [
    { icon: Mail, label: t.footer.email, value: "contact@nevux-academy.com" },
    { icon: Phone, label: t.footer.phone, value: "+212 600 000 000" },
    { icon: MapPin, label: t.footer.address, value: "Casablanca, Morocco" },
  ];

  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
    { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
    { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
    { icon: MessageCircle, label: "Telegram", href: "https://t.me" },
  ];

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
          <div className="absolute top-20 right-20 w-40 h-40 border border-primary/10 rounded-full" />
          <div className="absolute bottom-20 left-20 w-60 h-60 border border-primary/5 rounded-full" />
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">{t.contact.title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
              {t.contact.subtitle}
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="border border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">{t.contact.form.name}</Label>
                      <Input 
                        id="name" 
                        required 
                        className="bg-background/50 border-primary/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">{t.contact.form.email}</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        required 
                        className="bg-background/50 border-primary/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-foreground">{t.contact.form.subject}</Label>
                      <Input 
                        id="subject" 
                        required 
                        className="bg-background/50 border-primary/20 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground">{t.contact.form.message}</Label>
                      <Textarea 
                        id="message" 
                        rows={5} 
                        required 
                        className="bg-background/50 border-primary/20 focus:border-primary resize-none"
                      />
                    </div>
                    <Button type="submit" className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
                      <Send className="h-4 w-4" />
                      {t.contact.form.submit}
                    </Button>
                    {formStatus === "success" && (
                      <div className="flex items-center justify-center gap-2 text-green-500 text-sm">
                        <CheckCircle className="h-4 w-4" />
                        {t.contact.form.success}
                      </div>
                    )}
                    {formStatus === "error" && (
                      <p className="text-destructive text-center text-sm">
                        {t.contact.form.error}
                      </p>
                    )}
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-foreground">{t.contact.info.title}</h2>
                  <p className="text-muted-foreground mb-8">{t.contact.info.subtitle}</p>
                  
                  <div className="space-y-4">
                    {contactInfo.map((item, index) => (
                      <div 
                        key={index} 
                        className="flex items-center gap-4 p-5 rounded-xl border border-primary/10 bg-card/50 hover:border-primary/30 transition-all duration-300 group"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{item.label}</p>
                          <p className="font-medium text-foreground">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-xl font-bold mb-6 text-foreground">{t.footer.followUs}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-4 rounded-xl border border-primary/10 bg-card/50 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
                        aria-label={social.label}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <social.icon className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick WhatsApp */}
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 p-5 rounded-xl bg-[#25D366] text-white font-medium hover:bg-[#20BD5A] transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
