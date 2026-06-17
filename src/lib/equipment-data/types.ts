export type EquipmentItem = {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  shortDescription: string;
  detailedDescription: string;
  keyFeatures: string[];
  commonUseCases: string[];
  image: string;
};

export type EquipmentCategory = {
  slug: string;
  name: string;
  description: string;
  heroImage: string;
  items: EquipmentItem[];
};
