import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import React, { useContext, useState } from "react";
import { CanvasDetail } from "../util/WorkspaceCanvasOption";
import { useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { UserDetailContext } from "@/app/context/UserDetailContext";
import { LoaderIcon } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
interface WorkspaceCustomCanvasDesignProps {
  children: React.ReactNode;
}
export default function WorkspaceCustomCanvasDesign({
  children,
}: WorkspaceCustomCanvasDesignProps) {
  const createDesignRecord = useMutation(api.design.createNewDesign);
  const [formData, setFormData] = useState<CanvasDetail>({
    name: "",
    height: 0,
    width: 0,
  });
  const router = useRouter();
  const userDetail = useContext(UserDetailContext);
  const [loading, setLoading] = useState<boolean>(false);
  const handleInputChange = <K extends keyof CanvasDetail>(
    field: K,
    value: CanvasDetail[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const onCreate = async () => {
    try {
      if (!userDetail?.userDetail || !userDetail.userDetail._id) {
        return;
      }
      setLoading(true);
      const result = await createDesignRecord({
        ...formData,
        uid: userDetail?.userDetail?._id,
      });
      if (result.success) {
        toast.success(result.message);
        router.push(`/design/${result.canvasId}`);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Custom Canvas</DialogTitle>
          <DialogDescription asChild>
            <div>
              <h2 className="text-sm">Provide Canvas Width and Height</h2>
              <div className="mt-5 ">
                <h2>Design Name</h2>
                <Input
                  placeholder="Name"
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
              </div>
              <div className="flex gap-3 mt-5">
                <div className="w-full">
                  <label htmlFor="width">Width</label>
                  <Input
                    id="width"
                    placeholder="500"
                    className="w-full mt-1"
                    type="number"
                    onChange={(e) =>
                      handleInputChange("width", Number(e.target.value))
                    }
                  />
                </div>
                <div className="w-full">
                  <label htmlFor="height">Height</label>
                  <Input
                    id="height"
                    placeholder="500"
                    className="w-full mt-1"
                    type="number"
                    onChange={(e) =>
                      handleInputChange("height", Number(e.target.value))
                    }
                  />
                </div>
              </div>
              <Button
                className="w-full mt-5"
                onClick={onCreate}
                disabled={
                  !formData.name ||
                  !formData.width ||
                  !formData.height ||
                  loading
                }
              >
                {loading ? <LoaderIcon className="animate-spin" /> : "Create"}
              </Button>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
