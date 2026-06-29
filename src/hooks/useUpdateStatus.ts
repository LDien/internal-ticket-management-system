import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patchTicketStatus } from "@/lib/api";
import { TicketStatus } from "@/types";

// Cập nhật trạng thái ticket
export function useUpdateStatus(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (status: TicketStatus) =>
      patchTicketStatus({
        id,
        status,
      }),

    // Thành công thì cập nhật lại cả trang detail và danh sách ticket
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ticket", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
}
