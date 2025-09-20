import { Folder, Home, LayoutDashboard, Wallet } from "lucide-react";

interface WorkspaceSidebarOptionType {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  path: string;
}

export const WorkspaceSidebarMenu: WorkspaceSidebarOptionType[] = [
  {
    name: "Home",
    icon: Home,
    path: "/workspace",
  },
  {
    name: "Projects",
    icon: Folder,
    path: "/workspace/projects",
  },
  {
    name: "Templates",
    icon: LayoutDashboard,
    path: "/workspace/templates",
  },
  {
    name: "Billing",
    icon: Wallet,
    path: "/workspace/billing",
  },
];
