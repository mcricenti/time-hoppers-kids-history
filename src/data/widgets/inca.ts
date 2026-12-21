import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const INCA_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'inca-four-regions': {
    title: '🧭 Tap each part of Tawantinsuyu to explore it!',
    layout: 'pills',
    items: [
      {
        emoji: '🏙️',
        label: 'Cusco (center)',
        infoAge8: 'Cusco was the capital. All four parts of the empire met here, and the main roads led to and from it.',
        infoAge5: 'Cusco was the big city in the middle!',
      },
      {
        emoji: '⬆️',
        label: 'Chinchaysuyu',
        infoAge8: 'This part stretched north and northwest, toward what is now Ecuador. It included mountains and coast.',
        infoAge5: 'This part went up north!',
      },
      {
        emoji: '🌳',
        label: 'Antisuyu',
        infoAge8: 'This part reached east, down the mountains toward the warm Amazon rainforest.',
        infoAge5: 'This part went to the green, rainy jungle!',
      },
      {
        emoji: '⬇️',
        label: 'Collasuyu',
        infoAge8: 'This part stretched south, past Lake Titicaca into what are now Bolivia, Chile, and Argentina.',
        infoAge5: 'This part went way down south!',
      },
      {
        emoji: '🌊',
        label: 'Cuntisuyu',
        infoAge8: 'This part reached west and southwest, toward the dry coast and the Pacific Ocean.',
        infoAge5: 'This part went toward the ocean!',
      },
    ],
  },
  'inca-chasqui-relay': {
    title: '🏃 Tap each step to pass the message along!',
    layout: 'deck',
    items: [
      {
        emoji: '🗣️',
        label: '1. Get the message',
        infoAge8: 'A runner learns a spoken message by heart. Sometimes a quipu may have gone along to help with numbers.',
        infoAge5: 'The runner listens and remembers the message!',
      },
      {
        emoji: '🏃',
        label: '2. Run a short way',
        infoAge8: 'Each chasqui ran only a short stretch of road, so they could go fast without getting worn out.',
        infoAge5: 'Run, run, run to the next stop!',
      },
      {
        emoji: '🛖',
        label: '3. Reach the next station',
        infoAge8: 'Small stations stood along the road. A rested runner waited there, ready to go.',
        infoAge5: 'A new runner is waiting at the little hut!',
      },
      {
        emoji: '🤝',
        label: '4. Pass it on',
        infoAge8: 'The tired runner told the message to the fresh runner, who dashed off down the road.',
        infoAge5: 'Tell the message to the new runner. Go, go, go!',
      },
      {
        emoji: '🏙️',
        label: '5. Message delivered',
        infoAge8: 'Runner after runner, the message traveled on. Historians think it could go up to about 150 miles in one day.',
        infoAge5: 'The message gets there super fast. Teamwork!',
      },
    ],
  },
  'inca-quipu-counter': {
    title: '🪢 Tap each part of the quipu to count like a knot keeper!',
    layout: 'deck',
    items: [
      {
        emoji: '➖',
        label: 'Main cord',
        infoAge8: 'A quipu starts with one thick main cord. Many thinner strings hang down from it.',
        infoAge5: 'One long rope holds all the little strings!',
      },
      {
        emoji: '💯',
        label: 'Top spot: hundreds',
        infoAge8: 'Knots closest to the main cord counted hundreds. Three knots here meant 300.',
        infoAge5: 'Knots up top count hundreds!',
      },
      {
        emoji: '🔟',
        label: 'Middle spot: tens',
        infoAge8: 'Knots in the middle counted tens. Four knots here meant 40.',
        infoAge5: 'Knots in the middle count tens!',
      },
      {
        emoji: '1️⃣',
        label: 'Bottom spot: ones',
        infoAge8: 'Ones were shown near the bottom, often with a long knot wrapped several times. Two turns meant 2. So 300 + 40 + 2 = 342!',
        infoAge5: 'Knots at the bottom count ones. Count them up!',
      },
      {
        emoji: '🎨',
        label: 'Colors',
        infoAge8: 'Strings came in different colors. Experts think colors could show what was being counted, but they are still studying it.',
        infoAge5: 'The colors might tell what was being counted!',
      },
    ],
  },
  'inca-potato-lab': {
    title: '🥔 Tap each food to explore the Inca farm!',
    layout: 'pills',
    items: [
      {
        emoji: '🥔',
        label: 'Potatoes',
        infoAge8: 'Potatoes were first farmed in the Andes. Peru has about 2,500 native kinds, in colors like purple, red, and yellow.',
        infoAge5: 'Purple, red, and yellow potatoes. So many kinds!',
      },
      {
        emoji: '❄️',
        label: 'Chuño',
        infoAge8: 'Chuño is potato that was frozen at night, dried in the sun, and stomped to squeeze out water. It can keep for years.',
        infoAge5: 'Freeze, stomp, and dry. Now the potato lasts a long time!',
      },
      {
        emoji: '🌽',
        label: 'Maize',
        infoAge8: 'Maize is corn. It grew well on warmer, lower terraces and was used for food and drinks at festivals.',
        infoAge5: 'Maize is corn. Crunch, crunch!',
      },
      {
        emoji: '🌾',
        label: 'Quinoa',
        infoAge8: 'Quinoa is a tiny seed that grows well high in the cold mountains. People in the Andes have grown it for thousands of years.',
        infoAge5: 'Quinoa is a teeny tiny seed you can eat!',
      },
    ],
  },
  'inca-machu-picchu-tour': {
    title: '🏛️ Tap each stop to tour Machu Picchu!',
    layout: 'deck',
    items: [
      {
        emoji: '🌱',
        label: 'Farm terraces',
        infoAge8: 'Green stone steps line the steep slopes. They held soil for crops and helped keep the hillside from sliding.',
        infoAge5: 'Green steps where food grew!',
      },
      {
        emoji: '🟩',
        label: 'Main plaza',
        infoAge8: 'A big grassy square sits in the middle of the city, between the upper and lower parts.',
        infoAge5: 'A big green square in the middle!',
      },
      {
        emoji: '🌞',
        label: 'Temple of the Sun',
        infoAge8: 'This temple has a curved stone wall. Experts think one window lines up with the sunrise on a special day in June.',
        infoAge5: 'A round stone temple for the Sun!',
      },
      {
        emoji: '🪨',
        label: 'Intihuatana stone',
        infoAge8: 'This carved stone sits on a high spot in the city. Many experts think it was used to watch the sun and the seasons.',
        infoAge5: 'A special carved rock for watching the sun!',
      },
      {
        emoji: '⛰️',
        label: 'Huayna Picchu',
        infoAge8: 'The tall peak behind the city has steep Inca paths and small terraces. Some visitors still climb it today.',
        infoAge5: 'The tall pointy mountain behind the city!',
      },
    ],
  },
};
