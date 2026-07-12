import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/getUser";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import Stats from "@/components/dashboard/Stats";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen">

      <Sidebar />

      <section className="flex-1 p-10">

        <Header name={user.name} />

        <Stats />

      </section>

    </main>
  );
}