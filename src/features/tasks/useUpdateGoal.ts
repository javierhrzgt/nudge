import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useUpdateGoal(studentId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: {
      id: string;
      title: string;
      estMinutes?: number;
    }) => {
      const { error } = await supabase
        .from("goals")
        .update({
          title: input.title.trim(),
          ...(input.estMinutes !== undefined
            ? { est_minutes: input.estMinutes }
            : {}),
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
