import React, { useState } from "react";
import ColorPickerEditor from "./ColorPickerEditor";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";

export default function BorderColor() {
  const [color, setColor] = useState<string>("#000");
  const { canvasEditor } = useCanvasHook();
  const onColorChange = (color: string) => {
    setColor(color);
    if (!canvasEditor) {
      return;
    }
    const activeObject = canvasEditor.getActiveObject();
    if (activeObject) {
      activeObject?.set({
        stroke: color,
      });
      canvasEditor.renderAll();
    }
  };

  return (
    <div>
      <ColorPickerEditor
        value={color}
        onChange={(color: string) => onColorChange(color)}
      />
    </div>
  );
}

//   const [color, setColor] = useState<string>("#000");
//   const { canvasEditor } = useCanvasHook();
//   const onColorChange = (color: string) => {
//     if (!canvasEditor) {
//       return;
//     }
//     setColor(color);
//     const activeObject = canvasEditor?.getActiveObject();

//     if (activeObject) {
//       activeObject?.set({
//         stroke: color,
//       });
//       canvasEditor.renderAll();
//     }
//     // canvasEditor.add(activeObject);
//   };

//   return (
//     <div>
//       <ColorPickerEditor
//         value={color}
//         onChange={function (color: string): void {
//           onColorChange(color);
//         }}
//       />
//     </div>
//   );
// }
