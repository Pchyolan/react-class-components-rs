type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
};

function Search({
  value,
  onChange,
  onSearch,
}: SearchProps) {
  return (
    <div className="search-section">
      <input
        type="text"
        placeholder="Search character..."
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
      />

      <button onClick={onSearch}>
        Search
      </button>
    </div>
  );
}

export default Search;