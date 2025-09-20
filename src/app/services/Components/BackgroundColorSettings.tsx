import React, { useState } from "react";
import ColorPickerEditor from "../Shareable/ColorPickerEditor";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";

export default function BackgroundColor() {
  const [bgColor, setBgColor] = useState("#fff");
  const { canvasEditor } = useCanvasHook();
  const onColorChange = (color: string) => {
    setBgColor(color);
    canvasEditor?.set({
      backgroundColor: color,
      backgroundImage: null,
    });
    canvasEditor?.renderAll();
  };
  return (
    <div>
      <ColorPickerEditor value={bgColor} onChange={(v) => onColorChange(v)} />
    </div>
  );
}
