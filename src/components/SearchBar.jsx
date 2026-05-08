function SearchBar({ searchTerm, setSearchTerm }) {
    
  return (
    <div className="max-w-4xl mx-auto mt-8 px-4">
      
      <input
        type="text"
        placeholder="Search for projects here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

    </div>
  );
}

export default SearchBar;