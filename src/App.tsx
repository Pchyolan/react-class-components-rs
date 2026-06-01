import { useSearchParams, Outlet, useNavigate } from 'react-router-dom';

import { useQueryClient } from '@tanstack/react-query';

import Search from './components/Search';
import Results from './components/Results';
import Loader from './components/Loader';

import { useLocalStorage } from './hooks/useLocalStorage';
import { useCharactersQuery } from './hooks/useCharactersQuery';

import './App.css';

import { useTheme } from './context/useTheme';

import { SelectedItemsFlyout } from './components/flyout/SelectedItemsFlyout';

function App() {
  const { theme, toggleTheme } = useTheme();

  const queryClient = useQueryClient();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const navigate = useNavigate();

  const page =
    Number(searchParams.get('page')) || 1;

  const [search, setSearch] =
    useLocalStorage('search', '');

  const {
    data: characters = [],
    isLoading,
    error,
  } = useCharactersQuery(page, search);

  const handleSearch = () => {
    const trimmedSearch = search.trim();

    setSearch(trimmedSearch);

    setSearchParams({
      page: '1',
    });
  };

  const nextPage = () => {
    if (page >= 42) {
      return;
    }

    setSearchParams({
      page: String(page + 1),
    });
  };

  const prevPage = () => {
    if (page === 1) {
      return;
    }

    setSearchParams({
      page: String(page - 1),
    });
  };

  const refreshData = () => {
    queryClient.invalidateQueries({
      queryKey: ['characters'],
    });

    queryClient.invalidateQueries({
      queryKey: ['character'],
    });
  };

  return (
    <div className="app">
      <nav className="nav">
        <button onClick={toggleTheme}>
          Theme: {theme}
        </button>

        <button onClick={() => navigate('/')}>
          Home
        </button>

        <button
          onClick={() => navigate('/about')}
        >
          About
        </button>

        <button onClick={refreshData}>
          Refresh
        </button>
      </nav>

      <h1 className="title">
        Character Search App
      </h1>

      <Search
        value={search}
        onChange={setSearch}
        onSearch={handleSearch}
      />

      {isLoading && <Loader />}

      {error && (
        <h2>Something went wrong</h2>
      )}

      <div className="content-layout">
        <div className="results-side">
          {!isLoading && !error && (
            <>
              <Results
                characters={characters}
                page={page}
              />

              <div className="pagination">
                <button onClick={prevPage}>
                  Prev
                </button>

                <span>Page {page}</span>

                <button onClick={nextPage}>
                  Next
                </button>
              </div>
            </>
          )}
        </div>

        <div className="details-side">
          <Outlet />
        </div>
      </div>

      <SelectedItemsFlyout />
    </div>
  );
}

export default App;