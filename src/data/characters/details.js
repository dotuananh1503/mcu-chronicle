import detailsText from './character-details.txt?raw';

export const detailsByCharacter = Object.fromEntries(detailsText.trim().split(/\r?\n/).filter(line => line.trim() && !line.startsWith('#')).map(line => {
  const [id, journey, abilities] = line.split('|');
  return [id, { journey: journey.split('~'), abilities: abilities.split('~') }];
}));
