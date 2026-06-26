"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Loader2, ArrowRight, Lock, User } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Input, Button } from "@/components/ui";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await authClient.signIn.username({
      username,
      password,
      callbackURL: "/admin",
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };
  // ... render ...
  <div className="space-y-2">
    <label className="text-[9px] uppercase tracking-widest text-neutral-400 font-bold">
      Username
    </label>
    <div className="relative">
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="admin_user"
        className="w-full border-b border-neutral-100 py-3 pl-8 text-sm focus:border-black outline-none transition-all placeholder:text-neutral-200"
        required
      />
      <User className="w-4 h-4 absolute left-0 top-1/2 -translate-y-1/2 text-neutral-200" />
    </div>
  </div>;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white font-sans">
      <div className="w-full max-w-lg">
        {/* Brand Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-4 text-black font-serif">
            Almeera Collection
          </h1>
          <p className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 font-bold">
            Administration Access
          </p>
        </div>

        {/* Auth Box */}
        <div className="bg-white border border-neutral-100 p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.03)]">
          <form onSubmit={handleSignIn} className="space-y-6">
            <Input
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin_user"
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button type="submit" loading={loading} className="w-full h-14">
              Enter Dashboard
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/"
            className="text-[10px] text-neutral-400 uppercase tracking-widest hover:text-black transition-colors"
          >
            ← Return to Atelier
          </Link>
        </div>
      </div>
    </div>
  );
}
