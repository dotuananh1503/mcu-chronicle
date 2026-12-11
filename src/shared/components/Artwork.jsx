import React from 'react';
import { Image } from './Image.jsx';
import { eventEmblems, themeIcons } from './artwork-icons.js';

export function EventArtwork({ event, eager = false, sizes, className = '' }) {
  return <div className={`event-art ${className}`} style={{ '--frame-angle': `${115 + event.order * 29}deg` }}>
    <Image urls={[...event.images, event.poster]} label={event.work} kind="art-foreground" sizes={sizes} eager fallback={eventEmblems[event.branch] || themeIcons[event.theme]} />
  </div>;
}

export function CharacterArtwork({ character, kind, sizes, eager = false, decorative = false }) {
  const { imageSource } = character;
  const scene = imageSource?.scene;
  return <Image urls={[imageSource?.url, imageSource?.alternate?.url]} label={scene || character.name} kind={scene ? `${kind} scene-portrait` : kind} sizes={sizes} eager={eager} decorative={decorative} fallback="person" />;
}
