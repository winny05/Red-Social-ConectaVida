import type { Post, Comment, Category, Platform } from './types';

const POSTS_KEY = 'conectavida_posts';

// Sample initial posts - covering ALL platforms and categories
const INITIAL_POSTS: Post[] = [
  // INSTAGRAM posts
  {
    id: 'post-1',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Técnicas de estudio efectivas para universitarios',
    content: '¡Hola comunidad! Hoy les comparto 5 técnicas de estudio que me ayudaron a mejorar mis calificaciones: 1. Método Pomodoro, 2. Mapas mentales, 3. Repaso espaciado, 4. Técnica Feynman, 5. Active Recall. ¿Cuál es tu favorita?',
    category: 'estudios',
    platform: 'instagram',
    likes: ['user-1', 'user-2'],
    comments: [],
    shares: 15,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'post-ig-2',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Skincare matutino en 5 pasos',
    content: 'Tu rutina de skincare no tiene que ser complicada. Estos 5 pasos te darán una piel radiante: 1. Limpiador suave, 2. Tónico hidratante, 3. Sérum de vitamina C, 4. Hidratante, 5. Protector solar SPF 50. ¡Tu piel te lo agradecerá!',
    category: 'trucos-mujeres',
    platform: 'instagram',
    likes: ['user-3'],
    comments: [],
    shares: 34,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  // YOUTUBE posts
  {
    id: 'post-2',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Rutina de ejercicios en casa - 15 minutos',
    content: 'No necesitas ir al gym para mantenerte en forma. Esta rutina de 15 minutos incluye: sentadillas, flexiones, plancha, burpees y jumping jacks. ¡Ideal para empezar el día con energía!',
    category: 'deporte',
    platform: 'youtube',
    likes: ['user-1'],
    comments: [],
    shares: 28,
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'post-5',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Cómo crear tu primer proyecto en Python',
    content: 'Tutorial completo para principiantes: instalación de Python, configuración del entorno, primer programa "Hola Mundo", y un proyecto práctico de calculadora. ¡Aprender a programar nunca fue tan fácil!',
    category: 'tutoriales',
    platform: 'youtube',
    likes: [],
    comments: [],
    shares: 56,
    createdAt: new Date(Date.now() - 18000000).toISOString(),
  },
  {
    id: 'post-yt-3',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Curso completo de Excel desde cero',
    content: 'Aprende Excel de manera profesional. En este video cubrimos: fórmulas básicas, tablas dinámicas, gráficos, funciones BUSCARV, y macros. Perfecto para mejorar tu CV y productividad laboral.',
    category: 'tutoriales',
    platform: 'youtube',
    likes: ['user-2', 'user-4'],
    comments: [],
    shares: 78,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
  // TIKTOK posts
  {
    id: 'post-3',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Tutorial: Maquillaje natural para el día',
    content: 'Un maquillaje sencillo pero elegante para el día a día. Productos usados: base ligera, corrector, rubor en crema, máscara de pestañas y lip gloss. El secreto está en la hidratación previa.',
    category: 'trucos-mujeres',
    platform: 'tiktok',
    likes: ['user-1', 'user-3', 'user-5'],
    comments: [],
    shares: 42,
    createdAt: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: 'post-tk-2',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Baile cardio - Quema 300 calorías',
    content: '¡Muévete al ritmo de la música! Esta rutina de baile cardio es super divertida y efectiva. No importa si no sabes bailar, solo sigue los pasos y disfruta. ¡En 20 minutos quemarás hasta 300 calorías!',
    category: 'deporte',
    platform: 'tiktok',
    likes: ['user-2'],
    comments: [],
    shares: 95,
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'post-tk-3',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Hack de estudio: técnica 52-17',
    content: 'La ciencia dice que 52 minutos de estudio + 17 de descanso es la combinación perfecta. Probé esta técnica por una semana y mis notas mejoraron increíblemente. ¡Inténtalo!',
    category: 'estudios',
    platform: 'tiktok',
    likes: [],
    comments: [],
    shares: 67,
    createdAt: new Date(Date.now() - 259200000).toISOString(),
  },
  // TWITTER posts
  {
    id: 'post-4',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'La importancia de decir "no"',
    content: 'Una de las lecciones más valiosas que he aprendido es que decir "no" no te hace mala persona. Establece límites saludables, prioriza tu bienestar y recuerda: no puedes servir de una taza vacía.',
    category: 'lecciones-vida',
    platform: 'twitter',
    likes: ['user-1', 'user-2', 'user-3', 'user-4'],
    comments: [],
    shares: 89,
    createdAt: new Date(Date.now() - 14400000).toISOString(),
  },
  {
    id: 'post-tw-2',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Hilo: 10 hábitos de personas exitosas',
    content: '1. Madrugan y tienen rutinas matutinas\n2. Leen constantemente\n3. Hacen ejercicio\n4. Meditan o practican mindfulness\n5. Planifican su día\n6. Aprenden de sus errores\n7. Rodean de personas positivas\n8. Descansan adecuadamente\n9. Son disciplinados\n10. Nunca dejan de aprender',
    category: 'lecciones-vida',
    platform: 'twitter',
    likes: ['user-5'],
    comments: [],
    shares: 156,
    createdAt: new Date(Date.now() - 129600000).toISOString(),
  },
  {
    id: 'post-tw-3',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Reflexión del día sobre el fracaso',
    content: 'El fracaso no es lo opuesto al éxito, es parte del camino hacia él. Cada error es una lección, cada caída una oportunidad de levantarte más fuerte. No temas equivocarte, teme no intentarlo.',
    category: 'lecciones-vida',
    platform: 'twitter',
    likes: [],
    comments: [],
    shares: 203,
    createdAt: new Date(Date.now() - 345600000).toISOString(),
  },
  // WHATSAPP posts
  {
    id: 'post-wa-1',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Buenos días motivacional',
    content: 'Cada mañana tienes dos opciones: seguir durmiendo y soñar, o despertar y perseguir tus sueños. ¡Hoy es un gran día para empezar! Comparte este mensaje con alguien que necesite motivación.',
    category: 'lecciones-vida',
    platform: 'whatsapp',
    likes: ['user-1', 'user-2', 'user-3'],
    comments: [],
    shares: 234,
    createdAt: new Date(Date.now() - 21600000).toISOString(),
  },
  {
    id: 'post-wa-2',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Receta rápida: Smoothie energizante',
    content: 'Para tus mañanas ocupadas: 1 plátano + 1 taza de espinacas + 1/2 taza de frutos rojos + 1 cda de mantequilla de maní + leche de almendras. Licúa y listo. ¡Energía para todo el día!',
    category: 'tutoriales',
    platform: 'whatsapp',
    likes: ['user-4'],
    comments: [],
    shares: 89,
    createdAt: new Date(Date.now() - 64800000).toISOString(),
  },
  {
    id: 'post-wa-3',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Tip de organización para el hogar',
    content: 'La regla de los 2 minutos: si algo toma menos de 2 minutos hacerlo, hazlo ahora. Esto aplica para lavar un plato, colgar la ropa, responder un mensaje. ¡Tu casa estará siempre ordenada!',
    category: 'trucos-mujeres',
    platform: 'whatsapp',
    likes: [],
    comments: [],
    shares: 145,
    createdAt: new Date(Date.now() - 151200000).toISOString(),
  },
  {
    id: 'post-wa-4',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Dato deportivo del día',
    content: 'Sabías que caminar 10,000 pasos al día equivale a quemar aproximadamente 400-500 calorías? No necesitas un gimnasio, solo constancia. Empieza hoy: sube escaleras, camina mientras hablas por teléfono.',
    category: 'deporte',
    platform: 'whatsapp',
    likes: ['user-1', 'user-5'],
    comments: [],
    shares: 78,
    createdAt: new Date(Date.now() - 216000000).toISOString(),
  },
  {
    id: 'post-wa-5',
    authorId: 'admin-001',
    authorName: 'Ignacia Bibiana',
    title: 'Consejo de estudio para compartir',
    content: 'Antes de un examen: repasa tus notas justo antes de dormir. Tu cerebro procesa y consolida la información durante el sueño. Al despertar, haz un repaso rápido. ¡Funciona increíble!',
    category: 'estudios',
    platform: 'whatsapp',
    likes: [],
    comments: [],
    shares: 167,
    createdAt: new Date(Date.now() - 302400000).toISOString(),
  },
];

const POSTS_VERSION_KEY = 'conectavida_posts_version';
const CURRENT_VERSION = '2.0'; // Increment this when INITIAL_POSTS changes

export function getPosts(): Post[] {
  if (typeof window === 'undefined') return INITIAL_POSTS;
  
  const storedVersion = localStorage.getItem(POSTS_VERSION_KEY);
  const stored = localStorage.getItem(POSTS_KEY);
  
  // Reset if version changed or no data
  if (!stored || storedVersion !== CURRENT_VERSION) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(INITIAL_POSTS));
    localStorage.setItem(POSTS_VERSION_KEY, CURRENT_VERSION);
    return INITIAL_POSTS;
  }
  
  return JSON.parse(stored);
}

export function resetPosts(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(POSTS_KEY, JSON.stringify(INITIAL_POSTS));
  localStorage.setItem(POSTS_VERSION_KEY, CURRENT_VERSION);
}

export function getPostsByCategory(category: Category): Post[] {
  return getPosts().filter(p => p.category === category);
}

export function getPostsByPlatform(platform: Platform): Post[] {
  return getPosts().filter(p => p.platform === platform);
}

export function getPostById(id: string): Post | undefined {
  return getPosts().find(p => p.id === id);
}

export function createPost(post: Omit<Post, 'id' | 'createdAt' | 'likes' | 'comments' | 'shares'>): Post {
  const posts = getPosts();
  const newPost: Post = {
    ...post,
    id: `post-${Date.now()}`,
    likes: [],
    comments: [],
    shares: 0,
    createdAt: new Date().toISOString(),
  };
  posts.unshift(newPost);
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return newPost;
}

export function updatePost(id: string, updates: Partial<Post>): Post | null {
  const posts = getPosts();
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  posts[index] = { ...posts[index], ...updates };
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return posts[index];
}

export function deletePost(id: string): boolean {
  const posts = getPosts();
  const filtered = posts.filter(p => p.id !== id);
  if (filtered.length === posts.length) return false;
  
  localStorage.setItem(POSTS_KEY, JSON.stringify(filtered));
  return true;
}

export function toggleLike(postId: string, userId: string): Post | null {
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  
  const likeIndex = post.likes.indexOf(userId);
  if (likeIndex === -1) {
    post.likes.push(userId);
  } else {
    post.likes.splice(likeIndex, 1);
  }
  
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return post;
}

export function addComment(postId: string, comment: Omit<Comment, 'id' | 'createdAt'>): Post | null {
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  
  const newComment: Comment = {
    ...comment,
    id: `comment-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  post.comments.push(newComment);
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return post;
}

export function sharePost(postId: string): Post | null {
  const posts = getPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  
  post.shares += 1;
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  return post;
}
