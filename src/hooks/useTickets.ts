import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchTickets } from "@/lib/api";
import { Ticket } from "@/types";

// Lấy danh sách ticket, search theo title
export function useTickets(searchTerm = "") {
  return useQuery<Ticket[], Error>({
    queryKey: ["tickets", searchTerm],
    queryFn: () => fetchTickets(searchTerm),

    // Cache trong 30 giây
    staleTime: 30_000,

    // Giữ data cũ khi search để tránh nhấp nháy loading mỗi ký tự
    placeholderData: keepPreviousData,
  });
}
