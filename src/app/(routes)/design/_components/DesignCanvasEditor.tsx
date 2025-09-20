import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "fabric";
import { CanvasInfo } from "../../workspace/util/WorkspaceCanvasOption";
import { useCanvasHook } from "../[designId]/page";
import TopNavbar from "@/app/services/Components/TopNavbar";
interface DesignCanvasEditorProps {
  designInfo: CanvasInfo | null;
}
export default function DesignCanvasEditor({
  designInfo,
}: DesignCanvasEditorProps) {
  const [canvas, setCanvas] = useState<Canvas | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { canvasEditor, setCanvasEditor } = useCanvasHook();
  useEffect(() => {
    if (!designInfo) {
      return;
    }

    if (canvasRef.current && designInfo) {
      const initCanvas = new Canvas(canvasRef.current, {
        width: designInfo?.width / 1.2,
        height: designInfo?.height / 1.2,
        backgroundColor: "#fff",
        preserveObjectStacking: true,
      });
      const scaleFactor = window.devicePixelRatio || 1;

      initCanvas.set({
        width: designInfo?.width * scaleFactor,
        height: designInfo?.height * scaleFactor,
        zoom: 1 / scaleFactor,
      });
      initCanvas.renderAll();
      setCanvasEditor(initCanvas);
      setCanvas(initCanvas);
      return () => {
        initCanvas.dispose();
      };
    }
  }, [designInfo, setCanvasEditor]);
  /**
   * Delete canvas object
   */
  useEffect(() => {
    /**
     *
     * @param event nhận một sự kiện delete từ bàng phím
     */
    const handleKeyDown = (event: KeyboardEvent) => {
      // kiểm tra người dùng có nhấn vào 1 trong 2 phím không Delete hoặc Backspace(<--)
      if (event.key == "Delete" || event.key == "Backspace") {
        // kiểm tra đối tượng canvas
        if (canvasEditor) {
          // tạo hành động chọn đối tượng trong canvas
          const activeObject = canvasEditor.getActiveObject();
          // nếu có lựa chọn đối tượng canvas
          if (activeObject) {
            // xóa đối tượng được chọn
            canvasEditor.remove(activeObject);
            // render lại canvas
            canvasEditor.renderAll();
          }
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [canvasEditor]);
  return (
    <div className="w-full bg-secondary ">
      <TopNavbar />
      <div className="flex flex-col items-center justify-center mt-10">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
