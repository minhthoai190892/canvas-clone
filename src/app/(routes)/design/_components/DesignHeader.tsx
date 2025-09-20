"use client";
import { UserButton } from "@stackframe/stack";
import Image from "next/image";
import React from "react";
import { CanvasInfo } from "../../workspace/util/WorkspaceCanvasOption";
interface DesignHeaderProps {
  designInfo: CanvasInfo;
}
export default function DesignHeader({ designInfo }: DesignHeaderProps) {


  return (
    <div className="flex items-center justify-between p-3 bg-gradient-to-bl from-sky-600 via-blue-300 to-purple-500">
      <Image
        src={
          "https://img.icons8.com/?size=80&id=3uUsBYyGd39C&format=png&color=000000"
        }
        alt={"logo"}
        width={80}
        height={80}
      />
      <input
        type="text"
        placeholder={designInfo.name}
        className="text-white border-none outline-none"
      />
      <UserButton />
    </div>
  );
}
