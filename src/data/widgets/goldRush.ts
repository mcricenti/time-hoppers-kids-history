import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const GOLD_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'gold-real-or-fools': {
    title: '🔍 Tap each test: real gold or fool’s gold?',
    layout: 'pills',
    items: [
      {
        emoji: '🔨',
        label: 'Hit It',
        infoAge8: 'Real gold is soft and bends flat. Fool’s gold, called pyrite, is hard and breaks into pieces.',
        infoAge5: 'Gold squishes flat. Fool’s gold breaks!',
      },
      {
        emoji: '☀️',
        label: 'Turn It',
        infoAge8: 'Real gold shines the same warm yellow from every side. Pyrite flashes brassy and glittery as you turn it.',
        infoAge5: 'Real gold shines the same from every side!',
      },
      {
        emoji: '🔷',
        label: 'Look at Shape',
        infoAge8: 'Pyrite often grows in sharp little cubes. Gold in streams is usually flakes or rounded nuggets.',
        infoAge5: 'Fool’s gold looks like tiny boxes!',
      },
      {
        emoji: '⚖️',
        label: 'Feel the Weight',
        infoAge8: 'Gold is much heavier than pyrite. A small piece of gold feels surprisingly heavy in your hand.',
        infoAge5: 'Real gold feels super heavy!',
      },
    ],
  },
  'gold-three-routes': {
    title: '🧭 Tap each way to get to California!',
    layout: 'pills',
    items: [
      {
        emoji: '🐂',
        label: 'By Wagon',
        infoAge8: 'About 2,000 miles over plains, deserts, and mountains. It often took about five months.',
        infoAge5: 'A long, bumpy wagon ride for months!',
      },
      {
        emoji: '⛵',
        label: 'Around Cape Horn',
        infoAge8: 'A sea trip of about 18,000 miles around the stormy tip of South America. It could take five to eight months.',
        infoAge5: 'A really, really long boat ride!',
      },
      {
        emoji: '🌴',
        label: 'Panama Shortcut',
        infoAge8: 'Sail to Panama, cross the jungle by canoe and mule, then sail north. Faster, but people often caught dangerous fevers.',
        infoAge5: 'Boat, then jungle, then boat again!',
      },
    ],
  },
  'gold-mining-tools': {
    title: '⛏️ Tap each tool in the miner’s kit!',
    layout: 'pills',
    items: [
      {
        emoji: '🥘',
        label: 'Gold Pan',
        infoAge8: 'A wide metal pan for swirling dirt and water. Simple, but slow.',
        infoAge5: 'Swirl, swirl, find gold!',
      },
      {
        emoji: '👶',
        label: 'Rocker',
        infoAge8: 'A wooden box on rockers like a cradle. Two or more miners could wash much more dirt with it.',
        infoAge5: 'A rocking box, like a baby’s cradle!',
      },
      {
        emoji: '🪵',
        label: 'Sluice',
        infoAge8: 'A long wooden trough. Water rushed through, and gold got caught behind little bars called riffles.',
        infoAge5: 'A long wooden water slide that catches gold!',
      },
      {
        emoji: '⛏️',
        label: 'Pick and Shovel',
        infoAge8: 'Miners used picks and shovels to dig gravel from riverbanks and hillsides.',
        infoAge5: 'Dig, dig, dig!',
      },
    ],
  },
  'gold-boomtown-life': {
    title: '🏘️ Tap to explore a gold rush town!',
    layout: 'pills',
    items: [
      {
        emoji: '⚖️',
        label: 'Gold Scales',
        infoAge8: 'Shopkeepers weighed gold dust on small scales. A pinch of dust could pay for a meal.',
        infoAge5: 'People paid with gold dust!',
      },
      {
        emoji: '🧺',
        label: 'Laundry',
        infoAge8: 'Washing clothes cost so much that some miners at first sent shirts across the ocean to be cleaned!',
        infoAge5: 'Washing clothes cost lots of money!',
      },
      {
        emoji: '📰',
        label: 'Newspapers',
        infoAge8: 'Miners were hungry for news from home. Newspapers and letters were treasured.',
        infoAge5: 'Miners loved reading news from home!',
      },
      {
        emoji: '🍞',
        label: 'Sourdough',
        infoAge8: 'Miners baked bread with sourdough starter. Some old miners were even nicknamed sourdoughs.',
        infoAge5: 'Miners baked yummy sourdough bread!',
      },
    ],
  },
  'gold-what-changed': {
    title: '🌟 Tap to see how the gold rush changed things!',
    layout: 'deck',
    items: [
      {
        emoji: '👥',
        label: 'More People',
        infoAge8: 'California had about 92,000 people in 1850 and about 380,000 by 1860.',
        infoAge5: 'Lots and lots of new people moved in!',
      },
      {
        emoji: '🏙️',
        label: 'New Cities',
        infoAge8: 'San Francisco and Sacramento grew into important cities.',
        infoAge5: 'Little towns grew into big cities!',
      },
      {
        emoji: '🌍',
        label: 'Many Cultures',
        infoAge8: 'People from Mexico, Chile, China, Europe, and across the United States made California home.',
        infoAge5: 'People from all over the world lived together!',
      },
      {
        emoji: '💔',
        label: 'Losses Too',
        infoAge8: 'Native Californians lost land and lives, and mining damaged rivers and forests.',
        infoAge5: 'Some people and places were hurt.',
      },
    ],
  },
};
