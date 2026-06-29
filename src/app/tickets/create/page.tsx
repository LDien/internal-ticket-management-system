"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useCreateTicket } from "@/hooks/useCreateTicket";
import {
  createTicketSchema,
  type CreateTicketFormData,
} from "@/lib/validations";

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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function CreateTicketPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");

  // Mutation tạo ticket mới
  const { mutate, isPending } = useCreateTicket();

  // React Hook Form + Zod validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTicketFormData>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  // Submit form tạo ticket
  const onSubmit = (data: CreateTicketFormData) => {
    setSubmitError("");

    mutate(data, {
      onSuccess: () => {
        router.replace("/tickets");
      },
      onError: (error) => {
        setSubmitError(error.message || "Create ticket failed.");
      },
    });
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <Button
        variant="outline"
        className="mb-6 gap-2"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <Card className="overflow-hidden shadow-sm">
        <CardHeader className="border-b px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <PlusCircle className="h-6 w-6" />
            </div>

            <div>
              <CardTitle className="text-3xl font-bold">
                Create New Ticket
              </CardTitle>

              <CardDescription className="mt-1 text-base">
                Fill in the information below to create a new support ticket.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-8 py-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {submitError && (
              <Alert variant="destructive">
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            )}

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-base font-bold">
                Title
              </Label>

              <Input
                id="title"
                className="h-11"
                placeholder="Enter ticket title"
                disabled={isPending}
                {...register("title")}
              />

              {errors.title?.message && (
                <p className="text-sm text-destructive">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-base font-bold">
                Description
              </Label>

              <Textarea
                id="description"
                className="min-h-[200px] resize-none"
                placeholder="Describe your issue..."
                disabled={isPending}
                {...register("description")}
              />

              {errors.description?.message && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 border-t pt-6">
              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => router.back()}
              >
                Cancel
              </Button>

              <Button type="submit" disabled={isPending}>
                {isPending ? "Creating..." : "Create Ticket"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
