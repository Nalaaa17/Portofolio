export type ProjectType = "web" | "mobile";

export type ProjectStatus = "On Progres" | "Deactive" | "source-only" | "archived";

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
  status?: ProjectStatus;
  shortDesc: string;
  previewImage?: string;
  gear: string[];
  buffs: string[];
  liveUrl?: string;
  repoUrl?: string;
  apkDownloadUrl?: string;
  screens?: MobileScreenSlide[];
}
