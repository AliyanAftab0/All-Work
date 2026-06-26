"use client";

import {
  User,
  Mail,
  Package,
  MapPin,
  LogOut,
  MessageCircle,
  Clock,
  ArrowRight,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getRecentActivity, ActivityItem } from "@/actions/activity";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface UserDashboardProps {
  user: {
    id: string;
    email: string;
    name: string;
    image?: string | null;
    createdAt?: Date;
  };
}

export default function UserDashboard({ user }: UserDashboardProps) {
  const router = useRouter();
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivity = async () => {
      const data = await getRecentActivity();
      setActivities(data);
      setLoading(false);
    };

    fetchActivity();

    // Polling for real-time updates every 30 seconds
    const interval = setInterval(fetchActivity, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Signed out successfully");
          window.location.href = "/account";
        },
      },
    });
  };

  const memberDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "January 2026";

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Profile Sidebar */}
        <div className="md:col-span-1 space-y-8">
          <div className="bg-white border border-neutral-100 p-8 text-center shadow-sm">
            <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-neutral-100 uppercase text-2xl font-bold font-serif overflow-hidden">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              ) : (
                user.name.charAt(0)
              )}
            </div>
            <h2 className="text-xl font-bold uppercase tracking-tight mb-1">
              {user.name}
            </h2>
            <p className="text-xs text-neutral-400 font-medium mb-6">
              {user.email}
            </p>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-center gap-2 py-3 border border-neutral-100 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-neutral-50 transition-all text-neutral-500"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>

          <nav className="space-y-2">
            <Link
              href="/orders"
              className="flex items-center gap-4 px-6 py-4 border border-neutral-100 hover:bg-neutral-50 transition-all group"
            >
              <Package className="w-4 h-4 text-neutral-400 group-hover:text-black" />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                My Orders
              </span>
            </Link>
            <Link
              href="/account/chat"
              className="flex items-center gap-4 px-6 py-4 border border-neutral-100 hover:bg-neutral-50 transition-all group"
            >
              <MessageCircle className="w-4 h-4 text-neutral-400 group-hover:text-black" />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Chat with Us
              </span>
            </Link>
            <Link
              href="/services"
              className="flex items-center gap-4 px-6 py-4 border border-neutral-100 hover:bg-neutral-50 transition-all group"
            >
              <User className="w-4 h-4 text-neutral-400 group-hover:text-black" />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Bespoke Fit
              </span>
            </Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-neutral-50 p-12 border border-neutral-100">
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">
              Welcome to the Atelier
            </h3>
            <p className="text-neutral-500 text-sm leading-relaxed mb-8 italic font-serif">
              Manage your orders, tracking, and bespoke measurements from your
              private space.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-6 border border-neutral-200/50">
                <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-300 block mb-2">
                  Member Since
                </span>
                <p className="text-sm font-medium">{memberDate}</p>
              </div>
              <div className="bg-white p-6 border border-neutral-200/50">
                <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-300 block mb-2">
                  Tier
                </span>
                <p className="text-sm font-medium">Bespoke Member</p>
              </div>
            </div>
          </div>

          <div className="border border-neutral-100 p-8">
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 text-neutral-300" />
              Recent Activity
            </h4>

            <div className="space-y-6">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="h-12 bg-neutral-50 animate-pulse rounded-sm"
                    />
                  ))}
                </div>
              ) : activities.length > 0 ? (
                activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex gap-4 items-start group"
                  >
                    <div
                      className={cn(
                        "mt-1 w-2 h-2 rounded-full",
                        activity.type === "ORDER"
                          ? "bg-black"
                          : "bg-neutral-200",
                      )}
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          {activity.title}
                        </span>
                        <span className="text-[9px] text-neutral-300 font-medium">
                          {activity.time}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 leading-relaxed">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-400 italic">
                  No recent activity found.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
