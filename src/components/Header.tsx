  interface HeaderProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
  }
  
  export function Header({ activeTab, setActiveTab }: HeaderProps) {
    return (
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex space-x-6 h-12 items-center">
            {["Home", "Cocktails List"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-2 py-1 text-xs font-medium ${
                  activeTab === tab
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>
    );
  }
  