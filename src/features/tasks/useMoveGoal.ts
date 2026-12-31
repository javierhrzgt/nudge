import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useMoveGoal(studentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (rows: { id: string; position: number }[]) => {
      const results = await Promise.all(
        rows.map((row) =>
          supabase
            .from("goals")
            .update({ position: row.position })
            .eq("id", row.id)
            .select("id")
            .single(),
        ),
      );

      const failed = results.find((r) => r.error !== null);

      if (failed?.error) throw new Error(failed.error.message);
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ["tasks", studentId] }),
  });
}
