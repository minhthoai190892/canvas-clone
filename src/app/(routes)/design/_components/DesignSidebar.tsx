import React, { useState } from "react";
import DesignSidebarSetting from "./DesignSidebarSetting";
import { sidebarMenu, SidebarMenuType } from "@/app/services/utils/DesignSidebarMenu";

export default function DesignSidebar() {
  const [selectedOption, setSelectedOption] = useState<SidebarMenuType | null>(
    null
  );

  return (
    <div className="flex">
      <div className="p-2 w-[130px] shadow-sm border-r border-gray-200">
        {sidebarMenu.map((element, index) => (
          <div
            key={index}
            className={`flex flex-col items-center mb-3 cursor-pointer hover:bg-secondary ${selectedOption?.name === element.name && "bg-secondary"}`}
            onClick={() => setSelectedOption(element)}
          >
            <element.icon />
            <h2 className="m-1">{element.name}</h2>
          </div>
        ))}
      </div>
      <DesignSidebarSetting selectedOption={selectedOption} />
    </div>
  );
}
