function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      className="search-input"
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;