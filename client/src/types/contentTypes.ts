import { Key } from "react";
import { User } from "./authTypes";

export interface ContentState {
    fileName: string | null;  // Store the file name
    fileSize: number | null;  // Store the file size
    fileHash: string | null;  // Store the file hash for uniqueness check
    title: string;
    description: string;
    tags: string;
    isUnique: boolean | null;
    uploadStatus: 'idle' | 'loading' | 'uploaded' | 'error';
  }
  export interface ContentItemResponse {
      _id: Key | null | undefined;
    contentId: string;
  title: string;
  description: string;
  tags: string[];
  username: string;
  userId: User;
  }