import ProductsContainer from "@/components/products/ProductsContainer";
import React from "react";

// client components useSearchParams
// server searchParams
const ProductsPage = ({
  searchParams,
}: {
  searchParams: { layout?: string; search?: string };
}) => {
  const layout = searchParams.layout || "grid";
  const search = searchParams.search || "";
  return <ProductsContainer layout={layout} search={search} />;
};

export default ProductsPage;
