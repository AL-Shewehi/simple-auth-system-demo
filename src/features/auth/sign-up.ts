"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
};

export async function signUpWithEmail(input: SignUpInput) {
  const { error } = await authClient.signUp.email(
    {
      name: input.fullName,
      email: input.email,
      password: input.password,
      callbackURL: "/verify-email",
    },
    {
      onError: (ctx) => {
        throw new Error(ctx.error.message);
      },
    },
  );

  if (error) {
    throw new Error(error.message);
  }
}

export function useSignUp() {
  const router = useRouter();

  return async function handleSignUp(input: SignUpInput) {
    await signUpWithEmail(input);
    sessionStorage.setItem("signedInUserEmail", input.email);
    router.push("/verify-email");
  };
}

export async function signUpWithGoogle() {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: "/dashboard",
  });
}
