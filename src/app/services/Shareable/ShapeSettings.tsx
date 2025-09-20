import React from "react";
import { shapeSettingsList } from "../utils/ShapeSettings";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Trash } from "lucide-react";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";

export default function ShapeSettings() {
  const { canvasEditor } = useCanvasHook();
  const onDelete = () => {
    if (!canvasEditor) {
      return;
    }
    const activeObject = canvasEditor.getActiveObject();
    if (activeObject) {
      canvasEditor.remove(activeObject);
    }
  };
  return (
    <div className="flex gap-3">
      {shapeSettingsList.map((element, index) => (
        <div key={index} className="transition cursor-pointer hover:scale-105">
          <Popover>
            <PopoverTrigger>
              <element.icon />
            </PopoverTrigger>
            <PopoverContent>{element.component}</PopoverContent>
          </Popover>
        </div>
      ))}
      <Trash
        className="transition cursor-pointer hover:scale-105"
        onClick={() => onDelete()}
      />
    </div>
  );
}
