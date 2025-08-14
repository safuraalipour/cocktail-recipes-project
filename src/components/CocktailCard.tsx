import { Heart } from "lucide-react";
import type { CocktailCard as CocktailCardProps } from "../types/cocktail";

interface Props extends CocktailCardProps {
  compact?: boolean; 
}

export function CocktailCard({ cocktail, isFavorite, compact = false, onToggleFavorite, onOpenModal }: Props) {
  return (
    <div
      className={`bg-white border border-gray-100 rounded shadow-sm hover:shadow-md cursor-pointer
        ${compact ? "scale-90" : "scale-100"} transition-transform`}
      onClick={() => onOpenModal(cocktail)}
    >
      <img
        src={cocktail.strDrinkThumb || "/placeholder.svg"}
        alt={cocktail.strDrink}
        className={`${compact ? "h-36" : "h-48"} w-full object-cover`}
      />
      <div className="p-2">
        <h3 className={`font-medium ${compact ? "text-xs" : "text-sm"}`}>{cocktail.strDrink}</h3>
        <p className="text-xs text-gray-500 line-clamp-2">{cocktail.strInstructions}</p>
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs">{cocktail.strCategory}</span>
          <button onClick={(e) => onToggleFavorite(cocktail.idDrink, e)}>
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
