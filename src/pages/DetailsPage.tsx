import { useEffect, useState } from 'react';

import {
  Link,
  useParams,
  useSearchParams,
} from 'react-router-dom';

import type { Character } from '../types';

function DetailsPage() {
  const { id } = useParams();

  const [searchParams] =
    useSearchParams();

  const page =
    searchParams.get('page') || '1';

  const [character, setCharacter] =
    useState<Character | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetch(
      `https://rickandmortyapi.com/api/character/${id}`
    )
      .then((response) => response.json())
      .then((data) => {
        setCharacter(data);

        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details-panel">
      <Link to={`/?page=${page}`}>
        Close
      </Link>

      <h2>{character?.name}</h2>

      <p>{character?.species}</p>
    </div>
  );
}

export default DetailsPage;