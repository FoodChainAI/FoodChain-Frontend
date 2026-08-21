// Maps a product category to a representative image from /public.
const MAP: Record<string, string> = {
  'Céréales': '/agriculteur1.jpeg',
  'Légumes': '/grossiste1.jpeg',
  'Fruits': '/supermarche2.jpeg',
  'Tubercules': '/agriculteur2.jpeg',
  'Volaille': '/restaurant.jpeg',
  'Légumineuses': '/grossiste.jpeg',
};

export function categoryImage(category: string): string {
  return MAP[category] ?? '/supermarche1.jpeg';
}
