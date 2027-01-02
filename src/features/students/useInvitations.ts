import { useQuery } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useInvitations(teacherId: string) {
  return useQuery({
    queryKey: ["invitations", teacherId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("invitations")
        .select("id,label,status,expires_at,created_at")
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);

      return data;
    },
  });
}
