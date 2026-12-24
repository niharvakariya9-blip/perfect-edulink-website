import { withBasePath } from "@/lib/basePath";

export type GalleryCategoryKey = "activity" | "happy-clients" | "achievement";

export interface CategoryPhotoItem {
  id: string;
  filename: string;
  src: string;
}

export interface GalleryCategoriesData {
  activity: CategoryPhotoItem[];
  "happy-clients": CategoryPhotoItem[];
  achievement: CategoryPhotoItem[];
}

export const STATIC_GALLERY_CATEGORIES: GalleryCategoriesData = {
  activity: [],
  "happy-clients": [],
  achievement: [
    {
      id: "award-01",
      filename: "award-01.jpg",
      src: withBasePath("/awards/award-01.jpg"),
    },
    {
      id: "award-02",
      filename: "award-02.jpg",
      src: withBasePath("/awards/award-02.jpg"),
    },
    {
      id: "award-03",
      filename: "award-03.jpg",
      src: withBasePath("/awards/award-03.jpg"),
    },
    {
      id: "award-04",
      filename: "award-04.jpg",
      src: withBasePath("/awards/award-04.jpg"),
    },
  ],
};
