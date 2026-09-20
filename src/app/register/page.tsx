import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthCard from "@/app/components/AuthCard";
import AuthForm from "@/app/components/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Create an account" };

export default async function RegisterPage() {
  // Already signed in? Straight to the schedule.
  if (await getCurrentUser()) redirect("/schedule");

  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <AuthCard subtitle="Create your account">
        <AuthForm mode="register" />
      </AuthCard>
    </main>
  );
}
