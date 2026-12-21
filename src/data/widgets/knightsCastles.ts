import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const KNIGHT_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'knight-castle-parts': {
    title: '🏰 Tap each part of the castle!',
    layout: 'pills',
    items: [
      {
        emoji: '🗼',
        label: 'Keep',
        infoAge8: 'The biggest, strongest tower. The lord’s family lived there, and it was the last safe place in an attack.',
        infoAge5: 'The biggest, strongest tower!',
      },
      {
        emoji: '🚪',
        label: 'Gatehouse',
        infoAge8: 'A strong tower over the castle door, with a drawbridge and a heavy portcullis gate.',
        infoAge5: 'The tower that guards the front door!',
      },
      {
        emoji: '🧱',
        label: 'Curtain Wall',
        infoAge8: 'The tall outer wall that ran all around the castle, with towers along it.',
        infoAge5: 'The tall wall all the way around!',
      },
      {
        emoji: '🌳',
        label: 'Bailey',
        infoAge8: 'The open yard inside the walls, with stables, a well, workshops, and gardens.',
        infoAge5: 'The big yard inside, with horses and gardens!',
      },
    ],
  },
  'knight-page-to-knight': {
    title: '🛡️ Tap each step on the road to knighthood!',
    layout: 'deck',
    items: [
      {
        emoji: '👦',
        label: 'Page (about 7)',
        infoAge8: 'Lives in a lord’s castle. Serves meals, learns manners, rides ponies, and practices with wooden swords.',
        infoAge5: 'A young helper who learns manners and rides ponies!',
      },
      {
        emoji: '🛡️',
        label: 'Squire (about 14)',
        infoAge8: 'Works for one knight. Cleans armor, cares for horses, and trains with real weapons.',
        infoAge5: 'A knight’s helper who takes care of the horse!',
      },
      {
        emoji: '🙏',
        label: 'The Night Before',
        infoAge8: 'Some squires took a bath, put on clean clothes, and stayed up all night praying before becoming a knight.',
        infoAge5: 'The squire stays up all night to get ready!',
      },
      {
        emoji: '⚔️',
        label: 'Knight (about 21)',
        infoAge8: 'A lord or king taps the squire on the shoulder with a sword. Now he is Sir!',
        infoAge5: 'Tap, tap with a sword! Now he is a knight!',
      },
    ],
  },
  'knight-armor-pieces': {
    title: '⚔️ Tap each piece to build a suit of armor!',
    layout: 'pills',
    items: [
      {
        emoji: '⛑️',
        label: 'Helm',
        infoAge8: 'A steel helmet. A visor with slits could swing up so the knight could see and breathe.',
        infoAge5: 'A metal helmet with a window that lifts up!',
      },
      {
        emoji: '🛡️',
        label: 'Breastplate',
        infoAge8: 'A curved steel plate that covered the chest. Its round shape helped weapons slide off.',
        infoAge5: 'A curved metal plate for the chest!',
      },
      {
        emoji: '🧤',
        label: 'Gauntlets',
        infoAge8: 'Steel gloves with small plates over each finger, so the knight could still grip a sword.',
        infoAge5: 'Metal gloves that can still wiggle!',
      },
      {
        emoji: '🦵',
        label: 'Greaves',
        infoAge8: 'Steel tubes that covered the lower legs, from the knee down to the ankle.',
        infoAge5: 'Metal tubes for the legs!',
      },
    ],
  },
  'knight-castle-jobs': {
    title: '👩‍🍳 Tap to meet the people who ran the castle!',
    layout: 'pills',
    items: [
      {
        emoji: '📜',
        label: 'Steward',
        infoAge8: 'Ran the castle when the lord was away. Kept track of money, food, and workers.',
        infoAge5: 'The boss helper who counted everything!',
      },
      {
        emoji: '👩‍🍳',
        label: 'Cooks',
        infoAge8: 'Cooked for dozens or even hundreds of people every day in a huge kitchen with a giant fireplace.',
        infoAge5: 'Cooked food for lots and lots of people!',
      },
      {
        emoji: '🔨',
        label: 'Blacksmith',
        infoAge8: 'Made and fixed horseshoes, nails, tools, and hinges at a hot forge.',
        infoAge5: 'Made horseshoes from hot metal!',
      },
      {
        emoji: '💂',
        label: 'Guards',
        infoAge8: 'Watched from the walls and towers day and night, and checked everyone at the gate.',
        infoAge5: 'Kept watch day and night!',
      },
    ],
  },
  'knight-tournament-events': {
    title: '🏇 Tap each tournament event!',
    layout: 'deck',
    items: [
      {
        emoji: '📯',
        label: 'Grand Parade',
        infoAge8: 'Knights rode in with banners, trumpets, and bright coats of arms so the crowd knew who they were.',
        infoAge5: 'Toot toot! The knights ride in with flags!',
      },
      {
        emoji: '⚔️',
        label: 'The Melee',
        infoAge8: 'In early tournaments, two big teams of knights fought a pretend battle across fields.',
        infoAge5: 'Two teams have a big pretend battle!',
      },
      {
        emoji: '🏇',
        label: 'The Joust',
        infoAge8: 'Two knights charged along the tilt fence. Points came from hitting the shield or breaking a lance.',
        infoAge5: 'Two knights gallop and crash their long poles!',
      },
      {
        emoji: '🏆',
        label: 'Prizes',
        infoAge8: 'The best knights won prizes such as horses, armor, money, and fame.',
        infoAge5: 'The winner gets a prize!',
      },
    ],
  },
};
