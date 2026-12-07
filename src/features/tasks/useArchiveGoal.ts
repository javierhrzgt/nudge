import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useArchiveGoal(studentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: { id: string }) => {
      const { error } = await supabase
        .from("goals")
        .update({
          archived_at: new Date().toISOString(),
        })
        .eq("id", input.id)
        .select("id")
        .single();

      if (error) throw new Error(error.message);
    },
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["tasks", studentId] }),
        queryClient.invalidateQueries({ queryKey: ["sessions", studentId] }),
      ]),
  });
}
