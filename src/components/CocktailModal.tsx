import type { Cocktail } from "../types/cocktail";

interface CocktailModalProps {
  cocktailDetails: Cocktail | undefined;
  isLoading: boolean;
}

export function CocktailModal({ cocktailDetails, isLoading }: CocktailModalProps) {
  if (isLoading) {
    return <p className="text-center text-sm">Loading details...</p>;
  }

  if (!cocktailDetails) {
    return <p className="text-center text-sm text-red-500">Cocktail details not found</p>;
  }

  return (
    <div className="space-y-4">
      <img
        src={cocktailDetails.strDrinkThumb || "/placeholder.svg"}
        alt={cocktailDetails.strDrink}
        className="w-full h-48 object-cover rounded"
      />
      <div>
        <h4 className="font-medium text-sm mb-2">Description</h4>
        <p className="text-xs text-gray-600">{cocktailDetails.strInstructions}</p>
      </div>
      <div>
        <h4 className="font-medium text-sm mb-2">Ingredients</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          {Array.from({ length: 15 }, (_, i) => i + 1)
            .map(i => {
              const ingredient = cocktailDetails[`strIngredient${i}`];
              const measure = cocktailDetails[`strMeasure${i}`];
              return ingredient ? `${measure || ""} ${ingredient}` : null;
            })
            .filter(Boolean)
            .map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
        </ul>
      </div>
      <div>
        <h4 className="font-medium text-sm mb-2">Category</h4>
        <p className="text-xs text-gray-600">{cocktailDetails.strCategory}</p>
      </div>
    </div>
  );
}
