import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useCreateTask(studentId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { title: string; position: number }) => {
      const { error } = await supabase.from("tasks").insert({
        student_id: studentId,
        title: input.title.trim(),
        position: input.position,
      });

      if (error) throw new Error(error.message);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["tasks", studentId] }),
  });
}
