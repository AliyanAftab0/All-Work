import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/admin/login");
  }

  const userRole = session.user.role?.toUpperCase();

  if (userRole !== "ADMIN" && userRole !== "MAIN_ADMIN") {
    redirect("/"); // Kick non-admins to home
  }

  return (
    <div className="min-h-screen bg-neutral-100 flex font-sans">
      <AdminSidebar />
      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 transition-all duration-300">
        <div className="max-w-5xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
