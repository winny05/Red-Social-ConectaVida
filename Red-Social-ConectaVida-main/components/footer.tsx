import Link from "next/link";
import {
  Instagram,
  Twitter,
  Youtube,
  MessageCircle,
  Music,
  BookOpen,
  Dumbbell,
  PlayCircle,
  Sparkles,
  Heart,
} from "lucide-react";

const categories = [
  { href: "/categoria/estudios", label: "Estudios", icon: BookOpen },
  { href: "/categoria/deporte", label: "Deporte", icon: Dumbbell },
  { href: "/categoria/tutoriales", label: "Tutoriales", icon: PlayCircle },
  { href: "/categoria/trucos-mujeres", label: "Trucos de Mujeres", icon: Sparkles },
  { href: "/categoria/lecciones-vida", label: "Lecciones de Vida", icon: Heart },
];

const platforms = [
  { label: "TikTok", icon: Music, href: "/plataforma/tiktok" },
  { label: "Instagram", icon: Instagram, href: "/plataforma/instagram" },
  { label: "WhatsApp", icon: MessageCircle, href: "/plataforma/whatsapp" },
  { label: "Twitter", icon: Twitter, href: "/plataforma/twitter" },
  { label: "YouTube", icon: Youtube, href: "/plataforma/youtube" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">C</span>
              </div>
              <span className="text-xl font-bold text-foreground">ConectaVida</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Tu red social para aprender, crecer y conectar. Contenido de valor sobre estudios, 
              deporte, tutoriales, belleza y lecciones de vida.
            </p>
            <p className="text-xs text-muted-foreground">
              Administrado por <span className="font-medium text-foreground">Ignacia Bibiana</span>
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Categorías</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <cat.icon className="h-4 w-4" />
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Plataformas</h3>
            <ul className="space-y-2">
              {platforms.map((platform) => (
                <li key={platform.href}>
                  <Link
                    href={platform.href}
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <platform.icon className="h-4 w-4" />
                    {platform.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/sobre-nosotros"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Términos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ConectaVida. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            {platforms.slice(0, 4).map((platform) => (
              <Link
                key={platform.label}
                href={platform.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <platform.icon className="h-5 w-5" />
                <span className="sr-only">{platform.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
