import { Link } from 'react-router-dom';

import type { Character } from '../types';

type CardProps = {
  character: Character;
  page: number;
};

function Card({
  character,
  page,
}: CardProps) {
  return (
    <Link
      to={`/details/${character.id}?page=${page}`}
      className="card"
    >
      <h3>{character.name}</h3>

      <p>{character.species}</p>
    </Link>
  );
}

export default Card;