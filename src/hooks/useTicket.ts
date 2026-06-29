import { useQuery } from "@tanstack/react-query";
import { fetchTicketById } from "@/lib/api";

// Lấy chi tiết 1 ticket kèm danh sách comments
export function useTicket(id: string) {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["ticket", id],
    queryFn: () => fetchTicketById(id),

    // Chỉ fetch khi có id
    enabled: !!id,
  });

  return {
    ticket: data,
    comments: data?.comments ?? [],
    isLoading,
    isError,
    error,
    refetch,
  };
}
