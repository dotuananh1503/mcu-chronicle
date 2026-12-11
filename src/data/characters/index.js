import characterText from './characters.txt?raw';
import portraits from './character-portraits.json';
import { events } from '../events/index.js';
import { organizations } from '../organizations/index.js';
import { parseRows } from '../parse-rows.js';

const visionQuestReunion = ['TheWrap · Gia đình Maximoff trong VisionQuest', 'https://www.thewrap.com/creative-content/tv-shows/visionquest-episode-8-finale-billy-joe-locke-appearance-explained/'];
const ironheartFinale = ['GamesRadar+ · Tập cuối Ironheart', 'https://www.gamesradar.com/entertainment/marvel-tv-shows/ironheart-ending-explained-mephisto-natalie/'];
const characterSources = {
  wanda: [['TVLine · Wanda trong tập cuối VisionQuest', 'https://www.tvline.com/2313041/visionquest-finale-recap-elizabeth-olsen-return-wanda-scarlet-witch/']],
  vision: [visionQuestReunion],
  billy: [visionQuestReunion],
  jeanmcu: [
    ['Sony Pictures · Spider-Man: Brand New Day', 'https://www.sonypictures.com/movies/spidermanbrandnewday'],
    ['The Credits · Phỏng vấn biên kịch Brand New Day', 'https://www.motionpictures.org/2026/08/spider-man-brand-new-day-writers-chris-mckenna-erik-sommers-on-finding-the-storys-missing-piece/'],
  ],
  tommy: [visionQuestReunion, ['9to5Marvel · Tommy Shepherd trong VisionQuest', 'https://www.9to5marvel.com/who-is-tommy-shepherd-speed-visionquest/']],
  riri: [ironheartFinale],
  hood: [ironheartFinale],
  mephisto: [ironheartFinale],
  simon: [['GamesRadar+ · Cái kết Wonder Man', 'https://www.gamesradar.com/entertainment/marvel-tv-shows/wonder-man-ending-explained/']],
};

export const characters = parseRows(characterText).map(([id, name, real, actor, universe, team, powers, bio, status]) => {
  const related = events.filter(event => event.people.includes(id)).map(event => event.id);
  return {
    id, name, real, actor, universe, team, powers, bio, status, imageSource: portraits[id], events: related,
    sources: characterSources[id],
    organizations: organizations.filter(organization => Object.hasOwn(organization.people, id)),
  };
});
export const characterById = Object.fromEntries(characters.map(character => [character.id, character]));
