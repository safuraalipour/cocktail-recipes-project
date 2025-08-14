export interface Cocktail {
    idDrink: string;
    strDrink: string;
    strInstructions?: string;
    strDrinkThumb?: string;
    strCategory?: string;
    [key: string]: any;
}

export interface CocktailListProps {
    cocktails: Cocktail[];
    toggleFavorite: (id: string, e?: React.MouseEvent) => void;
    openModal: (cocktail: Cocktail) => void;
    favorites: string[];
}

export interface CocktailCard {
    cocktail: Cocktail;
    isFavorite: boolean;
    onToggleFavorite: (id: string, e: React.MouseEvent) => void;
    onOpenModal: (cocktail: Cocktail) => void;
}