export type GalleryCategoryKey = "activity" | "happy-clients";

export interface CategoryPhotoItem {
  id: string;
  filename: string;
  src: string;
}

export interface GalleryCategoriesData {
  activity: CategoryPhotoItem[];
  "happy-clients": CategoryPhotoItem[];
}

export const STATIC_GALLERY_CATEGORIES: GalleryCategoriesData = {
  activity: [],
  "happy-clients": [],
};
