"use client";
import { useMutation } from "convex/react";
import React, { useEffect, useState } from "react";
import { api } from "../../../convex/_generated/api";
import { useUser } from "@stackframe/stack";
import { UserDetailContext } from "../context/UserDetailContext";
import { User } from "../util/user";
interface ProviderProps {
  children: React.ReactNode;
}
export default function Provider({ children }: ProviderProps) {
  const user = useUser();
  const createNewUserMutation = useMutation(api.users.createNewUser);
  const [userDetail, setUserDetail] = useState<User | null>(null);
  useEffect(() => {
    const createUser = async () => {
      //kiểm tra user có hay không tránh gọi lại khi chưa có user

      // if (!user) {
      //   return;
      // }
      // tạo thông tin user
      const data: User = {
        name: user?.displayName ?? "",
        email: user?.primaryEmail ?? "",
        picture: user?.profileImageUrl ?? "",
      };
      // gọi api để lưu user vào db
      const result = await createNewUserMutation({
        ...data,
      });

      // Lộc lại dữ liệu cần sử dụng
      // if (typeof result === "object" && "name" in result) {
      //   const userData: User = {
      //     name: result.name,
      //     email: result.email,
      //     picture: result.picture,
      //   };
      // }
      setUserDetail(result.user);
    };
    createUser();
  }, [createNewUserMutation, user]);
  if (!userDetail) {
    return;
  }
  return (
    <div>
      <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
        {children}
      </UserDetailContext.Provider>
    </div>
  );
}
