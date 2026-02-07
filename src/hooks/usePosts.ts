import { collection, getDocs } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "../firebase";
import type { Post } from "../../src/types/Post";

async function fetchPosts(): Promise<Post[]> {
  const snapshot = await getDocs(collection(db, "posts"));

  return snapshot.docs.map(doc => {
    const data = doc.data();

    return {
      id: doc.id,
      title: data.title,
      description: data.description,
      post: data.post,
      date: data.date,
      createdAt: data.createdAt,
      sections: data.sections ?? [],
    } as Post;
  });
}

export default function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
}