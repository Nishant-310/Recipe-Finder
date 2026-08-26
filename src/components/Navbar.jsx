import { useState } from "react";
import { Search, Hamburger } from "lucide-react";

const Navbar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  return (
    <nav className="bg-amber-100 px-4 py-4 shadow-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Hamburger size={32} className="text-amber-700" />

          <h1 className="text-2xl font-bold text-amber-800">
            Recipe Finder
          </h1>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-md"
        >
          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            placeholder="Search for a recipe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-amber-300 bg-white py-2 pl-10 pr-4 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
          />
        </form>

      </div>
    </nav>
  );
};

export default Navbar;