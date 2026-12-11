export const characterGroups = [
  { id: 'avengers', name: 'Avengers', icon: 'brand', color: '#f7a46e', teams: ['Avengers'] },
  { id: 'x-men', name: 'X-Men & dị nhân', icon: 'mutant', color: '#f8d774',
    teams: ['X-Men', 'X-Force', 'Dị nhân', 'New Mutants', 'Weapon X', 'Trask Industries', 'Hellfire Club', 'Four Horsemen'],
    members: ['cassandra', 'sabretooth', 'vanessa'] },
  { id: 'fantastic-four', name: 'Fantastic Four', icon: 'spark', color: '#8dcfff',
    teams: ['Fantastic Four', 'Sứ giả Galactus'], members: ['galactus'] },
  { id: 'guardians', name: 'Guardians of the Galaxy', icon: 'orbit', color: '#c6a5ff',
    teams: ['Guardians', 'Ravagers', 'Knowhere', 'Kree', 'Celestial'], members: ['evolutionary'] },
  { id: 'new-avengers', name: 'Thunderbolts* / New Avengers', icon: 'users', color: '#ffb396',
    teams: ['New Avengers', 'Thunderbolts'] },
  { id: 'spider-man', name: 'Spider-Man', icon: 'person', color: '#ff9f9f',
    teams: ['Gia đình Parker'], members: ['peter', 'peterraimi', 'peterwebb', 'vulture', 'mysterio', 'goblin', 'otto', 'electro'] },
  { id: 'wakanda', name: 'Wakanda & Talokan', icon: 'gem', color: '#b9a7ff', teams: ['Wakanda', 'Talokan'] },
  { id: 'asgard', name: 'Asgard', icon: 'spark', color: '#f8c985',
    teams: ['Asgard', 'New Asgard', 'Dark Elves'], members: ['gorr'] },
  { id: 'mystic-arts', name: 'Kamar-Taj & huyền thuật', icon: 'spark', color: '#e5a7ee',
    teams: ['Kamar-Taj', 'Huyền thuật', 'Masters of the Mystic Arts', 'Siêu nhiên', 'Thực thể siêu nhiên', 'Khonshu', 'Thần Ai Cập'],
    members: ['death'] },
  { id: 'multiverse', name: 'TVA & đa vũ trụ', icon: 'infinity', color: '#85e5cf',
    teams: ['TVA', 'Illuminati', 'Guardians of Multiverse', 'Watchers', 'Kháng cự Void'], members: ['carter', 'kang'] },
  { id: 'agencies', name: 'Tình báo & tổ chức', icon: 'brand', color: '#a8c5ff',
    teams: ['S.H.I.E.L.D.', 'S.W.O.R.D.', 'Stark Industries', 'HYDRA', 'Ten Rings', 'Skrull', 'Skrull nổi loạn'], members: ['sharon'] },
  { id: 'cosmic', name: 'Eternals & thế lực vũ trụ', icon: 'orbit', color: '#a9d8f2', teams: ['Eternals', 'Celestials', 'Black Order'] },
  { id: 'others', name: 'Các tuyến truyện khác', icon: 'person', color: '#c4ccd9' },
];

export function getCharacterGroup({ id, team }) {
  const teams = team.split(' / ');
  // Ưu tiên tuyến truyện đã chọn khi nhân vật xuất hiện ở nhiều nhóm.
  return characterGroups.find(group => group.members?.includes(id))
    ?? characterGroups.find(group => group.teams?.some(team => teams.includes(team)))
    ?? characterGroups.at(-1);
}
