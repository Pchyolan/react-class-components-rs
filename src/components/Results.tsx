import Card from './Card';

import type { Character } from '../types';

type ResultsProps = {
  characters: Character[];
  page: number;
};

function Results({
  characters,
  page,
}: ResultsProps) {
  if (characters.length === 0) {
    return (
      <div className="results-section">
        <h2>No characters found</h2>
      </div>
    );
  }

  return (
    <div className="results-section">
      {characters.map((character) => (
        <Card
          key={character.id}
          character={character}
          page={page}
        />
      ))}
    </div>
  );
}

export default Results;