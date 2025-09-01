"use client"

import Image from "next/image";
import { BarChart, Database, LayoutDashboard, type LucideProps } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type Feature = {
  icon: "BarChart" | "LayoutDashboard" | "Database";
  title: string;
  description: string;
};

export type LandingPageContent = {
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  features: Feature[];
  testimonial: {
    quote: string;
    author: string;
  };
  cta: {
    title: string;
    subtitle: string;
    cta: string;
  };
};

const iconMap: { [key: string]: React.ComponentType<LucideProps> } = {
  BarChart,
  LayoutDashboard,
  Database,
};

export function LandingPagePreview({ content }: { content: LandingPageContent }) {
  return (
    <div className="bg-white rounded-lg border overflow-hidden">
      <div className="w-full font-body text-black">
        {/* Header */}
        <header className="p-4 border-b flex justify-between items-center">
          <h2 className="font-bold font-headline text-primary">YourLogo</h2>
          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#" className="hover:text-primary">Features</a>
            <a href="#" className="hover:text-primary">Pricing</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </nav>
          <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary/5 hover:text-primary">
            Sign In
          </Button>
        </header>

        {/* Hero Section */}
        <section className="bg-slate-50 p-8 md:p-16 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-gray-800 tracking-tight">
              {content.hero.title}
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              {content.hero.subtitle}
            </p>
            <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
              {content.hero.cta}
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center font-headline text-gray-800">
              Powerful Features to Grow Your Business
            </h2>
            <div className="mt-12 grid md:grid-cols-3 gap-10">
              {content.features.map((feature, index) => {
                const Icon = iconMap[feature.icon] || BarChart;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold font-headline text-gray-800">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="bg-primary text-primary-foreground py-16 px-8">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl italic">
              &ldquo;{content.testimonial.quote}&rdquo;
            </blockquote>
            <p className="mt-4 font-semibold text-lg opacity-80">&mdash; {content.testimonial.author}</p>
          </div>
        </section>

        {/* Lead Capture Section */}
        <section className="py-16 px-8">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold font-headline text-gray-800">
                {content.cta.title}
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                {content.cta.subtitle}
              </p>
            </div>
            <Card>
              <CardContent className="p-6">
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" placeholder="Acme Inc." />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="How can we help you?" />
                  </div>
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    {content.cta.cta}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800 text-white p-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} LandingAI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
