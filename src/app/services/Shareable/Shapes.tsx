import React from "react";
import Image from "next/image";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";
import {
  Circle,
  Ellipse,
  Line,
  Path,
  Polyline,
  Rect,
  Textbox,
  Triangle,
} from "fabric";
import { ShapeList, ShapeListType } from "../utils/ShapeList";

export default function Shapes() {
  const { canvasEditor } = useCanvasHook();

  const onShapeSelect = (shape: ShapeListType) => {
    if (!canvasEditor) return;

    let shapeRef;

    switch (shape.name) {
      case "Circle":
        shapeRef = new Circle({
          left: 100,
          top: 100,
          radius: 50,
          fill: "black",
          stroke: "red",
          strokeWidth: 1,
        });
        break;

      case "Square":
        shapeRef = new Rect({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: "black",
          stroke: "black",
          strokeWidth: 1,
        });
        break;

      case "Triangle":
        shapeRef = new Triangle({
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          fill: "black",
          stroke: "black",
          strokeWidth: 1,
        });
        break;

      case "Line":
        shapeRef = new Line([50, 50, 200, 200], {
          stroke: "black",
          strokeWidth: 3,
        });
        break;
      case "Path":
        // shapeRef = new Line([50, 50, 200, 200], {
        //   stroke: "black",
        //   strokeWidth: 3,
        // });
        // break;
        shapeRef = new Path("M 0 0 L 200 100 L 170 200 z", {
          left: 100,
          top: 100,
          fill: "red",
          stroke: "blue",
          strokeWidth: 3,
        });
        break;
      case "Polyline":
        shapeRef = new Polyline(
          [
            { x: 10, y: 10 },
            { x: 50, y: 30 },
            { x: 40, y: 70 },
            { x: 60, y: 50 },
          ],
          {
            fill: "",
            stroke: "green",
            strokeWidth: 2,
          }
        );
        break;
      case "Textbox":
        shapeRef = new Textbox("This is a textbox\nwith multiple lines.", {
          left: 200,
          top: 200,
          width: 200,
          fontSize: 18,
          fill: "blue",
        });
        break;
      case "Ellipse":
        shapeRef = new Ellipse({
          rx: 70,
          ry: 40,
          fill: "pink",
          left: 250,
          top: 200,
        });
        break;
      default:
        console.warn("Shape not supported:", shape.name);
        return;
    }

    canvasEditor.add(shapeRef);
    canvasEditor.setActiveObject(shapeRef);
    canvasEditor.renderAll();
  };
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {ShapeList.map((element, index) => (
          <div
            className="p-2 border cursor-pointer rounded-xl"
            onClick={() => onShapeSelect(element)}
            key={index}
          >
            <Image
              src={element.icon}
              alt={element.name}
              width={100}
              height={100}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
