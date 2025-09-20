import {
  Image,
  LayoutDashboardIcon,
  Settings,
  ShapesIcon,
  Sparkle,
  Type,
} from "lucide-react";
import Elements from "../Components/Elements";
import UploadingImageSettings from "../Components/AddImageSettings";
import BackgroundColor from "../Components/BackgroundColorSettings";


export interface SidebarMenuType {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  desc: string;
  component: React.ReactNode;
}
export const sidebarMenu: SidebarMenuType[] = [
  {
    name: "Templates",
    icon: LayoutDashboardIcon,
    desc: "Templates",
    component: undefined,
  },
  {
    name: "Elements",
    icon: ShapesIcon,
    desc: "Elements",
    component: <Elements />,
  },
  {
    name: "Images",
    icon: Image,
    desc: "Images",
    component: <UploadingImageSettings />,
  },
  {
    name: "Text",
    icon: Type,
    desc: "Text",
    component: undefined,
  },
  {
    name: "AI",
    icon: Sparkle,
    desc: "AI",
    component: undefined,
  },
  {
    name: "Background",
    icon: Sparkle,
    desc: "Change Background",
    component: <BackgroundColor />,
  },
  {
    name: "Settings",
    icon: Settings,
    desc: "Settings",
    component: undefined,
  },
];
