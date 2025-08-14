  interface AlphabetFilterProps {
    activeLetter: string;
    setActiveLetter: (letter: string) => void;
  }
  
  export function AlphabetFilter({ activeLetter, setActiveLetter }: AlphabetFilterProps) {
    const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));
  
    return (
      <div className="flex-1 overflow-x-auto">
        <div className="flex space-x-4 min-w-max">
          {alphabet.map(letter => (
            <button
              key={letter}
              onClick={() => setActiveLetter(letter)}
              className={`px-2 py-1 text-xs font-medium whitespace-nowrap ${
                activeLetter === letter
                  ? "text-blue-600 bg-blue-50 rounded"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    );
  }
  