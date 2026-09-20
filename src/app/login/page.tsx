import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthCard from "@/app/components/AuthCard";
import AuthForm from "@/app/components/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage() {
  // Already signed in? Straight to the schedule.
  if (await getCurrentUser()) redirect("/schedule");

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <AuthCard subtitle="Welcome back">
        <AuthForm mode="login" />
      </AuthCard>
    </main>
  );
}
