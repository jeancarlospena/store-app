import SectionTitle from "@/components/global/SectionTitle";
import ProductsGrid from "@/components/products/ProductsGrid";
import { fetchUserFavorites } from "@/utils/actions";
import React from "react";

const FavoritesPage = async () => {
  const favorites = await fetchUserFavorites();
  if (favorites.length === 0)
    return <SectionTitle text="You ave no favorites yet" />;

  return (
    <div>
      <SectionTitle text="Favorites" />
      <ProductsGrid
        products={favorites.map((favorites) => favorites.product)}
      />
    </div>
  );
};

export default FavoritesPage;
