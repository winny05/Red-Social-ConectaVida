import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Target,
  Eye,
  Heart,
  Users,
  BookOpen,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Shield,
} from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Educación",
    description: "Creemos en el poder transformador del conocimiento y el aprendizaje continuo.",
  },
  {
    icon: Heart,
    title: "Comunidad",
    description: "Fomentamos conexiones genuinas y el apoyo mutuo entre nuestros miembros.",
  },
  {
    icon: Sparkles,
    title: "Autenticidad",
    description: "Valoramos el contenido real y las experiencias genuinas de nuestra comunidad.",
  },
  {
    icon: Dumbbell,
    title: "Crecimiento",
    description: "Impulsamos el desarrollo personal, profesional y físico de cada persona.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold text-foreground md:text-5xl">
              Sobre ConectaVida
            </h1>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
              Somos una red social dedicada a compartir contenido de valor que inspira, 
              educa y conecta a personas con ganas de crecer.
            </p>
          </div>
        </section>

        {/* Admin Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <Card className="overflow-hidden bg-card">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="flex items-center justify-center bg-primary/10 p-8 md:w-1/3">
                      <div className="text-center">
                        <Avatar className="mx-auto h-32 w-32">
                          <AvatarFallback className="bg-primary text-4xl text-primary-foreground">
                            IB
                          </AvatarFallback>
                        </Avatar>
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary">
                          <Shield className="h-4 w-4" />
                          Administradora
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 p-8">
                      <h2 className="mb-2 text-2xl font-bold text-foreground">Ignacia Bibiana</h2>
                      <p className="mb-4 text-primary">Fundadora y Administradora</p>
                      <p className="leading-relaxed text-muted-foreground">
                        Apasionada por crear espacios donde las personas puedan aprender, crecer y 
                        conectar. Con años de experiencia en educación y desarrollo personal, 
                        Ignacia fundó ConectaVida con la misión de democratizar el acceso al 
                        contenido de calidad en temas de estudios, deporte, tutoriales, belleza 
                        y lecciones de vida.
                      </p>
                      <p className="mt-4 leading-relaxed text-muted-foreground">
                        &ldquo;Creo firmemente que cada persona tiene el potencial de transformar su vida. 
                        Mi objetivo es proporcionar las herramientas y el contenido necesario para 
                        que esa transformación sea posible.&rdquo;
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-secondary/30 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
              <Card className="bg-card">
                <CardContent className="p-8">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-foreground">Nuestra Misión</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Crear un espacio digital donde el contenido educativo, motivacional y 
                    práctico sea accesible para todos. Buscamos empoderar a nuestra comunidad 
                    con conocimientos que marquen una diferencia real en sus vidas.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardContent className="p-8">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Eye className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-foreground">Nuestra Visión</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Ser la red social de referencia en contenido de valor, donde millones 
                    de personas encuentren inspiración, conocimiento y una comunidad que 
                    los apoye en su camino hacia una vida más plena.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="mb-3 text-3xl font-bold text-foreground">Nuestros Valores</h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Los principios que guían todo lo que hacemos en ConectaVida
              </p>
            </div>
            <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <Card key={value.title} className="bg-card transition-shadow hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Users className="h-8 w-8" />
                  <span className="text-4xl font-bold">10K+</span>
                </div>
                <p className="mt-2 text-primary-foreground/80">Usuarios Activos</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <PlayCircle className="h-8 w-8" />
                  <span className="text-4xl font-bold">50K+</span>
                </div>
                <p className="mt-2 text-primary-foreground/80">Publicaciones</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <Heart className="h-8 w-8" />
                  <span className="text-4xl font-bold">100K+</span>
                </div>
                <p className="mt-2 text-primary-foreground/80">Interacciones</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
