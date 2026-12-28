"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session) {
      const callbackURL = encodeURIComponent(pathname);
      router.replace(`/login?callbackURL=${callbackURL}`);
    }
  }, [isPending, session, pathname, router]);

  if (isPending || !session) {
    return (
      <main
        className="flex min-h-[60vh] items-center justify-center bg-[#F8F7F0] px-5"
        aria-live="polite"
      >
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DCE6DC] border-t-[#174B38]" />
          <p className="mt-4 text-sm font-medium text-[#6B756F]">
            Checking your account...
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
