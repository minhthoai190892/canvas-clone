"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { WorkspaceSidebarMenu } from "../util/WorkspaceSidebarOption";
import { CirclePlus } from "lucide-react";
import { usePathname } from "next/navigation";
import WorkspaceCustomCanvasDesign from "./WorkspaceCustomCanvasDesign";

export function WorkspaceSidebar() {
  const pathName = usePathname();
  console.log(pathName);

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          {/* <SidebarGroupLabel className="mb-10">
            <Image
              src={
                "https://img.icons8.com/?size=100&id=3uUsBYyGd39C&format=png&color=000000"
              }
              alt={"logo"}
              width={100}
              height={100}
            />
          </SidebarGroupLabel> */}
          <SidebarHeader className="flex items-center">
            <Image
              src={
                "https://img.icons8.com/?size=100&id=3uUsBYyGd39C&format=png&color=000000"
              }
              alt={"logo"}
              width={100}
              height={100}
            />
          </SidebarHeader>
          <SidebarHeader className="flex flex-col items-center justify-center cursor-pointer ">
            <WorkspaceCustomCanvasDesign>
              <div className="flex flex-col items-center justify-center cursor-pointer">
                <CirclePlus className="w-8 h-8 text-white bg-purple-600 rounded-full " />
                Create
              </div>
            </WorkspaceCustomCanvasDesign>
          </SidebarHeader>
          <SidebarGroupContent>
            <SidebarMenu>
              {WorkspaceSidebarMenu.map((item) => (
                <SidebarMenuItem
                  key={item.name}
                  className={`${pathName === item.path && "bg-purple-600 rounded-2xl"}`}
                >
                  <SidebarMenuButton asChild>
                    <a href={item.path}>
                      <item.icon />
                      <span>{item.name}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
