"use client";

import { useLanguage } from "@/lib/language-context";
import { TrendingUp, Mail, Phone, MapPin, Instagram, Facebook, Youtube, MessageCircle } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.program },
    { href: "/curriculum", label: t.nav.curriculum },
    { href: "/contact", label: t.nav.contact },
  ];

  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
    { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
    { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
    { icon: MessageCircle, label: "Telegram", href: "https://t.me" },
  ];

  const contactInfo = [
    { icon: Mail, value: "contact@nevux-academy.com" },
    { icon: Phone, value: "+212 600 000 000" },
    { icon: MapPin, value: "Casablanca, Morocco" },
  ];

  return (
    <footer className="relative bg-card border-t border-primary/20">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
                <TrendingUp className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">
                <span className="text-primary">NEV</span>
                <span className="text-foreground">UX</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            {/* Social Links Mobile */}
            <div className="flex gap-3 lg:hidden">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-foreground">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-foreground">{t.footer.contactUs}</h3>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground group hover:text-foreground transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="pt-1">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links Desktop */}
          <div className="hidden lg:block">
            <h3 className="font-bold text-lg mb-6 text-foreground">{t.footer.followUs}</h3>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 border border-primary/10 hover:border-primary/30 transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} NEVUX Academy. {t.footer.rights}</p>
            <p className="text-primary font-medium">{t.footer.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
