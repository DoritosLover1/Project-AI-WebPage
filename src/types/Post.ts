import type { Timestamp } from "firebase/firestore";

export interface Post {
  id: string;
  title: string;
  description: string;
  post?: Post;
  date: string;
  createdAt: Timestamp;
}
