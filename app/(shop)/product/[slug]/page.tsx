import { getProductBySlug } from "@/actions/product";
import ProductClient from "./ProductClient";
import { notFound } from "next/navigation";
import { use } from "react";

export default async function ProductDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductClient product={product} />;
}
