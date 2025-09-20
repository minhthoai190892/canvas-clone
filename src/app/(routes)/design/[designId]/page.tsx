"use client";
import React, { useContext, useState } from "react";
import DesignHeader from "../_components/DesignHeader";
import { useParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { Id } from "../../../../../convex/_generated/dataModel";
import DesignSidebar from "../_components/DesignSidebar";
import DesignCanvasEditor from "../_components/DesignCanvasEditor";
import fabric from "fabric";
import { CanvasContext } from "@/app/context/CanvasContext";

export default function DesignEditor() {
  const designId = useParams();
  const [canvasEditor, setCanvasEditor] = useState<fabric.Canvas | undefined>();
  const designInfo = useQuery(api.design.getDesign, {
    /**
     * cần phải ép kểu về ID của convex
     * useParams trả về { [key: string]: string | string[] | undefined }.
     */
    id: designId.designId as Id<"designs">,
  });
  if (!designInfo) {
    return;
  }
  return (
    <div>
      <CanvasContext.Provider value={{ canvasEditor, setCanvasEditor }}>
        <DesignHeader designInfo={designInfo} />
        <div className="flex">
          <DesignSidebar />
          <DesignCanvasEditor designInfo={designInfo} />
        </div>
      </CanvasContext.Provider>
    </div>
  );
}

export const useCanvasHook = () => {
  const context = useContext(CanvasContext);
  if (!context) {
    throw Error("Error");
  }
  return context;
};
