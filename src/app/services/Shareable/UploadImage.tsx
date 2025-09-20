"use client";
import React, { useState } from "react";
import ImageKit from "imagekit";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";
import { FabricImage } from "fabric";
export default function UploadImage() {
  // khởi tạo ImageKit
  const imagekit = new ImageKit({
    publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.NEXT_PUBLIC_IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const designId = useParams();
  const { canvasEditor } = useCanvasHook();
  // hàm upload image
  const onFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    // lấy hình ảnh từ người dùng
    const file = event.target.files?.[0];
    // kiểm tra hình ảnh
    if (!file) {
      return;
    }
    try {
      setLoading(true);
      // tạo hình ảnh vào lưu hình ảnh vào imageKit
      const imageRef = await imagekit.upload({
        file,
        fileName: `${designId}.png`,
        isPublished: true,
      });
      // tạo hình ảnh bằng Fabric
      const canvasImageRef = await FabricImage.fromURL(imageRef.url);
      // thêm hình ảnh vào (context loại fabric.Canvas)
      canvasEditor?.add(canvasImageRef);
      // kết xuất tất cả
      canvasEditor?.renderAll();
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <label htmlFor="uploadImage">
        <h2 className="p-2 text-center text-white rounded-md bg-primary">
          {loading ? (
            <Loader2 className="text-center animate-spin" />
          ) : (
            "Upload Image"
          )}
        </h2>
      </label>
      <input
        type="file"
        id="uploadImage"
        className="hidden"
        onChange={onFileUpload}
      />
    </div>
  );
}
