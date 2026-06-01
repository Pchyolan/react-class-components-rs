import {
  Link,
  useParams,
  useSearchParams,
} from 'react-router-dom';

import { useCharacterQuery } from '../hooks/useCharacterQuery';

function DetailsPage() {
  const { id } = useParams();

  const [searchParams] =
    useSearchParams();

  const page =
    searchParams.get('page') || '1';

  const {
    data: character,
    isLoading,
  } = useCharacterQuery(id!);

  if (isLoading) {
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