import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useCreateInvitation(teacherId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (label: string) => {
      const { data, error } = await supabase.rpc("create_invitation", {
        p_label: label,
      });

      if (error) throw new Error(error.message);

      return data;
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ["invitations", teacherId] }),
  });
}
