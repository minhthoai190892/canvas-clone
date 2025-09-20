import React from "react";
import { ChromePicker, CirclePicker, ColorResult } from "react-color";
interface ColorPickerEditorProps {
  value: string;
  onChange: (color: string) => void;
}
export default function ColorPickerEditor({
  value,
  onChange,
}: ColorPickerEditorProps) {
  const handleOnchange = (color: ColorResult) => {
    onChange(color.hex);
  };
  return (
    <div className="space-y-4">
      <ChromePicker color={value} onChange={(color)=>onChange(color.hex)} />
      <CirclePicker color={value} onChange={handleOnchange} />
    </div>
  );
}
