"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const displayName =
    session?.user.name || session?.user.email || "Unknown user";

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/30 p-6">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Protected dashboard</CardTitle>
          <CardDescription>
            Basic page to verify the auth guard is working.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-lg border bg-background p-4">
            <p className="text-sm text-muted-foreground">Signed in as</p>
            <p className="mt-1 text-lg font-medium">{displayName}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {session?.user.email}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border bg-background p-4">
              <p className="text-sm text-muted-foreground">Access</p>
              <p className="mt-1 font-medium text-foreground">Granted</p>
            </div>
            <div className="rounded-lg border bg-background p-4">
              <p className="text-sm text-muted-foreground">Purpose</p>
              <p className="mt-1 font-medium text-foreground">Auth test</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/">Go home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">Open login</Link>
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
