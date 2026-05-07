import React from 'react';

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
};

class Search extends React.Component<SearchProps> {
  render() {
    return (
      <div className="search-section">
        <input
          type="text"
          placeholder="Search character..."
          value={this.props.value}
          onChange={(event) =>
            this.props.onChange(event.target.value)
          }
        />

        <button onClick={this.props.onSearch}>
          Search
        </button>
      </div>
    );
  }
}

export default Search;