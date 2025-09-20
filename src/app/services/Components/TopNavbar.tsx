import React, { useEffect, useState } from "react";
import ShapeSettings from "../Shareable/ShapeSettings";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";

export default function TopNavbar() {
  const { canvasEditor } = useCanvasHook();
  const [showShapeSettings, setShowShapeSettings] = useState<boolean>(false);
  useEffect(() => {
    if (canvasEditor) {
      const activeObject = canvasEditor.getActiveObject();
      console.log(activeObject);
    }
  }, [canvasEditor]);
  if (canvasEditor) {
    canvasEditor.on("selection:created", (e) => {
      const activeObject = canvasEditor.getActiveObject();
      if (e.selected[0].cornerStyle === "rect") {
        setShowShapeSettings(true);
      }
    });
    canvasEditor.on("selection:cleared", (e) => {
      setShowShapeSettings(false);
    });
  }
  return (
    <div className={`p-2 ${showShapeSettings?"bg-white":""}`}>{showShapeSettings && <ShapeSettings />}</div>
  );
}
