"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PostCard } from "@/components/post-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getPosts } from "@/lib/posts-store";
import { formatDate } from "@/lib/date-utils";
import type { Post } from "@/lib/types";
import { Shield, Calendar, Mail, Heart, MessageCircle, FileText } from "lucide-react";

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [likedPosts, setLikedPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      const allPosts = getPosts();
      setUserPosts(allPosts.filter((p) => p.authorId === user.id));
      setLikedPosts(allPosts.filter((p) => p.likes.includes(user.id)));
    }
  }, [user]);

  const loadPosts = () => {
    if (user) {
      const allPosts = getPosts();
      setUserPosts(allPosts.filter((p) => p.authorId === user.id));
      setLikedPosts(allPosts.filter((p) => p.likes.includes(user.id)));
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const totalLikes = userPosts.reduce((acc, post) => acc + post.likes.length, 0);
  const totalComments = userPosts.reduce((acc, post) => acc + post.comments.length, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        {/* Profile Header */}
        <section className="border-b border-border bg-card py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
              <Avatar className="h-24 w-24 md:h-32 md:w-32">
                <AvatarFallback className="bg-primary text-3xl text-primary-foreground md:text-4xl">
                  {user.username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col items-center gap-2 md:flex-row">
                  <h1 className="text-2xl font-bold text-foreground md:text-3xl">{user.username}</h1>
                  {user.isAdmin && (
                    <Badge className="gap-1 bg-primary/10 text-primary">
                      <Shield className="h-3 w-3" />
                      Administrador
                    </Badge>
                  )}
                </div>
                {user.bio && (
                  <p className="mt-2 text-muted-foreground">{user.bio}</p>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground md:justify-start">
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Miembro desde {formatDate(user.createdAt)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-card py-6">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">{userPosts.length}</span>
                </div>
                <p className="text-sm text-muted-foreground">Publicaciones</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">{totalLikes}</span>
                </div>
                <p className="text-sm text-muted-foreground">Likes Recibidos</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">{totalComments}</span>
                </div>
                <p className="text-sm text-muted-foreground">Comentarios</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-2">
              {/* User Posts */}
              <div>
                <h2 className="mb-6 text-xl font-semibold text-foreground">Mis Publicaciones</h2>
                {userPosts.length > 0 ? (
                  <div className="space-y-4">
                    {userPosts.map((post) => (
                      <PostCard key={post.id} post={post} onUpdate={loadPosts} />
                    ))}
                  </div>
                ) : (
                  <Card className="bg-card">
                    <CardContent className="py-12 text-center">
                      <FileText className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="text-muted-foreground">Aún no has publicado nada</p>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Liked Posts */}
              <div>
                <h2 className="mb-6 text-xl font-semibold text-foreground">Posts que me gustan</h2>
                {likedPosts.length > 0 ? (
                  <div className="space-y-4">
                    {likedPosts.map((post) => (
                      <PostCard key={post.id} post={post} onUpdate={loadPosts} />
                    ))}
                  </div>
                ) : (
                  <Card className="bg-card">
                    <CardContent className="py-12 text-center">
                      <Heart className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="text-muted-foreground">Aún no has dado like a ningún post</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
