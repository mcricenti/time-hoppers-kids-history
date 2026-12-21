import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const VIKINGS_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'vikings-longship-parts': {
    title: '⛵ Tap each part of the longship!',
    layout: 'pills',
    items: [
      {
        emoji: '🪵',
        label: 'Overlapping Planks',
        infoAge8: 'Oak planks overlapped like roof shingles and were held with iron rivets. This clinker building made the hull strong but a little bendy.',
        infoAge5: 'The boards overlap like stairs to make the ship strong!',
      },
      {
        emoji: '⛵',
        label: 'Square Wool Sail',
        infoAge8: 'One big square sail was woven from sheep’s wool. When the wind blew the right way, the crew could rest their arms.',
        infoAge5: 'A big wool sail catches the wind!',
      },
      {
        emoji: '🚣',
        label: 'Oars',
        infoAge8: 'Rowers pushed long oars through holes in the side of the ship. They rowed when there was no wind or in narrow rivers.',
        infoAge5: 'Rowers pull the oars to make the ship go!',
      },
      {
        emoji: '🧭',
        label: 'Steering Oar',
        infoAge8: 'A big paddle at the back on the right side steered the ship. That side is still called starboard today.',
        infoAge5: 'A big paddle at the back turns the ship!',
      },
      {
        emoji: '🏖️',
        label: 'Shallow Hull',
        infoAge8: 'The hull did not sit deep in the water. Crews could row up rivers and pull the ship onto a beach.',
        infoAge5: 'The ship floats high, so it can slide onto a beach!',
      },
    ],
  },
  'vikings-longhouse-life': {
    title: '🏠 Tap to see who did what on the farm!',
    layout: 'deck',
    items: [
      {
        emoji: '🔥',
        label: 'The Middle Fire',
        infoAge8: 'A long fire in the middle of the floor gave heat and light. Families cooked their food over it.',
        infoAge5: 'The fire kept everyone warm and cooked dinner!',
      },
      {
        emoji: '🌾',
        label: 'Fields and Animals',
        infoAge8: 'Farmers grew barley, oats, and rye. They kept cows, sheep, goats, and pigs for milk, wool, and meat.',
        infoAge5: 'Farmers grew grain and took care of cows and sheep!',
      },
      {
        emoji: '🐟',
        label: 'Fishing',
        infoAge8: 'Farms near the sea caught lots of fish. Fish could be dried in the wind to eat all winter.',
        infoAge5: 'People caught fish and dried them to eat later!',
      },
      {
        emoji: '🧒',
        label: 'Kids’ Chores',
        infoAge8: 'Children fed animals, carried water, gathered eggs, and watched the sheep. They learned farm skills by helping.',
        infoAge5: 'Kids fed animals and helped find eggs!',
      },
      {
        emoji: '🧶',
        label: 'Running the Home',
        infoAge8: 'Women cooked, spun wool, and wove cloth. When men sailed away, women ran the whole farm.',
        infoAge5: 'Women were in charge of the farm and made the cloth!',
      },
    ],
  },
  'vikings-rune-writer': {
    title: '🔤 Tap a rune to learn its sound!',
    layout: 'pills',
    items: [
      {
        emoji: '🐄',
        label: 'ᚠ = F',
        infoAge8: 'This rune is a tall line with two short arms reaching up to the right. Its name, fé, meant cattle or wealth.',
        infoAge5: 'A line with two little arms. It says “fff”!',
      },
      {
        emoji: '🐂',
        label: 'ᚢ = U or O',
        infoAge8: 'This rune looks like an upside-down U with a slanted side. It stood for both the U and O sounds.',
        infoAge5: 'It looks like a little doorway. It says “oo”!',
      },
      {
        emoji: '🐎',
        label: 'ᚱ = R',
        infoAge8: 'This rune looks a lot like our letter R. Its name, reið, meant ride.',
        infoAge5: 'This one looks like our R! It says “rrr”!',
      },
      {
        emoji: '⬆️',
        label: 'ᛏ = T or D',
        infoAge8: 'This rune looks like an arrow pointing up. It was named for the god Tyr and stood for T and D.',
        infoAge5: 'It looks like an arrow pointing up. It says “t”!',
      },
      {
        emoji: '🌳',
        label: 'ᛒ = B or P',
        infoAge8: 'This rune looks like our letter B with pointed bumps. Its name, bjǫrk, meant birch tree.',
        infoAge5: 'It looks like a pointy B. It says “b”!',
      },
    ],
  },
  'vikings-voyage-map': {
    title: '🧭 Tap each stop to sail west!',
    layout: 'deck',
    items: [
      {
        emoji: '🏔️',
        label: 'Norway',
        infoAge8: 'Many sailors set out from the fjords of Norway. They headed west into the North Atlantic Ocean.',
        infoAge5: 'The trip starts in Norway!',
      },
      {
        emoji: '🌋',
        label: 'Iceland (about 870)',
        infoAge8: 'Norse families began settling Iceland around 870. They brought sheep, cows, and horses on their ships.',
        infoAge5: 'Families moved to Iceland with their animals!',
      },
      {
        emoji: '🧊',
        label: 'Greenland (about 985)',
        infoAge8: 'Erik the Red led settlers to Greenland around 985. They built farms along its green southern fjords.',
        infoAge5: 'Erik the Red made new farms in Greenland!',
      },
      {
        emoji: '🍁',
        label: 'Vinland (about 1000)',
        infoAge8: 'Leif Erikson sailed on to North America around 1000. A Norse camp has been found at L’Anse aux Meadows in Newfoundland, Canada.',
        infoAge5: 'Leif Erikson reached North America!',
      },
    ],
  },
  'vikings-trade-goods': {
    title: '🪙 Tap each treasure in the market!',
    layout: 'pills',
    items: [
      {
        emoji: '🟠',
        label: 'Amber',
        infoAge8: 'Amber is tree sap that hardened over millions of years. It washes up on Baltic Sea beaches and was made into beads.',
        infoAge5: 'Golden amber is old, hard tree sap!',
      },
      {
        emoji: '🦊',
        label: 'Furs',
        infoAge8: 'Warm furs from northern forests were traded far and wide. They made cozy cloaks and hats.',
        infoAge5: 'Soft, warm furs for cozy coats!',
      },
      {
        emoji: '🦭',
        label: 'Walrus Ivory',
        infoAge8: 'Walrus tusks from the far north were carved into combs, game pieces, and jewelry.',
        infoAge5: 'Walrus tusks were carved into combs and toys!',
      },
      {
        emoji: '🪙',
        label: 'Silver Dirhams',
        infoAge8: 'Silver coins called dirhams came from Arab lands. Vikings often weighed silver instead of counting coins.',
        infoAge5: 'Shiny silver coins from far away!',
      },
      {
        emoji: '🧵',
        label: 'Silk',
        infoAge8: 'Silk cloth came from lands far to the east. Bits of silk have been found at Birka, Hedeby, and Dublin.',
        infoAge5: 'Soft, shiny silk from very far away!',
      },
    ],
  },
};
