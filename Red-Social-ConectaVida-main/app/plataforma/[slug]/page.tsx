"use client";

import React from "react"

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { getPostsByPlatform, getPosts } from "@/lib/posts-store";
import { PLATFORMS } from "@/lib/types";
import type { Post, Platform } from "@/lib/types";
import {
  Music,
  Instagram,
  MessageCircle,
  Twitter,
  Youtube,
  ArrowLeft,
} from "lucide-react";

const platformIcons: Record<Platform, React.ComponentType<{ className?: string }>> = {
  tiktok: Music,
  instagram: Instagram,
  whatsapp: MessageCircle,
  twitter: Twitter,
  youtube: Youtube,
};

const platformDescriptions: Record<Platform, string> = {
  tiktok: "Videos cortos, tendencias virales y contenido entretenido en formato vertical.",
  instagram: "Fotos inspiradoras, reels creativos y stories para tu día a día.",
  whatsapp: "Estados motivacionales, mensajes útiles y contenido para compartir.",
  twitter: "Hilos informativos, reflexiones profundas y debates constructivos.",
  youtube: "Tutoriales completos, documentales y contenido de larga duración.",
};

const platformColors: Record<Platform, string> = {
  tiktok: "from-gray-900 to-gray-700",
  instagram: "from-purple-500 to-pink-500",
  whatsapp: "from-green-500 to-green-600",
  twitter: "from-sky-400 to-sky-600",
  youtube: "from-red-500 to-red-700",
};

export default function PlatformPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  
  const platform = PLATFORMS.find((p) => p.value === slug);
  
  useEffect(() => {
    // Initialize posts store (this triggers version check and reset if needed)
    getPosts();
    
    if (platform) {
      const platformPosts = getPostsByPlatform(platform.value);
      setPosts(platformPosts);
    }
  }, [platform]);

  if (!platform) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-bold text-foreground">Plataforma no encontrada</h1>
            <Button onClick={() => router.push("/")}>Volver al inicio</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = platformIcons[platform.value];

  const loadPosts = () => {
    setPosts(getPostsByPlatform(platform.value));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className={`bg-gradient-to-r ${platformColors[platform.value]} py-16 text-white`}>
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
                <h1 className="text-3xl font-bold md:text-4xl">{platform.label}</h1>
                <p className="mt-2 max-w-2xl text-white/90">
                  {platformDescriptions[platform.value]}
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
                  Sé el primero en publicar contenido para esta plataforma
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
