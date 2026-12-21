import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const GREECE_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'greece-democracy-vote': {
    title: '✋ Tap each step to see how Athens voted!',
    layout: 'deck',
    items: [
      {
        emoji: '⛰️',
        label: 'Meet on the Pnyx',
        infoAge8: 'Citizens walked up a hill called the Pnyx for the Assembly. It had room for about 6,000 people.',
        infoAge5: 'Lots of people walked up a hill to meet!',
      },
      {
        emoji: '🗣️',
        label: 'Speak Up',
        infoAge8: 'Any citizen could stand up and share his ideas. Others listened and then shared their own.',
        infoAge5: 'People took turns sharing their ideas!',
      },
      {
        emoji: '✋',
        label: 'Raise Your Hand',
        infoAge8: 'Citizens voted by raising their hands. The side with the most hands won.',
        infoAge5: 'Everyone raised hands to vote. The most hands won!',
      },
      {
        emoji: '🏺',
        label: 'The Pottery Vote',
        infoAge8: 'To send someone away for ten years, citizens scratched a name on a broken piece of pottery.',
        infoAge5: 'Sometimes people wrote names on broken pots to vote!',
      },
      {
        emoji: '🎲',
        label: 'Picked by Lottery',
        infoAge8: 'Many jobs, like serving on a jury, were picked by lottery so that lots of citizens got a turn.',
        infoAge5: 'Some jobs were picked by a lucky draw!',
      },
    ],
  },
  'greece-olympic-events': {
    title: '🏅 Tap each event at the ancient Olympics!',
    layout: 'pills',
    items: [
      {
        emoji: '🏃',
        label: 'Stadion Race',
        infoAge8: 'The first and oldest event was a sprint one stadium long, about 192 meters, straight down the track.',
        infoAge5: 'A fast running race down a long track!',
      },
      {
        emoji: '🥏',
        label: 'Pentathlon',
        infoAge8: 'Added in 708 BCE, the pentathlon had five parts: running, jumping, discus, javelin, and wrestling.',
        infoAge5: 'Five events in one: run, jump, throw, and wrestle!',
      },
      {
        emoji: '🤼',
        label: 'Wrestling',
        infoAge8: 'To win a wrestling match, an athlete had to put the other person on the ground three times.',
        infoAge5: 'Wrestlers tried to get the other person down three times!',
      },
      {
        emoji: '🐎',
        label: 'Chariot Race',
        infoAge8: 'Four horses pulled a small cart around the track many times. The horse owner was named the winner, not the driver.',
        infoAge5: 'Four horses pulled a little cart around and around!',
      },
    ],
  },
  'greece-gods-gallery': {
    title: '⚡ Tap to meet the gods from Greek myths!',
    layout: 'pills',
    items: [
      {
        emoji: '⚡',
        label: 'Zeus',
        infoAge8: 'In the myths, Zeus was king of the gods. He ruled the sky and threw lightning bolts.',
        infoAge5: 'Zeus was the king of the gods. Boom goes the thunder!',
      },
      {
        emoji: '🦉',
        label: 'Athena',
        infoAge8: 'Athena was the goddess of wisdom and crafts. Her animal was the owl, a symbol of being wise.',
        infoAge5: 'Athena was super smart, and her pet bird was an owl!',
      },
      {
        emoji: '🔱',
        label: 'Poseidon',
        infoAge8: 'Poseidon ruled the sea in the myths. He carried a trident, a spear with three points.',
        infoAge5: 'Poseidon was the king of the sea!',
      },
      {
        emoji: '🪽',
        label: 'Hermes',
        infoAge8: 'Hermes was the speedy messenger of the gods. Artists showed him with wings on his sandals or hat.',
        infoAge5: 'Hermes zoomed around with wings on his shoes!',
      },
      {
        emoji: '🦚',
        label: 'Hera',
        infoAge8: 'Hera was queen of the gods in the myths. The peacock was one of her animals.',
        infoAge5: 'Hera was the queen of the gods. She liked peacocks!',
      },
    ],
  },
  'greece-big-ideas': {
    title: '💡 Tap each thinker to learn their big idea!',
    layout: 'deck',
    items: [
      {
        emoji: '❓',
        label: 'Socrates',
        infoAge8: 'Socrates taught by asking question after question. He wanted people to think hard about what they believed.',
        infoAge5: 'Socrates asked lots and lots of questions!',
      },
      {
        emoji: '🏫',
        label: 'Plato',
        infoAge8: 'Plato was a student of Socrates. He wrote down many talks and started a school in Athens called the Academy.',
        infoAge5: 'Plato wrote things down and started a school!',
      },
      {
        emoji: '🐙',
        label: 'Aristotle',
        infoAge8: 'Aristotle studied at Plato’s Academy. He looked closely at plants and animals and wrote about many subjects.',
        infoAge5: 'Aristotle loved to study animals, even sea creatures!',
      },
      {
        emoji: '🩺',
        label: 'Hippocrates',
        infoAge8: 'Hippocrates was a doctor who watched patients carefully. He looked for natural causes of sickness.',
        infoAge5: 'Hippocrates was a doctor who helped sick people!',
      },
      {
        emoji: '🛁',
        label: 'Archimedes',
        infoAge8: 'Archimedes studied why things float and how levers lift heavy things. The Eureka bath story about him is a legend.',
        infoAge5: 'Archimedes figured out why things float!',
      },
    ],
  },
  'greece-greek-words': {
    title: '🔤 Tap a word to find its Greek roots!',
    layout: 'pills',
    items: [
      {
        emoji: '🔤',
        label: 'Alphabet',
        infoAge8: 'Alpha and beta are the first two Greek letters. Put them together and you get alphabet.',
        infoAge5: 'Alpha plus beta makes alphabet!',
      },
      {
        emoji: '🦛',
        label: 'Hippopotamus',
        infoAge8: 'Hippos means horse and potamos means river. So a hippopotamus is a river horse!',
        infoAge5: 'Hippo means river horse!',
      },
      {
        emoji: '🦖',
        label: 'Dinosaur',
        infoAge8: 'A scientist made this word in 1842 from two Greek words. Deinos means terrible and sauros means lizard.',
        infoAge5: 'Dinosaur means terrible lizard. Rawr!',
      },
      {
        emoji: '📞',
        label: 'Telephone',
        infoAge8: 'Tele means far and phone means sound or voice. A telephone carries your voice far away.',
        infoAge5: 'Telephone means far-away sound!',
      },
      {
        emoji: '✋',
        label: 'Democracy',
        infoAge8: 'Demos means the people and kratos means power or rule. Democracy is rule by the people.',
        infoAge5: 'Democracy means the people decide!',
      },
    ],
  },
};
