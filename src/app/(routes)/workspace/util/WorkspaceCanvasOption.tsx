import { Id } from "../../../../../convex/_generated/dataModel";

export interface CanvasDetail {
  name: string;
  width: number;
  height: number;
}
export interface CanvasInfo extends CanvasDetail {
  uid: Id<"users">;
  _creationTime: number;
  _id: Id<"designs">;
}
export interface CanvasSizeOptionType extends CanvasDetail {
  icon: string;
}

export const canvasSizeOption: CanvasSizeOptionType[] = [
  {
    name: "Instagram Post",
    width: 500,
    height: 500,
    icon: "https://img.icons8.com/?size=100&id=Xy10Jcu1L2Su&format=png&color=000000",
  },

  {
    name: "Instagram Store",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=Xy10Jcu1L2Su&format=png&color=000000",
  },

  {
    name: "Youtube Thumbnail",
    width: 1280,
    height: 720,
    icon: "https://img.icons8.com/?size=100&id=108794&format=png&color=000000",
  },
  {
    name: "Youtube Banner",
    width: 1600,
    height: 900,
    icon: "https://img.icons8.com/?size=100&id=108794&format=png&color=000000",
  },
  {
    name: "Youtube Post",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=108794&format=png&color=000000",
  },

  {
    name: "PowerPoint Slide",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=4w90yhLaR3jg&format=png&color=000000",
  },
  {
    name: "Flyer",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=39366&format=png&color=000000",
  },
  {
    name: "Facebook Post",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=118497&format=png&color=000000",
  },
  {
    name: "Twitter Post",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=bG29Ckcdp6YP&format=png&color=000000",
  },
  {
    name: "LinkedIn Post",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=13930&format=png&color=000000",
  },
  {
    name: "Pinterest Pin",
    width: 1080,
    height: 1600,
    icon: "https://img.icons8.com/?size=100&id=3V9cq2rzTnKG&format=png&color=000000",
  },
];
