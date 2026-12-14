// Edit this file to update the site. Anything left as '' stays hidden.
export const site = {
  name: 'Madison Esports',
  mission: '',
  email: '',
  discord: '',
  socials: [
    { label: 'Twitch', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'X', url: '' },
  ],
};

// size = players per side
export const games = [
  { name: 'League of Legends', genre: 'MOBA', size: 5, about: 'Five champions per side push lanes and break the enemy base.' },
  { name: 'Valorant', genre: 'Shooter', size: 5, about: 'Attack or defend the spike with agents who each have their own abilities.' },
  { name: 'Rocket League', genre: 'Sports', size: 3, about: 'Rocket-powered cars play soccer in matches of three against three.' },
  { name: 'Counter-Strike 2', genre: 'Shooter', size: 5, about: 'Plant or defuse the bomb in round-based matches built on aim and utility.' },
  { name: 'Call of Duty', genre: 'Shooter', size: 4, about: 'Fast respawn and round-based modes fought four against four.' },
  { name: 'Overwatch 2', genre: 'Shooter', size: 5, about: 'Teams of heroes fight over objectives in tank, damage and support roles.' },
  { name: 'Apex Legends', genre: 'Shooter', size: 3, royale: true, about: 'Squads of three fight to be the last one standing.' },
  { name: 'Smite', genre: 'MOBA', size: 5, about: 'A third-person MOBA where each player controls a god.' },
];

// Add board members here. Put photos in public/ and set photo to e.g. '/board/alex.jpg'
export const board: { name: string; role: string; photo?: string }[] = [];

// Questions with an empty answer are not shown. Confirm answers with the club first.
export const faq = [
  { q: 'Is it only for competitive players?', a: 'No. There are competitive rosters and casual nights.' },
  { q: 'Who is the club for?', a: 'Collegiate and community players in Madison, WI.' },
  { q: 'Which games do you play?', a: games.map((g) => g.name).join(', ') + '.' },
  { q: 'Does it cost anything?', a: '' },
  { q: 'Is there an age requirement?', a: '' },
  { q: 'Do I need to be a student?', a: '' },
  { q: 'Where and when do you meet?', a: '' },
];

// Home page extras. Each stays hidden or falls back until you fill it in.
export const media = {
  // Put the file in the public/ folder, then set e.g. '/hero.mp4' and '/hero.jpg'
  heroVideo: '',
  heroPoster: '',
};

export const nextMatch = { title: '', status: '', date: '' }; // date as '2027-01-20'

export const news: { date: string; title: string; image: string; url: string }[] = [];
