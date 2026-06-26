import { getProducts } from "@/actions/product";
import ShopClient from "./ShopClient";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const products = await getProducts();

  return <ShopClient initialProducts={products} />;
}
