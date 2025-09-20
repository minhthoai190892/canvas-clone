"use client";
import Image from "next/image";
import React, { useState } from "react";
import WorkspaceCustomCanvasDesign from "./WorkspaceCustomCanvasDesign";
export default function WorkspaceRecentDesign() {
  const [designList, setDesignList] = useState([]);
  return (
    <div className="m-5 ">
      <h2 className="mb-5 text-2xl font-bold">Recent Design</h2>
      {designList.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-4 border border-dashed">
          <WorkspaceCustomCanvasDesign>
            <div className="flex flex-col items-center justify-center p-4 cursor-pointer">
              <Image
                width={100}
                height={100}
                src={
                  "https://img.icons8.com/?size=100&id=zqOHaI01IApr&format=png&color=000000"
                }
                alt={"Edit tool"}
              />
              <p>{`You don't have any design. Create new one!`}</p>
            </div>
          </WorkspaceCustomCanvasDesign>
        </div>
      ) : (
        "aaaaaaaaa"
      )}
    </div>
  );
}
