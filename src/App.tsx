import { useEffect, useState } from 'react';

import {
  Outlet,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';

import Search from './components/Search';

import Results from './components/Results';

import Loader from './components/Loader';

import { useLocalStorage } from './hooks/useLocalStorage';

import type { Character } from './types';

import './App.css';

import { useTheme } from './context/useTheme';

import { SelectedItemsFlyout } from './components/flyout/SelectedItemsFlyout';

function App() {
  const { theme, toggleTheme } = useTheme();

  const [searchParams, setSearchParams] =
    useSearchParams();

  const navigate = useNavigate();

  const page =
    Number(searchParams.get('page')) || 1;

  const [search, setSearch] =
    useLocalStorage('search', '');

  const [characters, setCharacters] =
    useState<Character[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState('');

  useEffect(() => {
    const loadCharacters = async () => {
      setLoading(true);

      setError('');

      try {
        const url = search
          ? `https://rickandmortyapi.com/api/character/?page=${page}&name=${search}`
          : `https://rickandmortyapi.com/api/character?page=${page}`;

        const response = await fetch(url);

        const data = await response.json();

        if (response.status === 404) {
          setCharacters([]);

          setLoading(false);

          return;
        }

        if (!response.ok) {
          throw new Error();
        }

        setCharacters(data.results);

        setLoading(false);
      } catch {
        setError('Something went wrong');

        setLoading(false);
      }
    };

    loadCharacters();
  }, [page, search]);

  const handleSearch = () => {
    const trimmedSearch = search.trim();

    setSearch(trimmedSearch);

    setSearchParams({
      page: '1',
    });
  };

  const nextPage = () => {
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
      </nav>

      <h1 className="title">
        Character Search App
      </h1>

      <Search
        value={search}
        onChange={setSearch}
        onSearch={handleSearch}
      />

      {loading && <Loader />}

      {error && <h2>{error}</h2>}

      <div className="content-layout">
        <div className="results-side">
          {!loading && !error && (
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