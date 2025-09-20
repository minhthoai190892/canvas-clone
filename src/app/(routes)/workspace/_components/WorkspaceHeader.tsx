import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@stackframe/stack";
import React from "react";

export default function WorkspaceHeader() {
  return (
    <div className="flex items-center justify-between p-3 mb-2 shadow">
      <SidebarTrigger />
      <UserButton />
    </div>
  );
}
