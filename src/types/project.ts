export type ProjectType = "web" | "mobile";

export interface MobileScreenSlide {
  title: string;
  imageUrl?: string;
  description?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  type: ProjectType;
  tag: "WEB-ROM" | "APK-PAK";
  year: string;
  role: string;
  shortDesc: string;
  gear: string[];
  buffs: string[];
  liveUrl?: string;
  repoUrl?: string;
  apkDownloadUrl?: string;
  screens?: MobileScreenSlide[];
}
