"use client";

import React from "react"

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { getPostsByCategory, getPosts } from "@/lib/posts-store";
import { CATEGORIES } from "@/lib/types";
import type { Post, Category } from "@/lib/types";
import {
  BookOpen,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Heart,
  ArrowLeft,
} from "lucide-react";

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
  estudios: BookOpen,
  deporte: Dumbbell,
  tutoriales: PlayCircle,
  "trucos-mujeres": Sparkles,
  "lecciones-vida": Heart,
};

const categoryDescriptions: Record<Category, string> = {
  estudios: "Técnicas de estudio, consejos académicos y recursos educativos para mejorar tu rendimiento.",
  deporte: "Rutinas de ejercicio, consejos de nutrición y motivación para mantener un estilo de vida activo.",
  tutoriales: "Guías paso a paso, cursos y recursos para aprender nuevas habilidades.",
  "trucos-mujeres": "Consejos de belleza, moda, organización y bienestar para la mujer moderna.",
  "lecciones-vida": "Reflexiones, experiencias y sabiduría para crecer como persona.",
};

const categoryColors: Record<Category, string> = {
  estudios: "from-blue-500 to-blue-600",
  deporte: "from-green-500 to-green-600",
  tutoriales: "from-orange-500 to-orange-600",
  "trucos-mujeres": "from-pink-500 to-pink-600",
  "lecciones-vida": "from-red-500 to-red-600",
};

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  
  const category = CATEGORIES.find((c) => c.value === slug);
  
  useEffect(() => {
    // Initialize posts store (triggers version check and reset if needed)
    getPosts();
    
    if (category) {
      const categoryPosts = getPostsByCategory(category.value);
      setPosts(categoryPosts);
    }
  }, [category]);

  if (!category) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-foreground">Categoría no encontrada</h1>
            <Button onClick={() => router.push("/")}>Volver al inicio</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = categoryIcons[category.value];

  const loadPosts = () => {
    setPosts(getPostsByCategory(category.value));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className={`bg-gradient-to-r ${categoryColors[category.value]} py-16 text-white`}>
          <div className="container mx-auto px-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="mb-6 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver
            </Button>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                <Icon className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold md:text-4xl">{category.label}</h1>
                <p className="mt-2 max-w-2xl text-white/90">
                  {categoryDescriptions[category.value]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Posts */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">
                {posts.length} {posts.length === 1 ? "publicación" : "publicaciones"}
              </h2>
            </div>

            {posts.length > 0 ? (
              <div className="mx-auto grid max-w-4xl gap-6">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} onUpdate={loadPosts} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-secondary/50 py-16 text-center">
                <Icon className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  No hay publicaciones todavía
                </h3>
                <p className="text-muted-foreground">
                  Sé el primero en publicar contenido en esta categoría
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
