import fabric from "fabric";
import { createContext } from "react";
interface CanvasContextProps {
  canvasEditor: fabric.Canvas | undefined;
  setCanvasEditor: (canvas: fabric.Canvas | undefined) => void;
}
export const CanvasContext = createContext<CanvasContextProps | undefined>(
  undefined
);
