import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const ROME_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'rome-republic-empire': {
    title: '👑 Tap to see how Rome was ruled!',
    layout: 'deck',
    items: [
      {
        emoji: '🐺',
        label: 'The Legend',
        infoAge8: 'Romans told a legend that twins named Romulus and Remus started Rome in 753 BCE. In the story, a mother wolf cared for them.',
        infoAge5: 'An old story says a kind wolf cared for twin babies who started Rome!',
      },
      {
        emoji: '🤴',
        label: 'Kings',
        infoAge8: 'Roman stories say kings ruled Rome first. Around 509 BCE, Romans sent their last king away.',
        infoAge5: 'At first, kings were in charge of Rome.',
      },
      {
        emoji: '🗳️',
        label: 'The Republic',
        infoAge8: 'In the republic, men who were citizens voted for leaders. Two leaders called consuls were chosen each year, and the Senate gave advice.',
        infoAge5: 'Then Romans voted to pick their leaders!',
      },
      {
        emoji: '🏛️',
        label: 'The Empire',
        infoAge8: 'In 27 BCE, Augustus became the first emperor. Emperors ruled for the rest of Rome’s history.',
        infoAge5: 'Later, one big boss called an emperor was in charge.',
      },
    ],
  },
  'rome-engineering': {
    title: '🧱 Tap each Roman building trick!',
    layout: 'pills',
    items: [
      {
        emoji: '🌉',
        label: 'Arches',
        infoAge8: 'An arch is a curve of wedge-shaped stones. It pushes weight down and out to its sides, so it can hold up heavy bridges.',
        infoAge5: 'A curved arch is super strong and holds up heavy bridges!',
      },
      {
        emoji: '💧',
        label: 'Gentle Slope',
        infoAge8: 'An aqueduct channel tilted down just a little the whole way. Gravity kept the water moving with no pumps.',
        infoAge5: 'The water slides downhill all by itself!',
      },
      {
        emoji: '🛣️',
        label: 'Layered Roads',
        infoAge8: 'Roads had layers of big stones, gravel, and flat paving stones on top. A curved top let rain run off.',
        infoAge5: 'Roads were built in layers, like a sandwich of stones!',
      },
      {
        emoji: '🌋',
        label: 'Concrete',
        infoAge8: 'Romans mixed lime with volcanic ash and water. It hardened like rock, even under water.',
        infoAge5: 'Romans mixed volcano ash into goop that got hard as rock!',
      },
      {
        emoji: '☀️',
        label: 'The Pantheon Dome',
        infoAge8: 'The Pantheon’s dome is about 43 meters (142 feet) across. A round hole at the top, called the oculus, lets in light.',
        infoAge5: 'A giant round roof with a sunny hole at the top!',
      },
    ],
  },
  'rome-pompeii-tour': {
    title: '🏘️ Tap to tour a street in Pompeii!',
    layout: 'pills',
    items: [
      {
        emoji: '🪨',
        label: 'Stepping Stones',
        infoAge8: 'Tall stones let people cross the street above mud and mess. Cart wheels rolled through the gaps.',
        infoAge5: 'Hop across on big stepping stones!',
      },
      {
        emoji: '🍞',
        label: 'Bakery',
        infoAge8: 'Bakers ground grain with stone mills and baked round loaves in brick ovens. Some loaves were found still in an oven.',
        infoAge5: 'Bakers made round loaves of bread in a big oven!',
      },
      {
        emoji: '🍲',
        label: 'Snack Counter',
        infoAge8: 'A thermopolium had a stone counter with big jars set into it. People bought hot food and drinks there.',
        infoAge5: 'A snack shop sold hot food at a stone counter!',
      },
      {
        emoji: '🐕',
        label: 'Cave Canem',
        infoAge8: 'A floor mosaic at one house shows a dog on a chain with the words Cave canem. It means Beware of the dog.',
        infoAge5: 'A tile picture of a dog says Beware of the dog!',
      },
      {
        emoji: '✍️',
        label: 'Wall Writing',
        infoAge8: 'People painted and scratched messages on walls. Some ask people to vote for someone. Others say hello to friends.',
        infoAge5: 'People wrote notes on the walls for their friends!',
      },
    ],
  },
  'rome-eruption-steps': {
    title: '🌋 Tap each step of the eruption!',
    layout: 'deck',
    items: [
      {
        emoji: '💨',
        label: 'A Tall Cloud',
        infoAge8: 'Gas blasted ash and rock high into the sky. Pliny said the cloud looked like a pine tree.',
        infoAge5: 'A giant tree-shaped cloud puffed up high!',
      },
      {
        emoji: '🪨',
        label: 'Pumice Falls',
        infoAge8: 'Light, bubbly rocks called pumice fell on Pompeii for hours. Roofs grew heavy with stones.',
        infoAge5: 'Little bubbly rocks fell down like hail!',
      },
      {
        emoji: '🏃',
        label: 'People Leave',
        infoAge8: 'Many people packed what they could carry and left town. Some tied pillows on their heads for protection.',
        infoAge5: 'Many people hurried away to stay safe.',
      },
      {
        emoji: '🌫️',
        label: 'Buried in Ash',
        infoAge8: 'Ash and stones piled up about 4 to 6 meters deep. Pompeii was hidden under the ground.',
        infoAge5: 'Gray ash covered the whole town like a big blanket.',
      },
    ],
  },
  'rome-timeline': {
    title: '⏳ Tap to travel through Roman time!',
    layout: 'deck',
    items: [
      {
        emoji: '🐺',
        label: '753 BCE (legend)',
        infoAge8: 'Roman legend says Romulus started Rome in this year. Archaeologists know people lived there even earlier.',
        infoAge5: 'The old story says Rome began here!',
      },
      {
        emoji: '👑',
        label: '27 BCE',
        infoAge8: 'Augustus became the first emperor of Rome.',
        infoAge5: 'Rome got its very first emperor!',
      },
      {
        emoji: '🌋',
        label: '79 CE',
        infoAge8: 'Mount Vesuvius erupted and buried Pompeii and Herculaneum.',
        infoAge5: 'The volcano covered Pompeii with ash.',
      },
      {
        emoji: '🏁',
        label: '476 CE',
        infoAge8: 'The last emperor in the West lost his throne. This is the traditional end of the Western Roman Empire.',
        infoAge5: 'The Roman Empire in the West came to an end.',
      },
      {
        emoji: '⛏️',
        label: '1748 CE',
        infoAge8: 'Diggers began uncovering Pompeii. They are still making new finds today.',
        infoAge5: 'Diggers started to find Pompeii again!',
      },
    ],
  },
};
