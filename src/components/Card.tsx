import { Link } from 'react-router-dom';

import type { Character } from '../types';

import { useSelectedItemsStore } from '../store/selected-items.store';

type CardProps = {
  character: Character;
  page: number;
};

function Card({
  character,
  page,
}: CardProps) {
  const {
    toggleItem,
    isSelected,
  } = useSelectedItemsStore();

  return (
    <Link
      to={`/details/${character.id}?page=${page}`}
      className="card"
    >
      <input
        type="checkbox"
        checked={isSelected(character.id)}
        onClick={(event) => {
          event.stopPropagation();
        }}
        onChange={() =>
          toggleItem({
            id: character.id,
            name: character.name,
            description: character.species,
          })
        }
      />

      <h3>{character.name}</h3>

      <p>{character.species}</p>
    </Link>
  );
}

export default Card;