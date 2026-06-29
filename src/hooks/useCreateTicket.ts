import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postTicket } from "@/lib/api";
import { CreateTicketFormData } from "@/lib/validations";

// Tạo ticket mới
export function useCreateTicket() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTicketFormData) => postTicket(data),

    // Tạo thành công thì refetch lại danh sách ticket
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
    },
  });
}
