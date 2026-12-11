import stills from './film-stills.json';
import media from '../media/media.json';

export const themes = {
  infinity: {
    title: 'Infinity Saga',
    eyebrow: 'The Infinity Stones',
    description: 'Từ thuở khai sinh đến trận chiến cuối cùng của Avengers. Một vũ trụ, sáu viên đá, một lựa chọn.',
    heroes: [...media.events.infinitywar, ...media.events.endgame],
  },
  multi: {
    title: 'Multiverse Saga',
    eyebrow: 'Beyond the Sacred Timeline',
    description: 'Các dòng thời gian phân nhánh, những thực tại va chạm và sự trỗi dậy của Doctor Doom.',
    heroes: [...media.events.loki2, ...media.events.strange2],
  },
  xmen: {
    title: 'Fox X-Men',
    eyebrow: 'The Mutant Legacy',
    description: 'Lịch sử dị nhân, cuộc chiến Sentinel và hai dòng thời gian đối lập.',
    heroes: [...stills.xdofp.map(still => still.url), ...stills.x1.map(still => still.url), ...media.events.xdofp, ...media.events.x1],
  },
};
