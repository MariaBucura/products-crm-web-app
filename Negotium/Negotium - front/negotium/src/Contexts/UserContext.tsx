import { createContext } from "react";
import type { User } from "../Types/IUser";

export const UserContext = createContext<User | null>(null);