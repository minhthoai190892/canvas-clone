import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";
import { Slider } from "@/components/ui/slider";
import React, { useState } from "react";

export default function Opacity() {
  const { canvasEditor } = useCanvasHook();
  const [opacityValue, setOpacityValue] = useState<number>(1);
  const onOpacityChange = (value: number) => {
    if (!canvasEditor) {
      return;
    }
    setOpacityValue(value);
    const activeObject = canvasEditor.getActiveObject();
    if (activeObject) {
      activeObject.set({
        opacity: value,
      });
      canvasEditor.renderAll();
    }
  };
  return (
    <div>
      <h2>Opacity</h2>
      <div>
        <Slider
          defaultValue={[opacityValue]}
          max={1}
          step={0.1}
          onValueChange={(v) => onOpacityChange(v[0])}
        />
      </div>
    </div>
  );
}
