import { Id } from "../../../convex/_generated/dataModel";

export interface User {
  name: string;
  email: string;
  picture: string;
  subscriptionId?: string;
  _id?: Id<"users">|null; // thêm vào
  _creationTime?: number; // thêm vào
}
