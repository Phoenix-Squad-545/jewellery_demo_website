import { categories } from "./categories";

export interface NavItem {
  label: string;
  id: string;
  isCategory?: boolean;
  categorySlug?: string;
  categoryName?: string;
}

export const navigationLinks: NavItem[] = [
  { label: "Home", id: "/" },
  ...categories.map((cat) => ({
    label: cat.label,
    id: `/gallery/${cat.slug}`,
    isCategory: true,
    categorySlug: cat.slug,
    categoryName: cat.label,
  })),
  { label: "Gallery", id: "/gallery" },
  { label: "Heritage", id: "/about" },
  { label: "Contact", id: "/contact" },
];

export interface RoyalCategoryNavItem {
  label: string;
  slug: string;
  product: string;
  count: string;
}

export const royalCategoriesNav: RoyalCategoryNavItem[] = categories.map((cat) => ({
  label: cat.label,
  slug: cat.slug,
  product: cat.label,
  count: `${cat.itemCount} Pieces`,
}));