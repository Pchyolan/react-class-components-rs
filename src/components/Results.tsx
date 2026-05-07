import React from 'react';
import Card from './Card';
import type { Character } from '../types';

type ResultsProps = {
  characters: Character[];
};

class Results extends React.Component<ResultsProps> {
  render() {
    if (this.props.characters.length === 0) {
      return (
        <div className="results-section">
          <h2>No characters found</h2>
        </div>
      );
    }

    return (
      <div className="results-section">
        {this.props.characters.map((character) => (
          <Card
            key={character.id}
            character={character}
          />
        ))}
      </div>
    );
  }
}

export default Results;