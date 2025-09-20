import React, { useState } from "react";
import ColorPickerEditor from "./ColorPickerEditor";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";

export default function FillColor() {
  const [color, setColor] = useState<string>("#000");
  const { canvasEditor } = useCanvasHook();
  const onColorChange = (color: string) => {
    if (!canvasEditor) {
      return;
    }
    setColor(color);
    const activeObject = canvasEditor?.getActiveObject();

    if (activeObject) {
      activeObject?.set({
        fill: color,
      });
      canvasEditor.renderAll();
    }
    // canvasEditor.add(activeObject);
  };

  return (
    <div>
      <ColorPickerEditor
        value={color}
        onChange={function (color: string): void {
          onColorChange(color);
        }}
      />
    </div>
  );
}
