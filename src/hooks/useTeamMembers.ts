import { collection, getDocs } from "firebase/firestore";
import { useQuery } from "@tanstack/react-query";
import { db } from "../firebase";
import type { TeamMember } from "../types/TeamMember";

async function fetchTeamMembers(): Promise<TeamMember[]> {
  const snapshot = await getDocs(collection(db, "teamMembers"));

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  })) as TeamMember[];
}

export default function useTeamMembers() {
  return useQuery({
    queryKey: ["teamMembers"],
    queryFn: fetchTeamMembers,
  });
}
