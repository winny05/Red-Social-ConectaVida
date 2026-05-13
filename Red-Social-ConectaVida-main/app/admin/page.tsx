"use client";

import React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { getPosts, createPost, updatePost, deletePost } from "@/lib/posts-store";
import { CATEGORIES, PLATFORMS } from "@/lib/types";
import type { Post, Category, Platform } from "@/lib/types";
import { formatDate } from "@/lib/date-utils";
import {
  Plus,
  Edit2,
  Trash2,
  Users,
  FileText,
  TrendingUp,
  Shield,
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
  LayoutDashboard,
  Search,
} from "lucide-react";

const categoryIcons: Record<Category, React.ComponentType<{ className?: string }>> = {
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

const Loading = () => null;

export default function AdminPage() {
  const { user, isAdmin, isLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  
  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formCategory, setFormCategory] = useState<Category>("estudios");
  const [formPlatform, setFormPlatform] = useState<Platform>("instagram");

  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      router.push("/login");
    }
  }, [user, isAdmin, isLoading, router]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = () => {
    setPosts(getPosts());
  };

  const resetForm = () => {
    setFormTitle("");
    setFormContent("");
    setFormCategory("estudios");
    setFormPlatform("instagram");
    setEditingPost(null);
  };

  const handleCreatePost = () => {
    if (!formTitle.trim() || !formContent.trim()) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    createPost({
      authorId: user!.id,
      authorName: user!.username,
      authorAvatar: user?.avatar,
      title: formTitle,
      content: formContent,
      category: formCategory,
      platform: formPlatform,
    });

    toast({
      title: "Publicación creada",
      description: "El contenido se ha publicado exitosamente",
    });

    resetForm();
    setIsCreateDialogOpen(false);
    loadPosts();
  };

  const handleEditPost = () => {
    if (!editingPost || !formTitle.trim() || !formContent.trim()) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    updatePost(editingPost.id, {
      title: formTitle,
      content: formContent,
      category: formCategory,
      platform: formPlatform,
    });

    toast({
      title: "Publicación actualizada",
      description: "Los cambios se han guardado exitosamente",
    });

    resetForm();
    loadPosts();
  };

  const handleDeletePost = (postId: string) => {
    deletePost(postId);
    toast({
      title: "Publicación eliminada",
      description: "El contenido se ha eliminado exitosamente",
    });
    loadPosts();
  };

  const openEditDialog = (post: Post) => {
    setEditingPost(post);
    setFormTitle(post.title);
    setFormContent(post.content);
    setFormCategory(post.category);
    setFormPlatform(post.platform);
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Stats
  const totalLikes = posts.reduce((acc, post) => acc + post.likes.length, 0);
  const totalComments = posts.reduce((acc, post) => acc + post.comments.length, 0);
  const totalShares = posts.reduce((acc, post) => acc + post.shares, 0);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-secondary/30">
        {/* Header */}
        <section className="border-b border-border bg-card py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary">
                  <Shield className="h-7 w-7 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Panel de Administración</h1>
                  <p className="text-muted-foreground">
                    Bienvenida, <span className="font-medium text-foreground">{user.username}</span>
                  </p>
                </div>
              </div>
              <Suspense fallback={<Loading />}>
                <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Nueva Publicación
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl bg-card">
                    <DialogHeader>
                      <DialogTitle>Crear Nueva Publicación</DialogTitle>
                      <DialogDescription>
                        Completa los campos para publicar nuevo contenido
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="title">Título</Label>
                        <Input
                          id="title"
                          placeholder="Escribe un título atractivo..."
                          value={formTitle}
                          onChange={(e) => setFormTitle(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="content">Contenido</Label>
                        <Textarea
                          id="content"
                          placeholder="Escribe el contenido de tu publicación..."
                          className="min-h-[150px]"
                          value={formContent}
                          onChange={(e) => setFormContent(e.target.value)}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label>Categoría</Label>
                          <Select value={formCategory} onValueChange={(v) => setFormCategory(v as Category)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {CATEGORIES.map((cat) => (
                                <SelectItem key={cat.value} value={cat.value}>
                                  {cat.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Plataforma</Label>
                          <Select value={formPlatform} onValueChange={(v) => setFormPlatform(v as Platform)}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {PLATFORMS.map((plat) => (
                                <SelectItem key={plat.value} value={plat.value}>
                                  {plat.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                        Cancelar
                      </Button>
                      <Button onClick={handleCreatePost}>Publicar</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </Suspense>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8">
          <Tabs defaultValue="dashboard" className="space-y-6">
            <TabsList className="bg-card">
              <TabsTrigger value="dashboard" className="gap-2">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="posts" className="gap-2">
                <FileText className="h-4 w-4" />
                Publicaciones
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-card">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Publicaciones
                    </CardTitle>
                    <FileText className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{posts.length}</div>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Likes
                    </CardTitle>
                    <Heart className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{totalLikes}</div>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Comentarios
                    </CardTitle>
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{totalComments}</div>
                  </CardContent>
                </Card>
                <Card className="bg-card">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Compartidos
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{totalShares}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Category Stats */}
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle>Publicaciones por Categoría</CardTitle>
                  <CardDescription>Distribución del contenido por categorías</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {CATEGORIES.map((cat) => {
                      const count = posts.filter((p) => p.category === cat.value).length;
                      const percentage = posts.length > 0 ? (count / posts.length) * 100 : 0;
                      const Icon = categoryIcons[cat.value];
                      return (
                        <div key={cat.value} className="flex items-center gap-4">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${cat.color} text-white`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <div className="mb-1 flex items-center justify-between">
                              <span className="text-sm font-medium text-foreground">{cat.label}</span>
                              <span className="text-sm text-muted-foreground">{count}</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-secondary">
                              <div
                                className={`h-full ${cat.color} transition-all`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="posts" className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar publicaciones..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-card pl-10"
                />
              </div>

              {/* Posts List */}
              <div className="space-y-4">
                {filteredPosts.map((post) => {
                  const CategoryIcon = categoryIcons[post.category];
                  const PlatformIcon = platformIcons[post.platform];
                  return (
                    <Card key={post.id} className="bg-card">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="gap-1">
                                <CategoryIcon className="h-3 w-3" />
                                {CATEGORIES.find((c) => c.value === post.category)?.label}
                              </Badge>
                              <Badge variant="outline" className="gap-1">
                                <PlatformIcon className="h-3 w-3" />
                                {PLATFORMS.find((p) => p.value === post.platform)?.label}
                              </Badge>
                            </div>
                            <h3 className="font-semibold text-foreground">{post.title}</h3>
                            <p className="line-clamp-2 text-sm text-muted-foreground">{post.content}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{formatDate(post.createdAt)}</span>
                              <span>{post.likes.length} likes</span>
                              <span>{post.comments.length} comentarios</span>
                              <span>{post.shares} compartidos</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Suspense fallback={<Loading />}>
                              <Dialog
                                open={editingPost?.id === post.id}
                                onOpenChange={(open) => {
                                  if (!open) resetForm();
                                }}
                              >
                                <DialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => openEditDialog(post)}
                                  >
                                    <Edit2 className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl bg-card">
                                  <DialogHeader>
                                    <DialogTitle>Editar Publicación</DialogTitle>
                                    <DialogDescription>
                                      Modifica los campos que desees actualizar
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="grid gap-4 py-4">
                                    <div className="grid gap-2">
                                      <Label htmlFor="edit-title">Título</Label>
                                      <Input
                                        id="edit-title"
                                        value={formTitle}
                                        onChange={(e) => setFormTitle(e.target.value)}
                                      />
                                    </div>
                                    <div className="grid gap-2">
                                      <Label htmlFor="edit-content">Contenido</Label>
                                      <Textarea
                                        id="edit-content"
                                        className="min-h-[150px]"
                                        value={formContent}
                                        onChange={(e) => setFormContent(e.target.value)}
                                      />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="grid gap-2">
                                        <Label>Categoría</Label>
                                        <Select
                                          value={formCategory}
                                          onValueChange={(v) => setFormCategory(v as Category)}
                                        >
                                          <SelectTrigger>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent>
                                            {CATEGORIES.map((cat) => (
                                              <SelectItem key={cat.value} value={cat.value}>
                                                {cat.label}
                                              </SelectItem>
                                            ))}
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div className="grid gap-2">
                                        <Label>Plataforma</Label>
                                        <Select
                                          value={formPlatform}
                                          onValueChange={(v) => setFormPlatform(v as Platform)}
                                        >
                                          <SelectTrigger>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent>
                                            {PLATFORMS.map((plat) => (
                                              <SelectItem key={plat.value} value={plat.value}>
                                                {plat.label}
                                              </SelectItem>
                                            ))}
                                          </SelectContent>
                                        </Select>
                                      </div>
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button variant="outline" onClick={resetForm}>
                                      Cancelar
                                    </Button>
                                    <Button onClick={handleEditPost}>Guardar Cambios</Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                            </Suspense>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-card">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Eliminar publicación</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Esta acción no se puede deshacer. Se eliminará permanentemente la publicación.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDeletePost(post.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Eliminar
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
