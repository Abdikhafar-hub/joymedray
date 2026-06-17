import type { EquipmentCategory, EquipmentItem } from "./types";
import { cardiology } from "./categories/cardiology";
import { cssd } from "./categories/cssd";
import { dental } from "./categories/dental";
import { diagnosticImaging } from "./categories/diagnostic-imaging";
import { dialysis } from "./categories/dialysis";
import { healthcareIt } from "./categories/healthcare-it";
import { hospitalFurniture } from "./categories/hospital-furniture";
import { icuCriticalCare } from "./categories/icu-critical-care";
import { laboratory } from "./categories/laboratory";
import { medicalConsumables } from "./categories/medical-consumables";
import { medicalGas } from "./categories/medical-gas";
import { neonatalMaternity } from "./categories/neonatal-maternity";
import { operatingTheatre } from "./categories/operating-theatre";
import { ophthalmology } from "./categories/ophthalmology";
import { rehabilitation } from "./categories/rehabilitation";

export const CATEGORIES: EquipmentCategory[] = [
  diagnosticImaging,
  cardiology,
  operatingTheatre,
  laboratory,
  icuCriticalCare,
  dialysis,
  neonatalMaternity,
  dental,
  ophthalmology,
  rehabilitation,
  hospitalFurniture,
  medicalConsumables,
  cssd,
  medicalGas,
  healthcareIt,
];

// Helper to get all categories
export function getAllCategories(): EquipmentCategory[] {
  return CATEGORIES;
}

// Helper to find a category by slug or name
export function getCategoryBySlug(slugOrName: string): EquipmentCategory | undefined {
  const normalized = slugOrName.toLowerCase().trim();
  return CATEGORIES.find(
    (c) => c.slug.toLowerCase() === normalized || c.name.toLowerCase() === normalized
  );
}

// Helper to get all equipment items aggregated across all categories
export function getAllEquipmentItems(): EquipmentItem[] {
  return CATEGORIES.flatMap((c) => c.items);
}

// Helper to find a specific equipment item by ID
export function getEquipmentItemById(id: string): EquipmentItem | undefined {
  const allItems = getAllEquipmentItems();
  return allItems.find((item) => item.id.toLowerCase() === id.toLowerCase());
}

// Helper to search equipment items by query and/or category slug/name
export function searchEquipmentItems(query: string, categorySlugOrName?: string): EquipmentItem[] {
  let items = getAllEquipmentItems();

  if (categorySlugOrName && categorySlugOrName.toLowerCase() !== "all") {
    const category = getCategoryBySlug(categorySlugOrName);
    if (category) {
      items = category.items;
    }
  }

  if (!query) {
    return items;
  }

  const normalizedQuery = query.toLowerCase().trim();
  return items.filter((item) => {
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.shortDescription.toLowerCase().includes(normalizedQuery) ||
      item.detailedDescription.toLowerCase().includes(normalizedQuery) ||
      item.keyFeatures.some((f) => f.toLowerCase().includes(normalizedQuery)) ||
      item.commonUseCases.some((u) => u.toLowerCase().includes(normalizedQuery))
    );
  });
}
