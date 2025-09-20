import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SearchIcon } from "lucide-react";
import { useCanvasHook } from "@/app/(routes)/design/[designId]/page";
import { FabricImage, Rect } from "fabric";

export default function SearchImage() {
  const [imageList, setImageList] = useState([]);
  const [searchInput, setSearchInput] = useState<string>("");
  const { canvasEditor } = useCanvasHook();
  const getImageList = async (searchImage: string) => {
    // https://api.unsplash.com/search/photos
    const result = await axios.get(`https://api.unsplash.com/search/photos/`, {
      params: {
        query: searchImage,
        page: 1,
        per_page: 20,
      },
      headers: {
        Authorization: `Client-ID ${process.env.NEXT_PUBLIC_UNSPLASH_KEY}`,
      },
    });
    setImageList(result.data.results);
  };
  const addImageToCanvas = async (imageUrl: string) => {
    const canvasImageRef = await FabricImage.fromURL(imageUrl);
    // const boxWidth = 200;
    // const boxHeight = 200;
    // const scaleX = boxWidth / canvasImageRef.width!;
    // const scaleY = boxHeight / canvasImageRef.height!;
    // const scale = Math.max(scaleX, scaleY);
    // canvasImageRef.set({
    //   left: 100,
    //   top: 100,
    //   originX: "center",
    //   originY: "center",
    //   scaleX: scale,
    //   scaleY: scale,

    // });
    canvasEditor?.add(canvasImageRef);
    canvasEditor?.setActiveObject(canvasImageRef);
    canvasEditor?.renderAll();
  };
  useEffect(() => {
    getImageList("Gradient");
  }, []);
  return (
    <div className="mt-5 ">
      <h2 className="text-xl font-bold">Search Image</h2>
      <div className="flex items-center gap-2 my-2">
        <Input
          placeholder="Gradient"
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <Button onClick={() => getImageList(searchInput)}>
          <SearchIcon />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 overflow-auto h-[60vh]">
        {imageList.map((element, index) => (
          <div
            key={index}
            className="cursor-pointer"
            onClick={() => addImageToCanvas(element?.urls?.small)}
          >
            <Image
              src={element.urls.small}
              alt={""}
              width={300}
              height={300}
              className="object-cover h-20"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
