import { useEffect, useState } from "react";
import { getCocktailByName } from "../services/cocktailService";
import type { Cocktail } from "../types/cocktail";

export function useSearch(query: string) {
  const [results, setResults] = useState<Cocktail[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (query.length >= 3) {
        setLoading(true);
        try {
          const res = await getCocktailByName(query);
          setResults(res || []);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(handler);
  }, [query]);

  return { results, loading };
}
