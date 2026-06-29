import { Comment } from "@/types";

import { Card, CardContent } from "@/components/ui/card";

interface CommentListProps {
  comments: Comment[];
}

// Hiển thị danh sách comment của ticket
export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-muted-foreground">
          No comments yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <Card key={comment.id}>
          <CardContent className="p-5">
            <div className="flex justify-end">
              <span className="text-sm text-muted-foreground">
                {new Date(comment.createdAt).toLocaleString("vi-VN")}
              </span>
            </div>

            <p className="mt-3 whitespace-pre-line text-muted-foreground">
              {comment.content}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
