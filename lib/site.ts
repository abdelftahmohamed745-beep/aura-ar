export const SITE = {
  name: "مكوّنات",
  tagline: "مكتبة تصميمات عربية للمبرمجين",
  repo: "https://github.com/abdelftahmohamed745-beep/aura-ar",
};

export type Category = { slug: string; label: string; description: string };

export const CATEGORIES: Category[] = [
  { slug: "buttons", label: "أزرار", description: "أزرار بتأثيرات ومغناطيسية وحالات تحميل." },
  { slug: "cards", label: "كروت", description: "كروت زجاجية، ثلاثية الأبعاد، وتوهج يتبع المؤشر." },
  { slug: "hero", label: "هيرو", description: "أقسام افتتاحية بشعاع ضوء وشفق متحرك." },
  { slug: "text", label: "نصوص", description: "نصوص متدرجة، كتابة حرفية، وتوهج." },
  { slug: "animation", label: "حركة", description: "عدّادات، شريط لا نهائي، وتأثيرات ظهور." },
  { slug: "navigation", label: "تنقل", description: "تابس بمؤشر متحرك وقوائم منسدلة." },
  { slug: "forms", label: "فورم", description: "حقول إدخال بليبل عائم وتوهج." },
  { slug: "sections", label: "أقسام", description: "شبكة بينتو، شعارات، وأقسام جاهزة للصفحة الرئيسية." },
];

export const catLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
