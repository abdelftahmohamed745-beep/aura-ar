export const SITE = {
  name: "مكوّنات",
  tagline: "مكتبة تصميمات عربية للمبرمجين",
  repo: "https://github.com/abdelftahmohamed745-beep/aura-ar",
  version: "0.2",
};

export type Category = { slug: string; label: string; description: string };

export const CATEGORIES: Category[] = [
  { slug: "text", label: "نصوص", description: "عناوين بتتحرك، وكلمات بتتبدّل." },
  { slug: "animation", label: "حركة", description: "شرايط وأرقام وتأثيرات مستمرة." },
  { slug: "navigation", label: "تنقل", description: "قوائم مرقّمة ومسارات واضحة." },
  { slug: "cards", label: "كروت", description: "منتجات، بيانات، وأسعار." },
  { slug: "sections", label: "أقسام", description: "أرقام، أسئلة، وبلوكات جاهزة." },
  { slug: "forms", label: "فورم", description: "خطوات، حقول، وتحقق." },
];

export const catLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
export const catIndex = (slug: string) =>
  String(CATEGORIES.findIndex((c) => c.slug === slug) + 1).padStart(2, "0");
