
import { SidebarMenuType } from "@/app/services/utils/DesignSidebarMenu";
import React from "react";
interface DesignSidebarSettingProps {
  selectedOption: SidebarMenuType | null;
}
export default function DesignSidebarSetting({
  selectedOption,
}: DesignSidebarSettingProps) {
  return (
    <div className="w-[260px] border-r">
      {selectedOption?.name ? (
        <div className="h-screen p-3 ">
          <h2 className="text-2xl font-bold">{selectedOption?.name}</h2>
          <p className="mt-1 text-sm text-gray-300">{selectedOption.desc}</p>
          <div>{selectedOption.component}</div>
        </div>
      ) : (
        <div className="h-screen p-3 ">Select Settings Options</div>
      )}
    </div>
  );
}
