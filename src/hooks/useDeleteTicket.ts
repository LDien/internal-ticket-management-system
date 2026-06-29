import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeTicket } from "@/lib/api";

// Xóa ticket
export function useDeleteTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => removeTicket(id),

    // Xóa xong thì refetch lại danh sách ticket
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
}
