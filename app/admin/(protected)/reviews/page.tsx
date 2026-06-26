"use client";

import { useEffect, useState } from "react";
import { getPendingReviews, moderateReview } from "@/actions/website";
import { Check, X, Star } from "lucide-react";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    getPendingReviews().then(setReviews);
  }, []);

  const handleAction = async (id: string, approve: boolean) => {
    await moderateReview(id, approve);
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold uppercase tracking-tight mb-8">
        Review Moderation
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.length === 0 ? (
          <div className="md:col-span-2 py-32 text-center bg-white border border-dashed border-neutral-200 rounded-xl text-neutral-400 uppercase text-[10px] tracking-widest">
            All testimonials are curated.
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-neutral-200 p-8 rounded-xl shadow-sm space-y-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold uppercase text-xs tracking-wider">
                    {review.user_name}
                  </p>
                  <div className="flex gap-1 mt-1 text-black">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-3 h-3 fill-current",
                          i < review.rating ? "text-black" : "text-neutral-100"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <span className="text-[10px] text-neutral-400">
                  {new Date(review.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="font-light italic text-sm leading-relaxed text-neutral-600">
                "{review.comment}"
              </p>

              <div className="pt-6 border-t border-neutral-50 flex gap-4">
                <button
                  onClick={() => handleAction(review.id, true)}
                  className="flex-1 bg-black text-white py-3 uppercase font-bold text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all"
                >
                  <Check className="w-3 h-3" /> Approve
                </button>
                <button
                  onClick={() => handleAction(review.id, false)}
                  className="flex-1 border border-neutral-200 text-neutral-400 py-3 uppercase font-bold text-[10px] tracking-widest flex items-center justify-center gap-2 hover:border-black hover:text-black transition-all"
                >
                  <X className="w-3 h-3" /> Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
