import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";
import { WorkspaceSidebar } from "./_components/WorkspaceSidebar";
import WorkspaceHeader from "./_components/WorkspaceHeader";
interface WorkspaceLayoutProps {
  children: React.ReactNode;
}
export default function WorkspaceLayout({ children }: WorkspaceLayoutProps) {
  return (
    <SidebarProvider>
      <WorkspaceSidebar />
      <main className="w-full">
        <WorkspaceHeader />
        {children}
      </main>
    </SidebarProvider>
  );
}
