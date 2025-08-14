import { useState, useEffect } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("cocktail-favorites");
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch {
        console.warn("Could not parse saved favorites");
      }
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("cocktail-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((fav) => fav !== id);
      }
      return [...prev, id];
    });
  };

  return { favorites, toggleFavorite };
}

