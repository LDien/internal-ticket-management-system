import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postComment } from "@/lib/api";

// Thêm comment vào ticket
export function useAddComment(ticketId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) =>
      postComment({
        ticketId,
        content,
      }),

    // Thành công thì refetch lại ticket detail để cập nhật comments
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ticket", ticketId],
      });
    },
  });
}
