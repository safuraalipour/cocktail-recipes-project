import { useQuery } from "@tanstack/react-query";
import { getCocktailsByLetter, getCocktailById } from "../services/cocktailService";

export function useCocktails(letter: string) {
  return useQuery({
    queryKey: ["cocktails", letter],
    queryFn: () => getCocktailsByLetter(letter),
  });
}

export function useCocktailDetails(id?: string) {
  return useQuery({
    queryKey: ["cocktailDetails", id],
    queryFn: () => getCocktailById(id),
    enabled: !!id,
  });
}
