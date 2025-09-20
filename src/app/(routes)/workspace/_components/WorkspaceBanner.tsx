"use client";
import React, { useContext } from "react";
import { CanvasDetail, canvasSizeOption } from "../util/WorkspaceCanvasOption";
import Image from "next/image";
import { useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { UserDetailContext } from "@/app/context/UserDetailContext";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function WorkspaceBanner() {
  const createNewDesignMutation = useMutation(api.design.createNewDesign);
  const userDetail = useContext(UserDetailContext);
  const router = useRouter();
  const onCanvasOptionSelect = async (option: CanvasDetail) => {
    try {
      if (!userDetail || !userDetail.userDetail?._id) {
        return;
      }
      const result = await createNewDesignMutation({
        name: option.name,
        width: Number(option.width),
        height: Number(option.height),
        uid: userDetail?.userDetail?._id,
      });
      if (result.success) {
        toast.success(result.message);
        router.push(`/design/${result.canvasId}`);
      }
      console.log("Canvas Option", result);
    } catch (error) {
      console.log(error);
      toast.error("Error create canvas");
    }
  };
  return (
    <div>
      <div className="relative w-full">
        <div className="h-40 m-5 bg-gradient-to-bl from-purple-500 to-purple-200 rounded-2xl"></div>
        <p className="absolute text-4xl text-white bottom-5 left-10">
          Workspace
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-5 mt-10">
        {canvasSizeOption.map((element, index) => (
          <div
            key={index}
            className="flex flex-col items-center cursor-pointer hover:scale-105"
            onClick={() => onCanvasOptionSelect(element)}
          >
            <Image
              src={element.icon}
              alt={element.name}
              width={60}
              height={60}
            />
            <p>{element.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
