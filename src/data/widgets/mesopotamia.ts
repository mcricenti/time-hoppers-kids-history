import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const MESO_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'meso-farm-life': {
    title: '🌾 Tap to visit the farm!',
    layout: 'pills',
    items: [
      {
        emoji: '🌾',
        label: 'Barley',
        infoAge8: 'Barley grew well here, even in salty soil. People made it into flat bread. Workers were sometimes paid in barley!',
        infoAge5: 'People made bread from barley!',
      },
      {
        emoji: '🌴',
        label: 'Date Palm',
        infoAge8: 'Dates are sweet fruits. Onions and cucumbers grew in the shade under the tall palm trees.',
        infoAge5: 'Yum! Sweet dates grow on this tree.',
      },
      {
        emoji: '🐑',
        label: 'Sheep',
        infoAge8: 'Sheep were the most common farm animal. People kept them mostly for their wool.',
        infoAge5: 'Baa! Sheep gave soft wool for clothes.',
      },
      {
        emoji: '🐂',
        label: 'Oxen',
        infoAge8: 'Strong oxen pulled the plow. The plow cut lines in the soil so farmers could plant seeds.',
        infoAge5: 'Big, strong oxen pulled the plow!',
      },
    ],
  },
  'meso-ziggurat-climb': {
    title: '🛕 Tap to climb the ziggurat!',
    layout: 'deck',
    items: [
      {
        emoji: '🧱',
        label: 'Bricks',
        infoAge8: 'The inside is mud brick. The outside is baked brick, stuck together with sticky black tar.',
        infoAge5: 'It is made of lots and lots of bricks!',
      },
      {
        emoji: '🪜',
        label: 'Three Stairways',
        infoAge8: 'Three long stairways climb the front. They all meet at one gate on the first level.',
        infoAge5: 'Climb, climb, climb! There are three big stairways.',
      },
      {
        emoji: '🕳️',
        label: 'Little Holes',
        infoAge8: 'Small holes in the outside bricks let the damp mud bricks inside dry out.',
        infoAge5: 'Little holes helped the wet mud dry.',
      },
      {
        emoji: '🌙',
        label: 'Moon Temple',
        infoAge8: 'A temple for Nanna, the moon god, stood at the very top. It is gone now, but blue bricks were found nearby.',
        infoAge5: 'At the top was a temple for the moon god!',
      },
    ],
  },
  'meso-tablet-steps': {
    title: '✍️ Tap to make a clay tablet!',
    layout: 'deck',
    items: [
      {
        emoji: '🤲',
        label: 'Scoop',
        infoAge8: 'Scoop up some soft, wet clay. It was cheap, and there was plenty of it.',
        infoAge5: 'Scoop up some squishy clay!',
      },
      {
        emoji: '🟫',
        label: 'Pat',
        infoAge8: 'Pat it flat and smooth. Many tablets were small enough to hold in one hand.',
        infoAge5: 'Pat, pat, pat! Make it flat.',
      },
      {
        emoji: '✍️',
        label: 'Press',
        infoAge8: 'Push the end of a cut reed into the clay. Each push makes one wedge. A few wedges make one sign.',
        infoAge5: 'Push the reed in to make a little mark!',
      },
      {
        emoji: '☀️',
        label: 'Dry',
        infoAge8: 'Let the clay dry until it is hard. Some tablets have lasted more than 5,000 years!',
        infoAge5: 'Let it dry. Now it is hard!',
      },
    ],
  },
  'meso-law-stone': {
    title: '⚖️ Tap to read some of the laws!',
    layout: 'pills',
    items: [
      {
        emoji: '💧',
        label: 'Watch Your Water',
        infoAge8: 'If you were careless and your ditch flooded your neighbor’s field, you had to pay your neighbor in grain.',
        infoAge5: 'Did your water spill on your neighbor’s plants? Then you had to pay!',
      },
      {
        emoji: '🧱',
        label: 'Shaky Wall',
        infoAge8: 'If a builder’s new wall looked ready to fall, the builder had to make it strong and pay for it.',
        infoAge5: 'Is the wall wobbly? The builder has to fix it!',
      },
      {
        emoji: '⛈️',
        label: 'Bad Storm',
        infoAge8: 'If a storm ruined a farmer’s grain, the farmer did not have to pay back a loan that year.',
        infoAge5: 'Did a storm hurt the plants? Then the farmer could pay later.',
      },
      {
        emoji: '🔎',
        label: 'Prove It',
        infoAge8: 'If you said someone did a crime, you had to prove it. Blaming someone with no proof could get you in big trouble.',
        infoAge5: 'You could not just say someone was bad. You had to show it was true!',
      },
    ],
  },
  'meso-gate-animals': {
    title: '🐉 Tap to meet the gate animals!',
    layout: 'pills',
    items: [
      {
        emoji: '🐉',
        label: 'Dragon',
        infoAge8: 'It has a snake’s head, a lion’s front feet, and an eagle’s back feet. It stood for Marduk, the main god of Babylon.',
        infoAge5: 'A dragon with a head like a snake and feet like a bird!',
      },
      {
        emoji: '🐂',
        label: 'Bull',
        infoAge8: 'Big wild bulls stood for Adad, the god of storms.',
        infoAge5: 'A strong bull for the god of storms!',
      },
      {
        emoji: '🦁',
        label: 'Lion',
        infoAge8: 'Lions stood for the goddess Ishtar. The gate is named after her.',
        infoAge5: 'Roar! Lions stood for Ishtar.',
      },
      {
        emoji: '🟦',
        label: 'Blue Brick',
        infoAge8: 'Workers pressed clay into molds, painted it with a shiny coat called glaze, and baked it in a hot oven.',
        infoAge5: 'Workers baked the bricks to make them shiny and blue!',
      },
    ],
  },
};
