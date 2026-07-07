"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";

import useHasMounted from "@/hooks/useHasMounted";
import { Field } from "@/components/ui/field"
import AuthButton from "@/features/auth/components/auth-button";
import OtpField from "@/features/auth/components/auth-fields/otp-field";
import Placeholder from "@/components/placeholder";
import { LucideMailQuestionMark } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function VerifyFields() {
  const hasMounted = useHasMounted();
  const [value, setValue] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  if (!hasMounted) {
    return null;
  }
  const signedInUserEmail = sessionStorage.getItem("signedInUserEmail") || "";

  if (!signedInUserEmail) {
    return (
      <Placeholder
        title="No email found"
        description="We couldn't find an email address to send the verification code to. Please go back and enter your email address"
        icon={LucideMailQuestionMark}
      />
    );
  }

  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!value || !signedInUserEmail) return;

    setIsPending(true);
    setError(null);

    try {
      const { error } = await authClient.emailOtp.verifyEmail({
        email: signedInUserEmail,
        otp: value,
      });

      if (error) throw new Error(error.message);

      sessionStorage.removeItem("signedInUserEmail");
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Invalid or expired code");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Card className="max-w-112.5 w-full">
      <form onSubmit={handleVerify}>
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Verify your login
          </CardTitle>
          <CardDescription className="text-center">
            Enter the verification code we sent to your email address:{" "}
            <span className="font-medium">{signedInUserEmail}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <OtpField value={value} setValue={setValue} isPending={isPending} />
          
          {error && (
            <p className="text-center text-sm text-destructive font-medium">
              {error}
            </p>
          )}
        </CardContent>
        <CardFooter>
          <Field>
            <AuthButton type="submit" disabled={isPending || value.length < 6}>
              {isPending ? "Verifying..." : "Verify"}
            </AuthButton>
          </Field>
        </CardFooter>
      </form>
    </Card>
  );
}