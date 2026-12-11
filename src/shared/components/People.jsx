import React from 'react';
import { characterById } from '../../data/characters/index.js';
import { CharacterArtwork } from './Artwork.jsx';

export function People({ ids, openCharacter }) {
  return <div className="people">{ids.map(id => {
    const character = characterById[id];
    return character && <button className="person-chip" key={id} onClick={() => openCharacter(id)}>
      <CharacterArtwork character={character} kind="avatar" sizes="32px" decorative />{character.name}
    </button>;
  })}</div>;
}
