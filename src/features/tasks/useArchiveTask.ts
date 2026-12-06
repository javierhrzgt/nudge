import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useArchiveTask(studentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { id: string }) => {
      const { error } = await supabase
        .from("tasks")
        .update({
          archived_at: new Date().toISOString(),
        })
        .eq("id", input.id)
        .select("id")
        .single();

      if (error) throw new Error(error.message);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["tasks", studentId] }),
  });
}
