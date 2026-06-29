"use client";

import { Suspense } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { TicketCheck } from "lucide-react";

import { loginSchema, type LoginFormData } from "@/lib/validations";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Nếu middleware truyền redirect thì login xong quay lại trang đó
  const redirect = searchParams.get("redirect") || "/tickets";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    // Dữ liệu đã qua Zod validation
    console.log(data);

    document.cookie = `auth-token=mock-token-12345; path=/; max-age=${
      60 * 60 * 8
    }; SameSite=Lax`;

    router.replace(redirect);
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-10">
      <Card className="w-full max-w-md overflow-hidden border shadow-xl">
        <CardHeader className="px-10 pb-5 pt-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <TicketCheck className="h-8 w-8" />
          </div>

          <CardTitle className="text-2xl font-bold">
            Internal Ticket Management
          </CardTitle>

          <p className="mt-2 text-sm text-muted-foreground">
            Sign in to manage internal support tickets
          </p>
        </CardHeader>

        <CardContent className="px-10 pb-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {errors.root?.message && (
              <Alert variant="destructive">
                <AlertDescription>{errors.root.message}</AlertDescription>
              </Alert>
            )}

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="block text-base font-bold">
                Email
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                disabled={isSubmitting}
                {...register("email")}
              />

              {errors.email?.message && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="block text-base font-bold">
                Password
              </Label>

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                disabled={isSubmitting}
                {...register("password")}
              />

              {errors.password?.message && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
