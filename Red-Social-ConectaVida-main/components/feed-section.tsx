"use client";

import React from "react"

import { useState, useEffect } from "react";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPosts, getPostsByCategory, getPostsByPlatform } from "@/lib/posts-store";
import { CATEGORIES, PLATFORMS } from "@/lib/types";
import type { Post, Category, Platform } from "@/lib/types";
import {
  BookOpen,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Heart,
  Music,
  Instagram,
  MessageCircle,
  Twitter,
  Youtube,
  LayoutGrid,
} from "lucide-react";

const categoryIcons: Record<Category | "all", React.ComponentType<{ className?: string }>> = {
  all: LayoutGrid,
  estudios: BookOpen,
  deporte: Dumbbell,
  tutoriales: PlayCircle,
  "trucos-mujeres": Sparkles,
  "lecciones-vida": Heart,
};

const platformIcons: Record<Platform, React.ComponentType<{ className?: string }>> = {
  tiktok: Music,
  instagram: Instagram,
  whatsapp: MessageCircle,
  twitter: Twitter,
  youtube: Youtube,
};

export function FeedSection() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filterType, setFilterType] = useState<"category" | "platform">("category");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);

  const loadPosts = () => {
    if (filterType === "category") {
      if (selectedCategory === "all") {
        setPosts(getPosts());
      } else {
        setPosts(getPostsByCategory(selectedCategory));
      }
    } else {
      if (selectedPlatform) {
        setPosts(getPostsByPlatform(selectedPlatform));
      } else {
        setPosts(getPosts());
      }
    }
  };

  useEffect(() => {
    loadPosts();
  }, [selectedCategory, selectedPlatform, filterType]);

  return (
    <section id="feed" className="bg-secondary/30 py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground">
            Publicaciones Recientes
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Descubre el contenido más reciente de nuestra comunidad
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-col items-center gap-4">
          <Tabs value={filterType} onValueChange={(v) => setFilterType(v as "category" | "platform")}>
            <TabsList className="bg-card">
              <TabsTrigger value="category">Por Categoría</TabsTrigger>
              <TabsTrigger value="platform">Por Plataforma</TabsTrigger>
            </TabsList>
          </Tabs>

          {filterType === "category" ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
                className="gap-2"
              >
                <LayoutGrid className="h-4 w-4" />
                Todos
              </Button>
              {CATEGORIES.map((cat) => {
                const Icon = categoryIcons[cat.value];
                return (
                  <Button
                    key={cat.value}
                    variant={selectedCategory === cat.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(cat.value)}
                    className="gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {cat.label}
                  </Button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                variant={selectedPlatform === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPlatform(null)}
                className="gap-2"
              >
                <LayoutGrid className="h-4 w-4" />
                Todas
              </Button>
              {PLATFORMS.map((plat) => {
                const Icon = platformIcons[plat.value];
                return (
                  <Button
                    key={plat.value}
                    variant={selectedPlatform === plat.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedPlatform(plat.value)}
                    className="gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {plat.label}
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="mx-auto grid max-w-4xl gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onUpdate={loadPosts} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No hay publicaciones en esta categoría todavía.</p>
          </div>
        )}
      </div>
    </section>
  );
}
