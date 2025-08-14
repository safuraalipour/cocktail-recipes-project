import { Heart } from "lucide-react";
import type { CocktailListProps } from "../types/cocktail";
import { CocktailCard } from "./CocktailCard";

interface CocktailGridProps extends CocktailListProps {
  title?: string;          
  showFavoritesHeader?: boolean; 
}

export function CocktailGrid({
  cocktails,
  favorites,
  toggleFavorite,
  openModal,
  title,
  showFavoritesHeader = false
}: CocktailGridProps) {
  const isFavoritesSection = showFavoritesHeader;

  return (
    <div className="mb-6">
      {isFavoritesSection && (
        <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
          <Heart className="h-4 w-4 text-red-500 mr-2" />
          {title || "Favorites"} ({cocktails.length})
        </h2>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 mb-6">
        {cocktails.map(cocktail => (
          <CocktailCard
            key={cocktail.idDrink}
            cocktail={cocktail}
            isFavorite={favorites?.includes(cocktail.idDrink) || isFavoritesSection}
            onToggleFavorite={toggleFavorite}
            onOpenModal={openModal}
            compact={isFavoritesSection}
          />
        ))}
      </div>

      {isFavoritesSection && <div className="border-b border-gray-200 mb-4"></div>}
    </div>
  );
}
