import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface ErrorCardProps {
  message: string;
  onRetry?: () => void;
}

// Hiển thị lỗi thân thiện cho user
export default function ErrorCard({ message, onRetry }: ErrorCardProps) {
  return (
    <Alert variant="destructive" className="space-y-4">
      <AlertCircle className="h-4 w-4" />

      <AlertTitle>Something went wrong</AlertTitle>

      <AlertDescription>{message}</AlertDescription>

      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </Alert>
  );
}
