"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import FormField from "@/features/auth/components/auth-fields/form-field";
import { registerSchema, RegisterSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { FormProvider, useForm } from "react-hook-form";
import { useSignUp,signUpWithGoogle } from "@/features/auth/sign-up";

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const signUp = useSignUp();
  const handleGoogleSignUp = async () => {
    await signUpWithGoogle();
  }
  const form = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      passwordConfirm: "",
    },
  });

  async function onSubmit(data: RegisterSchema) {
    try {
      await signUp({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
      });
    } catch (error) {
      form.setError("root", {
        message:
          error instanceof Error ? error.message : "Something went wrong",
      });
    }
  }

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <FormField
                label="Full name"
                name="fullName"
                placeholder="Enter your Full name"
              />
              <FormField
                label="Email"
                name="email"
                placeholder="Enter your email address"
              />
              <FormField
                label="Password"
                name="password"
                type="password"
                placeholder="Enter your password"
              />
              <FormField
                label="Confirm password"
                name="passwordConfirm"
                type="password"
                placeholder="Confirm your password"
              />

              {form.formState.errors.root?.message && (
                <FieldDescription className="px-6 text-center text-destructive">
                  {form.formState.errors.root.message}
                </FieldDescription>
              )}

              <FieldGroup>
                <Field>
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting
                      ? "Creating account..."
                      : "Create Account"}
                  </Button>
                  <Button variant="outline" type="button" onClick={handleGoogleSignUp}>
                    Sign up with Google
                  </Button>{" "}
                  <FieldDescription className="px-6 text-center">
                    Already have an account?{" "}
                    <Link href={"/login"}>Sign in</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </FieldGroup>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
