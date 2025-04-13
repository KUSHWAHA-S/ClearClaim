
import { ReactNode } from "react";

export interface SignUpData {
    username: string;
    email: string;
    password: string;
  }

  export interface User {
    _id: string;
    username: string;
    email: string;
  }
export interface AuthContextType {
  token: string | null;
  setToken: React.Dispatch<React.SetStateAction<string | null>>;
  login: (token: string) => void;
  logout: () => void;
}
export interface AuthProviderProps {
  children: ReactNode;  // This is the key change: define children type as ReactNode
}