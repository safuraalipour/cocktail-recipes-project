import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { useCocktails, useCocktailDetails } from "../hooks/useCocktails";
import { useFavorites } from "../hooks/useFavorites";
import { useSearch } from "../hooks/useSearch";
import type { Cocktail } from "../types/cocktail";
import { 
    Header, 
    AlphabetFilter, 
    SearchBar, 
    CocktailModal,
    CocktailGrid
} from "../components";

export default function CocktailsScreen() {
  const [activeLetter, setActiveLetter] = useState("A");
  const [activeTab, setActiveTab] = useState("Cocktails List");
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: cocktails = [], isLoading, isError } = useCocktails(activeLetter);
  const { results: searchResults } = useSearch(searchQuery);
  const { data: cocktailDetails, isLoading: isDetailsLoading } = useCocktailDetails(selectedCocktail?.idDrink);
  const { favorites, toggleFavorite } = useFavorites();

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError) return <p className="text-center text-red-500">Error fetching cocktails</p>;

  const displayCocktails =
    searchQuery.length >= 3
      ? searchResults
      : cocktails.filter(c =>
          c.strDrink.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.strInstructions?.toLowerCase().includes(searchQuery.toLowerCase())
        );

  const favoriteCocktails = cocktails.filter(c => favorites.includes(c.idDrink));

  return (
    <div className="min-h-screen bg-white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <AlphabetFilter activeLetter={activeLetter} setActiveLetter={setActiveLetter} />
          <SearchBar query={searchQuery} setQuery={setSearchQuery} />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-3">
          {favoriteCocktails.length > 0 && (
            <CocktailGrid
              cocktails={favoriteCocktails}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              openModal={setSelectedCocktail}
              title="Favorites"
              showFavoritesHeader
            />
          )}

          <CocktailGrid
            cocktails={displayCocktails}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            openModal={setSelectedCocktail}
          />

          {displayCocktails.length === 0 && (
            <p className="text-center text-sm text-gray-500 py-6">No cocktails found</p>
          )}
      </main>

      <Transition appear show={!!selectedCocktail} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => setSelectedCocktail(null)}>
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="max-w-md w-full bg-white rounded-lg p-6 shadow-lg">
              <CocktailModal cocktailDetails={cocktailDetails} isLoading={isDetailsLoading} />
            </Dialog.Panel>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}
