import birthdayRoom from '../images/ChatGPT Image Jul 14, 2026, 12_15_25 PM (1).png';
import shyGlances from '../images/ChatGPT Image Jul 14, 2026, 12_15_25 PM (2).png';
import cakeMoment from '../images/ChatGPT Image Jul 14, 2026, 12_15_27 PM (3).png';
import plateMoment from '../images/ChatGPT Image Jul 14, 2026, 12_15_28 PM (4).png';

export type StoryStatus = 'Available' | 'Coming Tomorrow' | 'Coming Soon';

export type StoryScene = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Story = {
  day: number;
  date: string;
  title: string;
  subtitle: string;
  status: StoryStatus;
  coverImage: string;
  introduction?: string;
  scenes?: StoryScene[];
  ending?: {
    message: string;
    note: string;
  };
};

export const stories: Story[] = [
  {
    day: 1,
    date: 'July 14, 2026',
    title: 'The Plate That Started Everything',
    subtitle:
      'Day 1 — A random birthday party, two introverts, and one unexpected beginning.',
    status: 'Available',
    coverImage: plateMoment,
    introduction:
      'Neither of them went to the party expecting anything special. Viswa was simply trying to survive another social gathering. Dhruti was quietly enjoying the evening in her own little corner. But sometimes, the smallest moment changes everything.',
    scenes: [
      {
        title: 'A Random Birthday Party',
        description:
          'It was just another birthday party filled with conversations, music, balloons, cake, and people who seemed much more comfortable socializing than Viswa was.',
        image: birthdayRoom,
        imageAlt:
          'An illustrated birthday party with balloons, cake, guests, Viswa, and Dhruti across the room.',
      },
      {
        title: 'The Girl in the Black Dress',
        description:
          'Viswa was already getting bored when someone caught his attention. Across the room stood Dhruti, quietly holding her drink in a beautiful black dress. She looked different—not because she was trying to be noticed, but because she wasn’t.',
        image: birthdayRoom,
        imageAlt:
          'Viswa noticing Dhruti in a black dress from across the softly decorated party room.',
      },
      {
        title: 'Two Introverts and a Few Glances',
        description:
          'They were both introverts. Neither of them knew how to begin a conversation. Viswa kept looking for a natural reason to talk to her, while Dhruti quietly noticed him too.',
        image: shyGlances,
        imageAlt:
          'Viswa thinking about how to approach Dhruti while shy glances pass between them.',
      },
      {
        title: 'The Cake',
        description:
          'Then came the birthday cake. While everyone gathered around, Viswa finally found a reason to move closer. It wasn’t a perfect plan, but at least it was a beginning.',
        image: cakeMoment,
        imageAlt:
          'Viswa and Dhruti standing near the birthday cake as candles glow warmly.',
      },
      {
        title: 'Looking for a Plate',
        description:
          'After the cake was cut, Viswa started looking for a plate. Maybe he really needed one. Maybe he was also hoping that the girl in the black dress would notice.',
        image: plateMoment,
        imageAlt:
          'Viswa searching near the food table while Dhruti stands nearby with a gentle smile.',
      },
      {
        title: 'How It All Started',
        description:
          'Dhruti saw him searching and helped him find a plate. It was a tiny interaction—simple, ordinary, and probably forgettable to everyone else. But for Viswa and Dhruti, that was how it all started.',
        image: plateMoment,
        imageAlt:
          'Dhruti handing Viswa a plate at the birthday party food table.',
      },
    ],
    ending: {
      message:
        'Some love stories begin with flowers.\nSome begin with long conversations.\nOurs began when you helped me find a plate.',
      note:
        'That was today’s little story. Come back tomorrow—I have another memory waiting for you.',
    },
  },
  {
    day: 2,
    date: 'July 15, 2026',
    title: 'A Memory Waiting',
    subtitle: 'The next little page in this private storybook.',
    status: 'Coming Tomorrow',
    coverImage: cakeMoment,
  },
  {
    day: 3,
    date: 'July 16, 2026',
    title: 'Another Soft Beginning',
    subtitle: 'A future story for a future day.',
    status: 'Coming Soon',
    coverImage: shyGlances,
  },
  {
    day: 4,
    date: 'July 17, 2026',
    title: 'Saved for Later',
    subtitle: 'A little chapter still waiting to be written.',
    status: 'Coming Soon',
    coverImage: birthdayRoom,
  },
];
