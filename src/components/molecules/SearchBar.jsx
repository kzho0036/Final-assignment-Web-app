function SearchBar({
  searchValue,
  onSearchChange,
  remoteOnly,
  onRemoteToggle,
}) {
  return (
    <form className="search-panel" onSubmit={(event) => event.preventDefault()}>
      <label className="search-label" htmlFor="job-search">
        Search roles, companies, or cities
      </label>
      <div className="search-row">
        <input
          id="job-search"
          className="search-input"
          type="search"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Try designer, React, remote..."
        />
        <label className="filter-check">
          <input
            type="checkbox"
            checked={remoteOnly}
            onChange={(event) => onRemoteToggle(event.target.checked)}
          />
          Remote only
        </label>
      </div>
    </form>
  );
}

export default SearchBar;
