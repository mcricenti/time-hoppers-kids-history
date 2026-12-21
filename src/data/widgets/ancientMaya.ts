import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const MAYA_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'maya-rainforest-life': {
    title: '🌳 Tap to meet rainforest neighbors!',
    layout: 'pills',
    items: [
      {
        emoji: '🐆',
        label: 'Jaguar',
        infoAge8: 'The biggest cat in the Americas. It can swim and climb, and the Maya linked it with power and the night.',
        infoAge5: 'A big spotted cat that can swim!',
      },
      {
        emoji: '🐒',
        label: 'Howler Monkey',
        infoAge8: 'Its roar can be heard miles away through the forest. It is one of the loudest land animals.',
        infoAge5: 'A monkey with a super loud roar!',
      },
      {
        emoji: '🦜',
        label: 'Quetzal',
        infoAge8: 'A bird with shiny green tail feathers longer than its body. Only kings could wear its feathers.',
        infoAge5: 'A bird with long green tail feathers!',
      },
      {
        emoji: '🌳',
        label: 'Ceiba Tree',
        infoAge8: 'A giant tree that the Maya believed connected the sky, the earth, and the world below.',
        infoAge5: 'A giant, special tree!',
      },
    ],
  },
  'maya-pyramid-tour': {
    title: '🛕 Tap to climb El Castillo!',
    layout: 'deck',
    items: [
      {
        emoji: '🐍',
        label: 'Snake Heads',
        infoAge8: 'Big stone snake heads sit at the bottom of one stairway. They stand for the feathered serpent god, Kukulcán.',
        infoAge5: 'Stone snake heads at the bottom!',
      },
      {
        emoji: '🪜',
        label: '91 Steps',
        infoAge8: 'Each of the four stairways has 91 steps. Four times 91 is 364.',
        infoAge5: 'Each side has 91 steps.',
      },
      {
        emoji: '🛖',
        label: 'Top Step',
        infoAge8: 'Add the one platform at the top, and you get 365, the days in a year.',
        infoAge5: 'One more step on top makes 365!',
      },
      {
        emoji: '☀️',
        label: 'Shadow Snake',
        infoAge8: 'Near the spring and fall equinoxes, the late sun makes triangle shadows that look like a snake sliding down.',
        infoAge5: 'The sun makes a shadow that looks like a snake!',
      },
    ],
  },
  'maya-number-maker': {
    title: '🔢 Tap to build Maya numbers!',
    layout: 'pills',
    items: [
      {
        emoji: '⚫',
        label: '1 = •',
        infoAge8: 'One dot is 1. Two dots are 2. You can use up to four dots.',
        infoAge5: 'One dot is one!',
      },
      {
        emoji: '➖',
        label: '5 = ▬',
        infoAge8: 'One bar is 5. A bar with two dots on top is 7.',
        infoAge5: 'A bar is five!',
      },
      {
        emoji: '🔟',
        label: '13',
        infoAge8: 'Two bars make 10. Put three dots on top, and you get 13.',
        infoAge5: 'Two bars and three dots make 13!',
      },
      {
        emoji: '🐚',
        label: '0 = Shell',
        infoAge8: 'A shell means zero. It helps show empty places, like the 0 in 20.',
        infoAge5: 'A shell means zero!',
      },
    ],
  },
  'maya-calendar-wheels': {
    title: '⚙️ Tap the Maya calendars!',
    layout: 'pills',
    items: [
      {
        emoji: '🌀',
        label: '260 Days',
        infoAge8: 'The sacred calendar, called the Tzolk’in, mixed 13 numbers with 20 day names. It guided ceremonies and naming.',
        infoAge5: 'A special calendar with 260 days.',
      },
      {
        emoji: '☀️',
        label: '365 Days',
        infoAge8: 'The sun calendar, called the Haab’, had 18 months of 20 days, plus 5 extra days at the end.',
        infoAge5: 'A sun calendar with 365 days, like ours.',
      },
      {
        emoji: '⚙️',
        label: '52 Years',
        infoAge8: 'Turning together like gears, both calendars line up on the same pair of dates once every 52 years.',
        infoAge5: 'The two calendars match up every 52 years.',
      },
      {
        emoji: '♾️',
        label: 'Long Count',
        infoAge8: 'A giant counter of days since a starting day long ago. Its big cycle rolled over in December 2012.',
        infoAge5: 'A super long calendar that counts and counts!',
      },
    ],
  },
  'maya-cacao-steps': {
    title: '🍫 Tap to make Maya chocolate!',
    layout: 'deck',
    items: [
      {
        emoji: '🌳',
        label: 'Pick',
        infoAge8: 'Cut the football-shaped pods off the cacao tree trunk and scoop out the seeds.',
        infoAge5: 'Pick the pods from the tree.',
      },
      {
        emoji: '☀️',
        label: 'Dry and Roast',
        infoAge8: 'Let the seeds ferment and dry in the sun, then roast them over a fire.',
        infoAge5: 'Dry the beans and roast them.',
      },
      {
        emoji: '🪨',
        label: 'Grind',
        infoAge8: 'Grind the beans into a paste on a flat grinding stone called a metate.',
        infoAge5: 'Smash the beans on a stone.',
      },
      {
        emoji: '🫗',
        label: 'Froth',
        infoAge8: 'Mix with water and spices, then pour from high up between cups to make a thick foam.',
        infoAge5: 'Pour it back and forth to make foam!',
      },
    ],
  },
};
