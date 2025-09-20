import { createContext } from "react";
import { User } from "../util/user";
interface UserDetailContextProps {
  userDetail: User | null;
  setUserDetail: (user: User | null) => void;
}
export const UserDetailContext = createContext<UserDetailContextProps | null>(
  null
);
