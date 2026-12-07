import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useCreateGoal(studentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      taskId: string;
      title: string;
      estMinutes: number;
      position: number;
    }) => {
      const { error } = await supabase.from("goals").insert({
        task_id: input.taskId,
        student_id: studentId,
        title: input.title.trim(),
        est_minutes: input.estMinutes,
        position: input.position,
      });

      if (error) throw new Error(error.message);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["tasks", studentId] }),
  });
}
