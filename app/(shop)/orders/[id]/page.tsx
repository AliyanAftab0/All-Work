"use client";

import { use, useState, useEffect } from "react";
import { getOrderDetails } from "@/actions/order";
import { submitReview } from "@/actions/website";
import { uploadFile } from "@/actions/upload";
import ChatBox from "@/components/admin/ChatBox";
import { formatCurrency, cn } from "@/lib/utils";
import {
  ChevronLeft,
  Package,
  Clock,
  ShoppingBag,
  Star,
  X,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function OrderPage(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );
  const [reviewFile, setReviewFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    getOrderDetails(params.id).then((data) => {
      setOrder(data);
      setLoading(false);
    });
  }, [params.id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductId) return;
    if (!reviewFile) {
      toast.error("Please upload a photo of the item");
      return;
    }

    setIsSubmittingReview(true);
    try {
      // 1. Upload Image
      const formData = new FormData();
      formData.append("file", reviewFile);
      const uploadRes = await uploadFile(formData);

      if (!uploadRes.success || !uploadRes.url) {
        toast.error("Failed to upload image");
        return;
      }

      // 2. Submit Review
      const res = await submitReview({
        productId: selectedProductId,
        userName: order.customer_name || "Valued Client",
        rating: reviewRating,
        comment: reviewComment,
        orderId: order.id,
        imageUrl: uploadRes.url,
      });

      if (res.success) {
        toast.success("Review submitted for moderation!");
        setShowReviewModal(false);
        setReviewComment("");
        setReviewRating(5);
        setReviewFile(null);
        setPreviewUrl(null);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error("Failed to submit review.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const openReviewModal = (productId: string) => {
    setSelectedProductId(productId);
    setShowReviewModal(true);
  };

  if (loading)
    return (
      <div className="p-12 text-center text-neutral-400 min-h-screen pt-32 mt-28">
        Loading Order...
      </div>
    );
  if (!order)
    return (
      <div className="p-12 text-center text-neutral-400 min-h-screen pt-32">
        Order not found.
      </div>
    );

  const items = order.items || [];

  return (
    <div className="container mx-auto px-6 py-32 min-h-screen">
      <div className="mb-8 flex items-center gap-4">
        <Link
          href="/account"
          className="w-10 h-10 flex items-center justify-center border border-neutral-200 rounded-full hover:bg-neutral-50 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold uppercase tracking-tight">
            Order #{order.id}
          </h1>
          <p className="text-neutral-500 text-sm">
            Placed on {new Date(order.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Status Tracker */}
          <div className="bg-white border border-neutral-200 p-8 rounded-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Current Status
                </p>
                <p className="text-xl font-bold uppercase tracking-tight">
                  {order.status.replace(/_/g, " ")}
                </p>
              </div>
            </div>
            <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full bg-black transition-all duration-1000 ${
                  order.status === "PLACED"
                    ? "w-[10%]"
                    : order.status === "CONFIRMED"
                    ? "w-[25%]"
                    : order.status === "STITCHING_IN_PROGRESS"
                    ? "w-[50%]"
                    : order.status === "READY"
                    ? "w-[75%]"
                    : order.status === "DELIVERED"
                    ? "w-full"
                    : "w-0"
                }`}
              />
            </div>
          </div>

          {/* Items */}
          <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
            <div className="bg-neutral-50 p-4 border-b border-neutral-100 font-bold uppercase text-xs tracking-wider flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" /> Order Items
            </div>
            <div className="divide-y divide-neutral-100">
              {items.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="p-4 flex justify-between items-center text-sm"
                >
                  <div>
                    <p className="font-bold">{item.name || "Product Item"}</p>
                    <span className="text-neutral-500 text-xs">
                      Quantity: {item.quantity}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                    {order.status === "DELIVERED" && (
                      <button
                        onClick={() => openReviewModal(item.id)}
                        className="text-[10px] font-bold uppercase tracking-widest text-black underline mt-2 hover:text-neutral-600"
                      >
                        Write Review
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <div className="p-4 bg-neutral-50/50 flex justify-between font-bold border-t border-neutral-100">
                <span>Total Amount (COD)</span>
                <span>{formatCurrency(order.total_amount)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-32">
            <h3 className="font-bold uppercase text-xs tracking-wider mb-4 text-neutral-400">
              Chat with Tailor
            </h3>
            <ChatBox orderId={params.id} isAdmin={false} />
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative animate-[fadeIn_0.3s_ease-out]">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold uppercase tracking-tight mb-1">
              Write a Review
            </h3>
            <p className="text-sm text-neutral-500 mb-6">
              Share your experience with this item.
            </p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                  Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className={`w-8 h-8 flex items-center justify-center transition-colors ${
                        star <= reviewRating ? "text-black" : "text-neutral-200"
                      }`}
                    >
                      <Star className="w-6 h-6 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                  Comment
                </label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-200 p-3 rounded-lg text-sm focus:border-black outline-none h-20 resize-none"
                  placeholder="Tell us what you liked..."
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                  Photo Proof (Required)
                </label>
                <div
                  className={cn(
                    "relative border-2 border-dashed rounded-lg p-4 transition-all flex flex-col items-center justify-center text-center cursor-pointer hover:bg-neutral-50",
                    reviewFile
                      ? "border-green-500 bg-green-50/10"
                      : "border-neutral-200"
                  )}
                  onClick={() =>
                    document.getElementById("review-upload")?.click()
                  }
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const file = e.dataTransfer.files?.[0];
                    if (file && file.type.startsWith("image/")) {
                      setReviewFile(file);
                      setPreviewUrl(URL.createObjectURL(file));
                    }
                  }}
                >
                  <input
                    id="review-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setReviewFile(file);
                        setPreviewUrl(URL.createObjectURL(file));
                      }
                    }}
                  />

                  {previewUrl ? (
                    <div className="relative w-full aspect-video rounded-md overflow-hidden bg-neutral-100">
                      <img
                        src={previewUrl}
                        className="w-full h-full object-cover"
                        alt="Preview"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setReviewFile(null);
                          setPreviewUrl(null);
                        }}
                        className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full hover:bg-black"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-2">
                      <Upload className="w-6 h-6 text-neutral-400 mb-2 mx-auto" />
                      <p className="text-[10px] text-neutral-400 uppercase tracking-widest leading-relaxed">
                        Drop image or click to upload
                        <br />
                        <span className="text-[8px] opacity-70">(Max 5MB)</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmittingReview}
                className="w-full bg-black text-white h-12 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-neutral-800 transition-colors disabled:opacity-50"
              >
                {isSubmittingReview ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
