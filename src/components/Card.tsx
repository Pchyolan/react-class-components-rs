import React from 'react';
import type { Character } from '../types';

type CardProps = {
  character: Character;
};

class Card extends React.Component<CardProps> {
  render() {
    const { character } = this.props;

    return (
      <div className="card">
        <h3>{character.name}</h3>
        <p>{character.species}</p>
      </div>
    );
  }
}

export default Card;