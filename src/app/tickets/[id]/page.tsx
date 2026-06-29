"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { useTicket } from "@/hooks/useTicket";
import { useUpdateStatus } from "@/hooks/useUpdateStatus";
import { useAddComment } from "@/hooks/useAddComment";

import { StatusBadge } from "@/components/StatusBadge";
import { CommentList } from "@/components/CommentList";
import ErrorCard from "@/components/ErrorCard";

import { ApiError, TicketStatus } from "@/types";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

const STATUSES: TicketStatus[] = ["Open", "In Progress", "Done"];

function TicketDetailSkeleton() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-6 py-10">
      {/* Skeleton ticket detail */}
      <Card>
        <CardHeader className="space-y-3">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-40" />
        </CardHeader>

        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>

      {/* Skeleton comments */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>

        <CardContent className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    </main>
  );
}

export default function TicketDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const [comment, setComment] = useState("");
  const [commentError, setCommentError] = useState("");
  const [statusError, setStatusError] = useState("");

  // Lấy ticket detail bằng TanStack Query
  const { ticket, comments, isLoading, isError, error, refetch } =
    useTicket(id);

  // Mutation cập nhật status
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateStatus(id);

  // Mutation thêm comment
  const { mutate: addComment, isPending: isAddingComment } = useAddComment(id);

  const apiError = error as ApiError | null;

  if (isLoading) {
    return <TicketDetailSkeleton />;
  }

  // Xử lý riêng lỗi 404
  if (apiError?.status === 404) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="mb-4 text-3xl font-bold">404 – Ticket not found</h2>

        <Button variant="outline" onClick={() => router.push("/tickets")}>
          ← Back to Tickets
        </Button>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-10">
        <ErrorCard
          message={error?.message ?? "Failed to load ticket."}
          onRetry={() => refetch()}
        />
      </main>
    );
  }

  if (!ticket) {
    return null;
  }

  const handleUpdateStatus = (status: TicketStatus) => {
    setStatusError("");

    updateStatus(status, {
      onError: (error) => {
        setStatusError(error.message || "Update status failed.");
      },
    });
  };

  const handleAddComment = () => {
    const content = comment.trim();

    if (!content) {
      return;
    }

    setCommentError("");

    addComment(content, {
      onSuccess: () => {
        setComment("");
      },
      onError: (error) => {
        setCommentError(error.message || "Add comment failed.");
      },
    });
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <Button
        variant="outline"
        className="mb-6"
        onClick={() => router.push("/tickets")}
      >
        ← Back to Tickets
      </Button>

      {/* Ticket Detail */}
      <Card className="overflow-hidden shadow-sm">
        <CardHeader className="border-b bg-card px-6 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold leading-tight">
                {ticket.title}
              </CardTitle>

              <CardDescription className="text-base">
                Created on{" "}
                {new Date(ticket.createdAt).toLocaleDateString("vi-VN")}
              </CardDescription>
            </div>

            <StatusBadge status={ticket.status} />
          </div>
        </CardHeader>

        <CardContent className="space-y-8 px-6 py-6">
          {/* Description */}
          <section>
            <h3 className="mb-2 text-lg font-bold">Description</h3>

            <p className="whitespace-pre-line leading-7 text-muted-foreground">
              {ticket.description}
            </p>
          </section>

          {/* Update Status */}
          <section>
            <h3 className="mb-4 text-lg font-bold">Update Ticket Status</h3>

            {statusError && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{statusError}</AlertDescription>
              </Alert>
            )}

            <div className="flex flex-wrap gap-3">
              {STATUSES.map((status) => (
                <Button
                  key={status}
                  disabled={isUpdating}
                  variant={ticket.status === status ? "default" : "outline"}
                  className="min-w-[120px]"
                  onClick={() => handleUpdateStatus(status)}
                >
                  {status}
                </Button>
              ))}
            </div>
          </section>
        </CardContent>
      </Card>

      {/* Comments */}
      <Card className="mt-8 overflow-hidden shadow-sm">
        <CardHeader className="border-b px-6 py-5">
          <CardTitle className="text-2xl font-bold">
            Comments ({comments.length})
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6 px-6 py-6">
          {/* Add Comment */}
          <div className="flex flex-col gap-3 md:flex-row">
            <Input
              className="h-11 flex-1"
              placeholder="Write a comment..."
              value={comment}
              disabled={isAddingComment}
              onChange={(event) => setComment(event.target.value)}
            />

            <Button
              className="h-11 min-w-[100px]"
              disabled={isAddingComment || comment.trim() === ""}
              onClick={handleAddComment}
            >
              {isAddingComment ? "Sending..." : "Send"}
            </Button>
          </div>

          {commentError && (
            <p className="text-sm text-destructive">{commentError}</p>
          )}

          <CommentList comments={comments} />
        </CardContent>
      </Card>
    </main>
  );
}
