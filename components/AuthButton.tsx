"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AuthButton() {
  const { data: session } = useSession();
  const router = useRouter();

  if (session && (session as any).user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-foreground">
          Hello, {(session as any).user.name}
        </span>
        <button
          onClick={() => signOut()}
          className="btn-secondary px-4 py-2 rounded-lg text-sm font-medium"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => router.push("/signin")}
      className="btn-primary px-4 py-2 rounded-lg text-sm font-medium"
    >
      Sign in
    </button>
  );
}
