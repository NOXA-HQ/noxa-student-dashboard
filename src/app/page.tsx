import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

// Entry point: send people to their schedule if they're logged in,
// otherwise to the login screen.
export default async function Home() {
  const user = await getCurrentUser();
  redirect(user ? "/schedule" : "/login");
}
