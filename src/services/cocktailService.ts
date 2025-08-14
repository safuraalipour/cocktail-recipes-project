import { api } from "../lib/api";
import type { Cocktail } from "../types/cocktail";

export const getCocktailsByLetter = async (letter: string): Promise<Cocktail[]> => {
  const { data } = await api.get(`/search.php?f=${letter}`);
  return data.drinks || [];
};

export const getCocktailById = async (id: number) => {
    const {data} = await api.get(`/lookup.php?i=${id}`);
    return data.drinks[0];
};

export const getCocktailByName = async (name: string) => {
    if (!name || name.length < 3) return []; 
    const {data} = await api.get(`/search.php?s=${name}`);
    return data.drinks || [];
};
  