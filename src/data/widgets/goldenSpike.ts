import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const RAIL_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'rail-before-after': {
    title: '⏱️ Tap to compare a trip across America!',
    layout: 'pills',
    items: [
      {
        emoji: '🐂',
        label: 'Wagon (1850s)',
        infoAge8: 'About five months of bumpy roads, river crossings, deserts, and mountains.',
        infoAge5: 'Months and months in a bumpy wagon!',
      },
      {
        emoji: '⛵',
        label: 'Ship (1850s)',
        infoAge8: 'Weeks or months at sea, either around South America or with a jungle crossing in Panama.',
        infoAge5: 'A long, long boat ride!',
      },
      {
        emoji: '🐎',
        label: 'Stagecoach (1860s)',
        infoAge8: 'Fast stagecoaches could cross much of the West in about three or four weeks, but rides were rough and crowded.',
        infoAge5: 'A bouncy horse coach ride for weeks!',
      },
      {
        emoji: '🚂',
        label: 'Train (1869)',
        infoAge8: 'From New York to San Francisco in about a week. You could even sleep in a train car!',
        infoAge5: 'Only about one week! Choo choo!',
      },
    ],
  },
  'rail-tunnel-blasting': {
    title: '⛰️ Tap to see how workers beat the mountains!',
    layout: 'pills',
    items: [
      {
        emoji: '🔨',
        label: 'Hand Drills',
        infoAge8: 'One worker held a steel drill while others hit it with heavy hammers, making a hole in the rock.',
        infoAge5: 'Bang, bang! Hammers made holes in the rock!',
      },
      {
        emoji: '🧨',
        label: 'Black Powder',
        infoAge8: 'Workers filled the holes with black powder and lit a fuse to blast the rock apart.',
        infoAge5: 'Boom! The powder broke the rock!',
      },
      {
        emoji: '🧪',
        label: 'Nitroglycerin',
        infoAge8: 'Later they used nitroglycerin, which was much stronger but could explode by accident. It was very dangerous.',
        infoAge5: 'A super strong, super dangerous liquid that went BOOM!',
      },
      {
        emoji: '🕳️',
        label: 'Digging From the Middle',
        infoAge8: 'For the Summit Tunnel, workers dug a shaft down into the middle so they could tunnel in four directions at once.',
        infoAge5: 'They dug from both ends and the middle to go faster!',
      },
    ],
  },
  'rail-track-laying': {
    title: '🛤️ Tap each step to lay track!',
    layout: 'deck',
    items: [
      {
        emoji: '🚜',
        label: '1. Grade',
        infoAge8: 'Graders used shovels, picks, and horse-drawn scrapers to make a flat, smooth path called a grade.',
        infoAge5: 'Make the ground flat and smooth!',
      },
      {
        emoji: '🪵',
        label: '2. Ties',
        infoAge8: 'Workers laid wooden ties across the grade, one after another, like the rungs of a ladder.',
        infoAge5: 'Lay down wooden boards like a ladder!',
      },
      {
        emoji: '🛤️',
        label: '3. Rails',
        infoAge8: 'A team lifted each heavy rail off a cart and dropped it into place on the ties.',
        infoAge5: 'Drop the long metal rails on top!',
      },
      {
        emoji: '🔨',
        label: '4. Spikes',
        infoAge8: 'Spikers drove iron spikes with a few swings each to hold the rails down tight.',
        infoAge5: 'Hammer the spikes! Bang!',
      },
      {
        emoji: '🪨',
        label: '5. Ballast',
        infoAge8: 'Workers packed dirt and gravel, called ballast, around the ties to keep the track steady.',
        infoAge5: 'Pack in rocks to keep it steady!',
      },
    ],
  },
  'rail-ten-mile-day': {
    title: '🏁 Tap through the record-breaking day!',
    layout: 'deck',
    items: [
      {
        emoji: '🌅',
        label: 'Morning',
        infoAge8: 'At about 7 a.m. on April 28, 1869, a whistle blew and the work began.',
        infoAge5: 'Tweet! The whistle blows. Go!',
      },
      {
        emoji: '👷',
        label: 'The Team',
        infoAge8: 'About 1,000 men worked in a line. Chinese workers set ties, spiked, and bolted, and eight Irish workers lifted rails.',
        infoAge5: 'Lots of workers worked as one big team!',
      },
      {
        emoji: '🐎',
        label: 'Moving Fast',
        infoAge8: 'Horses pulled carts full of rails to the front. The line moved forward about a mile an hour.',
        infoAge5: 'Horses brought the rails. Hurry, hurry!',
      },
      {
        emoji: '🏆',
        label: 'Ten Miles!',
        infoAge8: 'By evening they had laid ten miles and 56 feet of track, beating the Union Pacific’s record.',
        infoAge5: 'Ten miles in one day! A record!',
      },
    ],
  },
  'rail-golden-spike-day': {
    title: '🏅 Tap to explore the golden spike ceremony!',
    layout: 'pills',
    items: [
      {
        emoji: '🥇',
        label: 'The Gold Spike',
        infoAge8: 'A spike made of gold with words engraved on it. It was only tapped in gently and then taken back out.',
        infoAge5: 'A shiny spike made of gold!',
      },
      {
        emoji: '🪵',
        label: 'The Last Tie',
        infoAge8: 'The last tie was made of polished laurel wood with a silver plate, instead of plain wood.',
        infoAge5: 'The last wooden board was extra fancy!',
      },
      {
        emoji: '⚡',
        label: 'Telegraph Wire',
        infoAge8: 'Wires were hooked to the hammer and spike so the whole country could hear the news by telegraph.',
        infoAge5: 'A wire sent the news across the country!',
      },
      {
        emoji: '📸',
        label: 'The Photo',
        infoAge8: 'Photographer Andrew J. Russell took a famous picture of the two engines with workers cheering in between.',
        infoAge5: 'A photographer took a famous picture!',
      },
    ],
  },
};
