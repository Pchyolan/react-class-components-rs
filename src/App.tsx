import React from 'react';
import Search from './components/Search';
import Results from './components/Results';
import Loader from './components/Loader';
import type { Character } from './types';
import './App.css';

type AppState = {
  search: string;
  characters: Character[];
  loading: boolean;
  error: string;
  crashApp: boolean;
  lastSearch: string;
};

class App extends React.Component<object, AppState> {
  state: AppState = {
    search: '',
    characters: [],
    loading: false,
    error: '',
    crashApp: false,
    lastSearch: '',
  };

  componentDidMount() {
    const savedSearch =
      localStorage.getItem('search') || '';

    this.setState({
      search: savedSearch,
      lastSearch: savedSearch,
    });

    this.fetchCharacters(savedSearch);
  }

  fetchCharacters = async (
    searchTerm: string
  ) => {
    this.setState({
      loading: true,
      error: '',
    });

    try {
      const url = searchTerm
        ? `https://rickandmortyapi.com/api/character/?name=${searchTerm}`
        : 'https://rickandmortyapi.com/api/character';

      const response = await fetch(url);

      const data = await response.json();

      if (response.status === 404) {
        this.setState({
          characters: [],
          loading: false,
        });

        return;
      }

      if (!response.ok) {
        throw new Error();
      }

      setTimeout(() => {
        this.setState({
          characters: data.results,
          loading: false,
        });
      }, 300);
    } catch {
      this.setState({
        error: 'Something went wrong',
        loading: false,
      });
    }
  };

  handleInputChange = (value: string) => {
    this.setState({
      search: value,
    });
  };

  handleSearch = () => {
    const trimmedSearch =
      this.state.search.trim();

    if (
      trimmedSearch ===
      this.state.lastSearch
    ) {
      return;
    }

    localStorage.setItem(
      'search',
      trimmedSearch
    );

    this.setState({
      lastSearch: trimmedSearch,
    });

    this.fetchCharacters(trimmedSearch);
  };

  triggerError = () => {
    this.setState({
      crashApp: true,
    });
  };

  render() {
    if (this.state.crashApp) {
      throw new Error('Test error');
    }

    return (
      <div className="app">
        <h1 className="title">
          Character Search App
        </h1>

        <Search
          value={this.state.search}
          onChange={this.handleInputChange}
          onSearch={this.handleSearch}
        />

        {this.state.loading && <Loader />}

        {this.state.error && (
          <h2>{this.state.error}</h2>
        )}

        {!this.state.loading &&
          !this.state.error && (
            <Results
              characters={this.state.characters}
            />
          )}

        <button
          className="error-button"
          onClick={this.triggerError}
        >
          Error Button
        </button>
      </div>
    );
  }
}

export default App;