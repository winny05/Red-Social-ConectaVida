"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import {
  BookOpen,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Heart,
  ArrowRight,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";

const categories = [
  { icon: BookOpen, label: "Estudios", href: "/categoria/estudios", color: "bg-blue-500" },
  { icon: Dumbbell, label: "Deporte", href: "/categoria/deporte", color: "bg-green-500" },
  { icon: PlayCircle, label: "Tutoriales", href: "/categoria/tutoriales", color: "bg-orange-500" },
  { icon: Sparkles, label: "Trucos", href: "/categoria/trucos-mujeres", color: "bg-pink-500" },
  { icon: Heart, label: "Lecciones", href: "/categoria/lecciones-vida", color: "bg-red-500" },
];

const stats = [
  { icon: Users, value: "10K+", label: "Usuarios" },
  { icon: TrendingUp, value: "50K+", label: "Posts" },
  { icon: Award, value: "100+", label: "Creadores" },
];

export function HeroSection() {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Bienvenido a ConectaVida
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Tu Red Social para{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Aprender y Crecer
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Descubre contenido de valor sobre estudios, deporte, tutoriales, consejos de belleza 
            y lecciones de vida. Conecta con una comunidad que te inspira a ser mejor cada día.
          </p>

          {/* CTA Buttons */}
          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {user ? (
              <Button size="lg" asChild className="gap-2">
                <Link href="#feed">
                  Explorar Contenido
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <>
                <Button size="lg" asChild className="gap-2">
                  <Link href="/registro">
                    Comenzar Ahora
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/login">Ya tengo cuenta</Link>
                </Button>
              </>
            )}
          </div>

          {/* Categories */}
          <div className="mb-12">
            <p className="mb-4 text-sm font-medium text-muted-foreground">Explora por categoría</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-all hover:scale-105 hover:shadow-md"
                >
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full ${cat.color} text-white`}>
                    <cat.icon className="h-3 w-3" />
                  </div>
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 md:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mb-1 flex items-center justify-center gap-2">
                  <stat.icon className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</span>
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
