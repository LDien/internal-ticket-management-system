import { Badge } from "@/components/ui/badge";
import { TicketStatus } from "@/types";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: TicketStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusClassName = {
    Open: "border-blue-200 bg-blue-100 text-blue-700 hover:bg-blue-100",
    "In Progress":
      "border-amber-200 bg-amber-100 text-amber-700 hover:bg-amber-100",
    Done: "border-green-200 bg-green-100 text-green-700 hover:bg-green-100",
  }[status];

  return (
    <Badge
      variant="outline"
      className={cn(
        "min-w-[110px] justify-center rounded-full px-3 py-1.5 text-sm font-bold",
        statusClassName,
      )}
    >
      {status}
    </Badge>
  );
}
