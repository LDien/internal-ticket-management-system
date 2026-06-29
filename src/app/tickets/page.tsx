"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { Trash2 } from "lucide-react";

import { useDeleteTicket } from "@/hooks/useDeleteTicket";
import { useTickets } from "@/hooks/useTickets";
import { StatusBadge } from "@/components/StatusBadge";
import SkeletonList from "@/components/SkeletonList";
import ErrorCard from "@/components/ErrorCard";

import { TicketStatus } from "@/types";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type StatusFilter = TicketStatus | "All";

export default function TicketListPage() {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [deleteError, setDeleteError] = useState("");

  // Lấy danh sách ticket bằng TanStack Query
  const {
    data: tickets = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useTickets(searchTerm);

  // Mutation xóa ticket
  const { mutate: deleteTicket, isPending: isDeleting } = useDeleteTicket();

  // Lọc ticket theo status
  const filteredTickets = useMemo(() => {
    if (statusFilter === "All") {
      return tickets;
    }

    return tickets.filter((ticket) => ticket.status === statusFilter);
  }, [tickets, statusFilter]);

  // Xóa cookie và quay về trang login
  const handleLogout = () => {
    Cookies.remove("auth-token", { path: "/" });
    router.replace("/login");
    router.refresh();
  };

  // Xóa ticket
  const handleDeleteTicket = (ticketId: string) => {
    const confirmed = confirm("Are you sure you want to delete this ticket?");

    if (!confirmed) {
      return;
    }

    setDeleteError("");

    deleteTicket(ticketId, {
      onError: (error) => {
        setDeleteError(error.message || "Delete ticket failed.");
      },
    });
  };

  if (isLoading) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-10">
        <SkeletonList />
      </main>
    );
  }

  if (isError) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-10">
        <ErrorCard
          message={error?.message ?? "Failed to load tickets."}
          onRetry={() => refetch()}
        />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Ticket Management
          </h1>

          <p className="mt-2 text-muted-foreground">
            Internal Support Ticket System
          </p>
        </div>

        <div className="flex gap-3">
          <Button asChild>
            <Link href="/tickets/create">Create Ticket</Link>
          </Button>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="mb-6 grid gap-3 md:grid-cols-[1fr_220px]">
        <Input
          placeholder="Search ticket by title..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as StatusFilter)
          }
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      {deleteError && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{deleteError}</AlertDescription>
        </Alert>
      )}

      {/* Ticket List */}
      <div className="space-y-5">
        {filteredTickets.length > 0 ? (
          filteredTickets.map((ticket) => (
            <Card
              key={ticket.id}
              className="transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/tickets/${ticket.id}`}
                    className="text-xl font-semibold hover:underline"
                  >
                    {ticket.title}
                  </Link>

                  <p className="mt-2 line-clamp-2 text-muted-foreground">
                    {ticket.description}
                  </p>

                  <p className="mt-3 text-sm text-muted-foreground">
                    Created:{" "}
                    {new Date(ticket.createdAt).toLocaleDateString("vi-VN")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 md:justify-end">
                  <StatusBadge status={ticket.status} />

                  <Button
                    variant="destructive"
                    size="sm"
                    className="gap-2"
                    disabled={isDeleting}
                    onClick={() => handleDeleteTicket(ticket.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No tickets found.
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
