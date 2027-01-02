import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../../lib/supabase";

export function useCancelInvitation(teacherId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.rpc("cancel_invitation", { p_id: id });

      if (error) throw new Error(error.message);
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: ["invitations", teacherId] }),
  });
}
