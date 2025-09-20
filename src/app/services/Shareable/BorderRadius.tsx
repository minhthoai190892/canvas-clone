import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";
import { Slider } from "@/components/ui/slider";
import React from "react";

export default function BorderRadius() {
  const { canvasEditor } = useCanvasHook();
  const onBorderRadius = (value: number) => {
    if (!canvasEditor) {
      return;
    }
    const activeObject = canvasEditor.getActiveObject();
    if (activeObject) {
      activeObject.set({
        rx: value,
        ry: value,
      });
      canvasEditor.renderAll()
    }
  };
  return (
    <div>
      <h2>Border Radius</h2>
      <div>
        <Slider
          defaultValue={[0]}
          max={100}
          step={1}
          onValueChange={(v) => onBorderRadius(v[0])}
        />
      </div>
    </div>
  );
}
