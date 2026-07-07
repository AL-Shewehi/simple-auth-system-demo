"use client";

import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";


export default function OneTap() {
    const router = useRouter();
    const { data: session , isPending} = authClient.useSession();

  useEffect(() => {
    if (isPending || session) return;

    authClient.oneTap({
        callbackURL: "/dashboard",
        fetchOptions: {
           
            onError: (ctx) => {
                console.error("One Tap Error:", ctx.error);
            }
        }
    })
  }, [isPending, session, router]);

  return null; 
}