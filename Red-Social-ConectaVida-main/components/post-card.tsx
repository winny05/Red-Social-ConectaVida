"use client";

import React from "react"

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Heart,
  MessageCircle,
  Share2,
  BookOpen,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Music,
  Instagram,
  Twitter,
  Youtube,
  Send,
} from "lucide-react";
import type { Post, Category, Platform } from "@/lib/types";
import { toggleLike, addComment, sharePost } from "@/lib/posts-store";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "@/lib/date-utils";

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
  estudios: BookOpen,
  deporte: Dumbbell,
  tutoriales: PlayCircle,
  "trucos-mujeres": Sparkles,
  "lecciones-vida": Heart,
};

const categoryColors: Record<Category, string> = {
  estudios: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  deporte: "bg-green-500/10 text-green-600 border-green-500/20",
  tutoriales: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  "trucos-mujeres": "bg-pink-500/10 text-pink-600 border-pink-500/20",
  "lecciones-vida": "bg-red-500/10 text-red-600 border-red-500/20",
};

const categoryLabels: Record<Category, string> = {
  estudios: "Estudios",
  deporte: "Deporte",
  tutoriales: "Tutoriales",
  "trucos-mujeres": "Trucos de Mujeres",
  "lecciones-vida": "Lecciones de Vida",
};

const platformIcons: Record<Platform, React.ComponentType<{ className?: string }>> = {
  tiktok: Music,
  instagram: Instagram,
  whatsapp: MessageCircle,
  twitter: Twitter,
  youtube: Youtube,
};

const platformColors: Record<Platform, string> = {
  tiktok: "bg-foreground text-background",
  instagram: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
  whatsapp: "bg-green-500 text-white",
  twitter: "bg-sky-500 text-white",
  youtube: "bg-red-600 text-white",
};

interface PostCardProps {
  post: Post;
  onUpdate?: () => void;
}

export function PostCard({ post, onUpdate }: PostCardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [localPost, setLocalPost] = useState(post);

  const CategoryIcon = categoryIcons[post.category];
  const PlatformIcon = platformIcons[post.platform];

  const isLiked = user ? localPost.likes.includes(user.id) : false;

  const handleLike = () => {
    if (!user) {
      toast({
        title: "Inicia sesión",
        description: "Necesitas iniciar sesión para dar like",
        variant: "destructive",
      });
      return;
    }
    const updated = toggleLike(post.id, user.id);
    if (updated) {
      setLocalPost(updated);
      onUpdate?.();
    }
  };

  const handleComment = () => {
    if (!user) {
      toast({
        title: "Inicia sesión",
        description: "Necesitas iniciar sesión para comentar",
        variant: "destructive",
      });
      return;
    }
    if (!commentText.trim()) return;

    const updated = addComment(post.id, {
      authorId: user.id,
      authorName: user.username,
      authorAvatar: user.avatar,
      content: commentText,
    });
    if (updated) {
      setLocalPost(updated);
      setCommentText("");
      onUpdate?.();
    }
  };

  const handleShare = () => {
    const updated = sharePost(post.id);
    if (updated) {
      setLocalPost(updated);
      toast({
        title: "Compartido",
        description: "Contenido compartido exitosamente",
      });
      onUpdate?.();
    }
  };

  return (
    <Card className="overflow-hidden border-border bg-card transition-shadow hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {post.authorName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">{post.authorName}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(post.createdAt)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={`${categoryColors[post.category]} border`}>
              <CategoryIcon className="mr-1 h-3 w-3" />
              {categoryLabels[post.category]}
            </Badge>
            <div className={`flex h-6 w-6 items-center justify-center rounded-full ${platformColors[post.platform]}`}>
              <PlatformIcon className="h-3 w-3" />
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">{post.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{post.content}</p>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 border-t border-border pt-4">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={isLiked ? "text-red-500 hover:text-red-600" : "text-muted-foreground"}
            >
              <Heart className={`mr-1 h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
              {localPost.likes.length}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className="text-muted-foreground"
            >
              <MessageCircle className="mr-1 h-4 w-4" />
              {localPost.comments.length}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="text-muted-foreground"
            >
              <Share2 className="mr-1 h-4 w-4" />
              {localPost.shares}
            </Button>
          </div>
          <Link
            href={`/categoria/${post.category}`}
            className="text-xs text-primary hover:underline"
          >
            Ver más de {categoryLabels[post.category]}
          </Link>
        </div>

        {showComments && (
          <div className="w-full space-y-3">
            {localPost.comments.length > 0 && (
              <div className="space-y-2">
                {localPost.comments.map((comment) => (
                  <div key={comment.id} className="flex gap-2 rounded-lg bg-secondary/50 p-3">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="bg-primary/20 text-xs text-primary">
                        {comment.authorName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-foreground">{comment.authorName}</p>
                      <p className="text-xs text-muted-foreground">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {user && (
              <div className="flex gap-2">
                <Textarea
                  placeholder="Escribe un comentario..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="min-h-[60px] resize-none bg-secondary/30 text-sm"
                />
                <Button size="icon" onClick={handleComment} disabled={!commentText.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
