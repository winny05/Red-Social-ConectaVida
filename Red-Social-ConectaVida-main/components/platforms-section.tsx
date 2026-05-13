import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import {
  Music,
  Instagram,
  MessageCircle,
  Twitter,
  Youtube,
} from "lucide-react";

const platforms = [
  {
    name: "TikTok",
    icon: Music,
    href: "/plataforma/tiktok",
    description: "Videos cortos y tendencias",
    gradient: "from-gray-900 to-gray-700",
    textColor: "text-white",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "/plataforma/instagram",
    description: "Fotos y reels inspiradores",
    gradient: "from-purple-500 to-pink-500",
    textColor: "text-white",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "/plataforma/whatsapp",
    description: "Estados y mensajes útiles",
    gradient: "from-green-500 to-green-600",
    textColor: "text-white",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "/plataforma/twitter",
    description: "Hilos y reflexiones",
    gradient: "from-sky-400 to-sky-600",
    textColor: "text-white",
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "/plataforma/youtube",
    description: "Tutoriales y documentales",
    gradient: "from-red-500 to-red-700",
    textColor: "text-white",
  },
];

export function PlatformsSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground">
            Contenido Multiplataforma
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Encuentra contenido adaptado para tu plataforma favorita. Desde TikToks virales 
            hasta tutoriales de YouTube, tenemos lo que necesitas.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {platforms.map((platform) => (
            <Link key={platform.name} href={platform.href}>
              <Card className="group h-full overflow-hidden border-0 transition-all hover:scale-105 hover:shadow-xl">
                <CardContent className={`flex h-full flex-col items-center justify-center bg-gradient-to-br ${platform.gradient} p-6 ${platform.textColor}`}>
                  <platform.icon className="mb-3 h-10 w-10 transition-transform group-hover:scale-110" />
                  <h3 className="mb-1 text-lg font-semibold">{platform.name}</h3>
                  <p className="text-center text-sm opacity-90">{platform.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
