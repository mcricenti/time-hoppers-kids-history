import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const CHINA_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'china-qin-standards': {
    title: '📏 Tap each thing the First Emperor made the same!',
    layout: 'pills',
    items: [
      {
        emoji: '✍️',
        label: 'One Way to Write',
        infoAge8: 'Before 221 BCE, different states wrote some words in different ways. The First Emperor made one official way to write, so orders could be read across the land.',
        infoAge5: 'Everyone used the same kind of writing!',
      },
      {
        emoji: '🪙',
        label: 'One Kind of Coin',
        infoAge8: 'He made the round bronze coin with a square hole the money for the whole empire. Coins with that shape were used in East Asia for about 2,000 years.',
        infoAge5: 'Everyone used the same round coins with a square hole!',
      },
      {
        emoji: '⚖️',
        label: 'Same Weights & Measures',
        infoAge8: 'A pound of rice or a length of cloth now meant the same amount everywhere. That made buying, selling, and collecting taxes fairer and easier.',
        infoAge5: 'A scoop of rice was the same size everywhere!',
      },
      {
        emoji: '🛞',
        label: 'Same Size Cart Axles',
        infoAge8: 'Carts were made with wheels the same distance apart. Then they could all roll in the same ruts on dirt roads.',
        infoAge5: 'Cart wheels were all set the same width apart!',
      },
    ],
  },
  'china-wall-signals': {
    title: '🔥 Tap each way guards sent a message along the Wall!',
    layout: 'deck',
    items: [
      {
        emoji: '👀',
        label: '1. Spot Visitors',
        infoAge8: 'Guards in a watchtower looked far across the hills. If they saw riders coming, they had to warn the next tower fast.',
        infoAge5: 'A guard in the tower looks far, far away!',
      },
      {
        emoji: '💨',
        label: '2. Smoke by Day',
        infoAge8: 'In daylight, a fire is hard to see, but a tall column of smoke is easy to spot. Guards burned fuel on the tower to make smoke.',
        infoAge5: 'In the daytime, they puffed up big gray smoke!',
      },
      {
        emoji: '🔥',
        label: '3. Fire at Night',
        infoAge8: 'At night, smoke is hard to see in the dark. So guards lit bright fires instead.',
        infoAge5: 'At night, they lit a bright glowing fire!',
      },
      {
        emoji: '🔢',
        label: '4. How Many Fires?',
        infoAge8: 'The number of smoke columns or fires could tell how many riders were coming. Tower by tower, the message raced across the land.',
        infoAge5: 'More fires meant more riders were coming!',
      },
      {
        emoji: '🚩',
        label: '5. Flags & Drums',
        infoAge8: 'Towers also kept flags and drums. Waving and drumming were other ways to pass on a signal.',
        infoAge5: 'Guards waved flags and banged drums too!',
      },
    ],
  },
  'china-silk-steps': {
    title: '🐛 Tap each step from tiny silkworm to shiny silk!',
    layout: 'deck',
    items: [
      {
        emoji: '🍃',
        label: '1. Munch Mulberry Leaves',
        infoAge8: 'Silkworms are caterpillars of the silk moth. They eat fresh mulberry leaves and grow fast for about a month.',
        infoAge5: 'Hungry silkworms munch mulberry leaves all day!',
      },
      {
        emoji: '🥚',
        label: '2. Spin a Cocoon',
        infoAge8: 'Each silkworm spins a cocoon around itself. The cocoon is made from one very long, thin thread.',
        infoAge5: 'The silkworm wraps itself in a soft white cocoon!',
      },
      {
        emoji: '♨️',
        label: '3. Soak & Unwind',
        infoAge8: 'Workers soak the cocoons in hot water to loosen the sticky thread. Then they carefully unwind it.',
        infoAge5: 'Warm water helps the thread unwind!',
      },
      {
        emoji: '🧵',
        label: '4. Twist into Thread',
        infoAge8: 'One strand is too thin to use alone. Workers twist several strands together into strong, shiny thread.',
        infoAge5: 'Tiny threads twist into one strong thread!',
      },
      {
        emoji: '🎨',
        label: '5. Dye & Weave',
        infoAge8: 'The thread is dyed bright colors and woven on a loom into smooth silk cloth.',
        infoAge5: 'Then it becomes soft, colorful silk cloth!',
      },
    ],
  },
  'china-four-inventions': {
    title: '💡 Tap each of China’s Four Great Inventions!',
    layout: 'pills',
    items: [
      {
        emoji: '📜',
        label: 'Paper',
        infoAge8: 'Paper was made from plant fibers mashed into pulp, spread thin on a screen, and dried. It was light and cheaper than silk or bamboo strips.',
        infoAge5: 'Mushy plant pulp dried into flat paper!',
      },
      {
        emoji: '🧭',
        label: 'Compass',
        infoAge8: 'A lodestone is a rock that is naturally magnetic. Shaped like a spoon, it turned to point south. Later, magnetic needles helped sailors find their way.',
        infoAge5: 'A magnet spoon that always pointed south!',
      },
      {
        emoji: '🖨️',
        label: 'Printing',
        infoAge8: 'Printers carved a whole page into a wooden block, inked it, and pressed paper on top. One block could print many copies.',
        infoAge5: 'Carve a block, add ink, press paper. Stamp!',
      },
      {
        emoji: '🎆',
        label: 'Gunpowder',
        infoAge8: 'In the 800s CE, people mixing ingredients for medicine made a powder that burned very fast. It was packed into tubes for loud firecrackers.',
        infoAge5: 'A fizzy powder that made firecrackers go BANG!',
      },
    ],
  },
  'china-dynasty-timeline': {
    title: '🐉 Tap each dynasty to travel through China’s timeline!',
    layout: 'deck',
    items: [
      {
        emoji: '🏺',
        label: 'Qin (221–206 BCE)',
        infoAge8: 'The First Emperor united China and joined old walls together. His dynasty lasted only about 15 years.',
        infoAge5: 'The First Emperor and his clay army!',
      },
      {
        emoji: '🐫',
        label: 'Han (206 BCE–220 CE)',
        infoAge8: 'Zhang Qian traveled west, trade grew along the Silk Road, and Cai Lun reported a way to make paper.',
        infoAge5: 'Camels and silk and paper!',
      },
      {
        emoji: '📖',
        label: 'Tang (618–907 CE)',
        infoAge8: 'Woodblock printing spread. The Diamond Sutra, printed in 868 CE, is the oldest printed book with a date on it.',
        infoAge5: 'People printed books with wooden blocks!',
      },
      {
        emoji: '⛵',
        label: 'Song (960–1279 CE)',
        infoAge8: 'Sailors used magnetic compasses at sea, and Bi Sheng made the first known movable type from baked clay.',
        infoAge5: 'Sailors used compasses on big ships!',
      },
      {
        emoji: '🏯',
        label: 'Ming (1368–1644 CE)',
        infoAge8: 'Ming rulers built the Forbidden City and rebuilt long parts of the Great Wall in brick and stone.',
        infoAge5: 'The golden palace and the brick Great Wall!',
      },
    ],
  },
};
