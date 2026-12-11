import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { ProtectedNavigation } from "@/components/protected-navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-background md:flex">
      <ProtectedNavigation />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
