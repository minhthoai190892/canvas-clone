import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";
import { Slider } from "@/components/ui/slider";
import React, { useState } from "react";

export default function BorderWidth() {
  const { canvasEditor } = useCanvasHook();
  const [value, setValue] = useState<number>(33);
  const onWidthChange = (value: number) => {
    setValue(value);
    const activeObject = canvasEditor?.getActiveObject();
    if (activeObject) {
      activeObject.set({
        strokeWidth: value,
      });
      canvasEditor?.renderAll();
    }
  };

  return (
    <div>
      <h2>Border Width</h2>
      <div className="flex justify-center gap-3">
        <Slider
          defaultValue={[value]}
          max={100}
          step={1}
          onValueChange={(v) => onWidthChange(v[0])}
        />
        <span className="w-8 text-sm font-medium"> {value}</span>
      </div>
    </div>
  );
}
