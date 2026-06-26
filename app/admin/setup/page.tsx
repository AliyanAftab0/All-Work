"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function AdminSetupPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function promoteToAdmin() {
    if (!email.trim()) {
      toast.error("Please enter an email");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/admin/promote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(`${email} is now an admin!`);
        setEmail("");
      } else {
        toast.error(data.message || "Failed to promote user");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-md w-full border border-neutral-200 p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight mb-2">
            Admin Setup
          </h1>
          <p className="text-sm text-neutral-500">
            Promote a user account to admin role
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2">
              User Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full px-4 py-2.5 border border-neutral-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-black"
              disabled={loading}
            />
            <p className="text-xs text-neutral-400 mt-2">
              The account must already exist. Create it at <code>/account</code>{" "}
              first.
            </p>
          </div>

          <button
            onClick={promoteToAdmin}
            disabled={!email.trim() || loading}
            className="w-full px-6 py-3 bg-black text-white text-xs uppercase font-bold tracking-wider rounded-md hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Promoting..." : "Promote to Admin"}
          </button>
        </div>

        <div className="pt-4 border-t border-neutral-100">
          <p className="text-xs text-neutral-400 italic">
            Once promoted, the user can access the admin panel at{" "}
            <code>/admin</code>
          </p>
        </div>
      </div>
    </div>
  );
}
