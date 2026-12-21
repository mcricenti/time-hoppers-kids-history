import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const REVOLUTION_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'rev-thirteen-colonies': {
    title: '🗺️ Tap to visit the three groups of colonies!',
    layout: 'pills',
    items: [
      {
        emoji: '🐟',
        label: 'New England',
        infoAge8: 'Massachusetts, New Hampshire, Connecticut, and Rhode Island. Rocky soil, so many people fished, built ships, and traded.',
        infoAge5: 'Up north, people fished and built ships!',
      },
      {
        emoji: '🌾',
        label: 'Middle Colonies',
        infoAge8: 'New York, New Jersey, Pennsylvania, and Delaware. Good soil for wheat, so they were called the breadbasket colonies.',
        infoAge5: 'In the middle, farmers grew lots of wheat for bread!',
      },
      {
        emoji: '🌿',
        label: 'Southern Colonies',
        infoAge8: 'Maryland, Virginia, North Carolina, South Carolina, and Georgia. Big farms grew tobacco and rice, using the forced work of enslaved people.',
        infoAge5: 'Down south, big farms grew tobacco and rice.',
      },
    ],
  },
  'rev-tea-party-steps': {
    title: '🫖 Tap to follow the Tea Party night!',
    layout: 'deck',
    items: [
      {
        emoji: '🏛️',
        label: 'Big Meeting',
        infoAge8: 'Thousands of people met at the Old South Meeting House to talk about the tea ships.',
        infoAge5: 'Lots of people met to talk about the tea.',
      },
      {
        emoji: '🎭',
        label: 'Disguises',
        infoAge8: 'About 150 men put on disguises and blackened their faces with soot so no one would know them.',
        infoAge5: 'The men put on disguises.',
      },
      {
        emoji: '🪓',
        label: 'Open the Chests',
        infoAge8: 'On the three ships, they lifted the chests on deck and broke them open with axes.',
        infoAge5: 'They opened the tea boxes.',
      },
      {
        emoji: '🌊',
        label: 'Splash!',
        infoAge8: 'They dumped 342 chests of tea into Boston Harbor in about three hours.',
        infoAge5: 'Splash! All the tea went in the water!',
      },
    ],
  },
  'rev-lantern-signal': {
    title: '🏮 Tap the lantern signals!',
    layout: 'pills',
    items: [
      {
        emoji: '🕯️',
        label: 'One Lantern',
        infoAge8: 'One lantern meant the British soldiers were marching out of Boston by land.',
        infoAge5: 'One light means they are coming by land!',
      },
      {
        emoji: '🏮',
        label: 'Two Lanterns',
        infoAge8: 'Two lanterns meant the soldiers were crossing the river by boat. On April 18, 1775, there were two!',
        infoAge5: 'Two lights means they are coming by boat!',
      },
      {
        emoji: '⛪',
        label: 'The Steeple',
        infoAge8: 'The lanterns hung in the tall steeple of the Old North Church, where Patriots across the river could see them.',
        infoAge5: 'The lights were high up in a church tower.',
      },
    ],
  },
  'rev-declaration-ideas': {
    title: '📜 Tap the big ideas in the Declaration!',
    layout: 'pills',
    items: [
      {
        emoji: '⚖️',
        label: 'Created Equal',
        infoAge8: 'It says all men are created equal. Over time, Americans worked to make that true for everyone.',
        infoAge5: 'Everyone should be treated the same.',
      },
      {
        emoji: '🕊️',
        label: 'Rights',
        infoAge8: 'It says people have rights to life, liberty, and the pursuit of happiness.',
        infoAge5: 'People have the right to live, be free, and be happy.',
      },
      {
        emoji: '🗳️',
        label: 'The People Decide',
        infoAge8: 'It says a government gets its power from the people it rules.',
        infoAge5: 'The people should be in charge.',
      },
      {
        emoji: '✂️',
        label: 'Breaking Away',
        infoAge8: 'It lists the colonists’ complaints about the king and says the colonies are now free states.',
        infoAge5: 'It says the colonies are free from the king.',
      },
    ],
  },
  'rev-war-timeline': {
    title: '📅 Tap to march through the war!',
    layout: 'deck',
    items: [
      {
        emoji: '🐎',
        label: '1775',
        infoAge8: 'The first battles happen at Lexington and Concord. George Washington is chosen to lead the army.',
        infoAge5: 'The war begins!',
      },
      {
        emoji: '📜',
        label: '1776',
        infoAge8: 'The Declaration of Independence is adopted. On Christmas night, Washington crosses the icy Delaware River.',
        infoAge5: 'The big letter is written, and Washington crosses the icy river!',
      },
      {
        emoji: '❄️',
        label: '1777 – 1778',
        infoAge8: 'The army spends a hard winter at Valley Forge and trains to get stronger. France joins as an ally.',
        infoAge5: 'A cold winter, and France becomes a friend.',
      },
      {
        emoji: '🏳️',
        label: '1781',
        infoAge8: 'American and French forces trap the British army at Yorktown, Virginia, and it surrenders.',
        infoAge5: 'The Patriots win a giant battle!',
      },
      {
        emoji: '🕊️',
        label: '1783',
        infoAge8: 'Britain signs the Treaty of Paris and agrees that the United States is free.',
        infoAge5: 'Peace! America is free!',
      },
    ],
  },
};
