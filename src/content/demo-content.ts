import type { Locale } from "@/i18n/routing";

/**
 * Starter editorial content.
 *
 * These records keep the database-backed components populated until JOLA
 * supplies its own news and family quotes. They are flagged with `isDemo: true`
 * so they can be replaced or unpublished from the admin panel.
 */

export type DemoStory = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  locale: Locale;
  publishedAt: Date;
  isDemo: true;
};

export type DemoTestimonial = {
  author: string;
  content: string;
  locale: Locale;
  sortOrder: number;
  isDemo: true;
};

const storyImages = {
  learning: "/images/stories/learning-in-action.jpeg",
  moments: "/images/stories/jola-moments.jpeg",
  stallions: "/images/stories/meet-our-stallions.jpeg",
};

export const demoStories: DemoStory[] = [
  {
    title: "Learning in Action",
    slug: "learning-in-action",
    category: "Learning",
    excerpt:
      "How JOLA students learn by doing: curiosity, collaboration and hands-on projects.",
    content:
      "At JOLA, learning is active. Students explore ideas through projects that connect the classroom to the world around them, asking questions, testing answers and sharing what they discover.\n\nSTEAM experiences bring science, technology, engineering, arts and mathematics together. Working in small groups, students design, build, revise and present, developing both academic skills and the confidence to try again.\n\nTeachers guide each step with high expectations and close support, so every student is challenged and accompanied.",
    image: storyImages.learning,
    locale: "en",
    publishedAt: new Date("2026-01-15T12:00:00.000Z"),
    isDemo: true,
  },
  {
    title: "JOLA Moments",
    slug: "jola-moments",
    category: "Community",
    excerpt:
      "The small moments that build a strong, close-knit school community.",
    content:
      "Community is part of everyday life at JOLA. Assemblies, shared projects and celebrations give students the chance to connect across grade levels and to recognize the effort and talent of their peers.\n\nThese moments matter. They help students feel known, build friendships and learn to contribute to something larger than themselves.\n\nFamilies are part of this community too, accompanying each stage of the journey and celebrating every achievement along the way.",
    image: storyImages.moments,
    locale: "en",
    publishedAt: new Date("2026-01-08T12:00:00.000Z"),
    isDemo: true,
  },
  {
    title: "Meet Our Stallions",
    slug: "meet-our-stallions",
    category: "Student life",
    excerpt:
      "The spirit behind the JOLA Stallions: strength, determination and pride.",
    content:
      "The Stallion is the symbol of the JOLA spirit. It represents strength, determination, nobility and perseverance — qualities we encourage in every student.\n\nThrough academics, arts, sports and service, students discover what they are capable of and learn to keep moving forward, even when something is difficult.\n\nBeing a Stallion means belonging to a community that supports you and celebrates your growth.",
    image: storyImages.stallions,
    locale: "en",
    publishedAt: new Date("2026-01-01T12:00:00.000Z"),
    isDemo: true,
  },
  {
    title: "Aprender en acción",
    slug: "learning-in-action",
    category: "Aprendizaje",
    excerpt:
      "Así aprenden los estudiantes de JOLA: curiosidad, colaboración y proyectos prácticos.",
    content:
      "En JOLA el aprendizaje es activo. Los estudiantes exploran ideas a través de proyectos que conectan el aula con el mundo que los rodea: preguntan, prueban respuestas y comparten lo que descubren.\n\nLas experiencias STEAM integran ciencia, tecnología, ingeniería, arte y matemática. Trabajando en grupos pequeños, los estudiantes diseñan, construyen, revisan y presentan, desarrollando habilidades académicas y la confianza para volver a intentarlo.\n\nLos profesores acompañan cada paso con altas expectativas y un apoyo cercano, para que cada estudiante se sienta desafiado y acompañado.",
    image: storyImages.learning,
    locale: "es",
    publishedAt: new Date("2026-01-15T12:00:00.000Z"),
    isDemo: true,
  },
  {
    title: "Momentos JOLA",
    slug: "jola-moments",
    category: "Comunidad",
    excerpt:
      "Los pequeños momentos que construyen una comunidad cercana y sólida.",
    content:
      "La comunidad es parte de la vida diaria en JOLA. Los actos, los proyectos compartidos y las celebraciones dan a los estudiantes la oportunidad de conectar entre niveles y reconocer el esfuerzo y el talento de sus compañeros.\n\nEstos momentos importan. Ayudan a que cada estudiante se sienta conocido, construya amistades y aprenda a aportar a algo más grande que sí mismo.\n\nLas familias también forman parte de esta comunidad, acompañando cada etapa del camino y celebrando cada logro.",
    image: storyImages.moments,
    locale: "es",
    publishedAt: new Date("2026-01-08T12:00:00.000Z"),
    isDemo: true,
  },
  {
    title: "Conoce a nuestros Stallions",
    slug: "meet-our-stallions",
    category: "Vida estudiantil",
    excerpt:
      "El espíritu de los JOLA Stallions: fuerza, determinación y orgullo.",
    content:
      "El Stallion es el símbolo del espíritu JOLA. Representa la fuerza, la determinación, la nobleza y la perseverancia: cualidades que fomentamos en cada estudiante.\n\nA través de lo académico, el arte, el deporte y el servicio, los estudiantes descubren de lo que son capaces y aprenden a seguir adelante, incluso cuando algo es difícil.\n\nSer un Stallion significa pertenecer a una comunidad que te apoya y celebra tu crecimiento.",
    image: storyImages.stallions,
    locale: "es",
    publishedAt: new Date("2026-01-01T12:00:00.000Z"),
    isDemo: true,
  },
];

export const demoTestimonials: DemoTestimonial[] = [
  {
    author: "JOLA Parent",
    content:
      "We chose JOLA because we wanted a school where our child would be challenged academically while also being supported as a person.",
    locale: "en",
    sortOrder: 1,
    isDemo: true,
  },
  {
    author: "JOLA Parent",
    content:
      "We appreciate the close relationship between teachers and students.",
    locale: "en",
    sortOrder: 2,
    isDemo: true,
  },
  {
    author: "JOLA Parent",
    content:
      "Our child feels known, supported and encouraged to grow.",
    locale: "en",
    sortOrder: 3,
    isDemo: true,
  },
  {
    author: "Familia JOLA",
    content:
      "Elegimos JOLA porque buscábamos un colegio donde nuestro hijo fuera desafiado académicamente y, al mismo tiempo, acompañado como persona.",
    locale: "es",
    sortOrder: 1,
    isDemo: true,
  },
  {
    author: "Familia JOLA",
    content:
      "Valoramos la relación cercana entre profesores y estudiantes.",
    locale: "es",
    sortOrder: 2,
    isDemo: true,
  },
  {
    author: "Familia JOLA",
    content:
      "Nuestro hijo se siente conocido, acompañado e incentivado a crecer.",
    locale: "es",
    sortOrder: 3,
    isDemo: true,
  },
];
