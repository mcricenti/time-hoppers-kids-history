import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const TUBMAN_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'tubman-life-timeline': {
    title: '📅 Tap to walk through Harriet’s life!',
    layout: 'deck',
    items: [
      {
        emoji: '👶',
        label: '1822',
        infoAge8: 'Araminta Ross, called Minty, is born into slavery in Dorchester County, Maryland.',
        infoAge5: 'Baby Minty is born in Maryland.',
      },
      {
        emoji: '💍',
        label: '1844',
        infoAge8: 'Minty marries John Tubman, a free Black man, and takes the name Harriet.',
        infoAge5: 'Minty gets married and changes her name to Harriet.',
      },
      {
        emoji: '⭐',
        label: '1849',
        infoAge8: 'Harriet escapes and walks about 90 miles to freedom in Pennsylvania.',
        infoAge5: 'Harriet walks far away to be free!',
      },
      {
        emoji: '🏮',
        label: '1850 – 1860',
        infoAge8: 'Harriet makes about 13 trips back to Maryland and guides about 70 people to freedom.',
        infoAge5: 'Harriet goes back again and again to help people!',
      },
      {
        emoji: '🚢',
        label: '1863',
        infoAge8: 'Harriet helps lead the Combahee River Raid, and more than 700 people become free.',
        infoAge5: 'Harriet helps hundreds of people get free on boats!',
      },
    ],
  },
  'tubman-night-guides': {
    title: '🌙 Tap to see how Harriet found her way!',
    layout: 'pills',
    items: [
      {
        emoji: '⭐',
        label: 'North Star',
        infoAge8: 'On clear nights, walking toward the North Star meant walking north, toward freedom.',
        infoAge5: 'Follow the bright star to go north!',
      },
      {
        emoji: '🏞️',
        label: 'Rivers',
        infoAge8: 'Harriet knew which rivers to follow and where to cross. Walking in water could hide footprints.',
        infoAge5: 'Rivers showed the way!',
      },
      {
        emoji: '🤝',
        label: 'Trusted Helpers',
        infoAge8: 'Friends, free Black families, and other helpers gave food, rest, and directions.',
        infoAge5: 'Kind helpers gave food and a place to rest!',
      },
      {
        emoji: '👒',
        label: 'Disguises',
        infoAge8: 'Harriet sometimes dressed differently, carried things, or acted like someone else so no one would know her.',
        infoAge5: 'Harriet dressed up so nobody knew it was her!',
      },
    ],
  },
  'tubman-railroad-words': {
    title: '🚂 Tap each secret railroad code word!',
    layout: 'pills',
    items: [
      {
        emoji: '🧭',
        label: 'Conductor',
        infoAge8: 'A guide who led freedom seekers from one safe place to the next. Harriet was the most famous conductor.',
        infoAge5: 'A brave guide, like Harriet!',
      },
      {
        emoji: '🏠',
        label: 'Station',
        infoAge8: 'A safe house, barn, church, or other hiding place where freedom seekers could rest.',
        infoAge5: 'A safe place to rest and hide!',
      },
      {
        emoji: '🔑',
        label: 'Stationmaster',
        infoAge8: 'The person who ran a station and kept freedom seekers safe there.',
        infoAge5: 'The helper at the safe house!',
      },
      {
        emoji: '🧳',
        label: 'Passenger',
        infoAge8: 'A person escaping slavery and traveling to freedom.',
        infoAge5: 'A person going to freedom!',
      },
    ],
  },
  'tubman-combahee-raid': {
    title: '🚢 Tap each step of the river raid!',
    layout: 'deck',
    items: [
      {
        emoji: '🔭',
        label: '1. Scouting',
        infoAge8: 'Harriet’s scouts found out where Confederate soldiers waited and where mines were hidden in the river.',
        infoAge5: 'Harriet’s team looked around very carefully first!',
      },
      {
        emoji: '🌙',
        label: '2. Up the River',
        infoAge8: 'At night, Union steamboats with Black soldiers moved up the Combahee River, past the hidden mines.',
        infoAge5: 'At night, the boats sailed quietly up the river!',
      },
      {
        emoji: '🏃',
        label: '3. Running to Freedom',
        infoAge8: 'When the boat whistles blew, people working in the rice fields ran to the river, carrying children and belongings.',
        infoAge5: 'Toot toot! People ran to the boats!',
      },
      {
        emoji: '🕊️',
        label: '4. Free!',
        infoAge8: 'More than 700 people reached the boats and freedom. Many of the men then joined the Union army.',
        infoAge5: 'More than 700 people were free!',
      },
    ],
  },
  'tubman-honors': {
    title: '🏅 Tap to see how we remember Harriet today!',
    layout: 'pills',
    items: [
      {
        emoji: '🏞️',
        label: 'Maryland Park',
        infoAge8: 'The Harriet Tubman Underground Railroad National Historical Park protects the land where she grew up.',
        infoAge5: 'A park where Harriet grew up!',
      },
      {
        emoji: '🏡',
        label: 'Auburn Park',
        infoAge8: 'The Harriet Tubman National Historical Park in Auburn, New York, includes her home and the Home for the Aged.',
        infoAge5: 'You can visit Harriet’s house in New York!',
      },
      {
        emoji: '✉️',
        label: 'Stamp',
        infoAge8: 'In 1978 she became the first African American woman on a U.S. postage stamp.',
        infoAge5: 'Her picture was on a stamp!',
      },
      {
        emoji: '🏫',
        label: 'Schools',
        infoAge8: 'Many schools, streets, and statues across the country are named for Harriet Tubman.',
        infoAge5: 'Lots of schools have her name!',
      },
    ],
  },
};
