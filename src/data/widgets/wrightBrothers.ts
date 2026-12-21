import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const WRIGHT_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'wright-workshop-tools': {
    title: '🚲 Tap each bike lesson that helped build an airplane!',
    layout: 'pills',
    items: [
      {
        emoji: '⚖️',
        label: 'Balance',
        infoAge8: 'A bike rider keeps balance every second. The brothers thought a pilot should balance a flying machine the same way.',
        infoAge5: 'Riders and pilots both have to stay balanced!',
      },
      {
        emoji: '⛓️',
        label: 'Chains',
        infoAge8: 'Bike chains carry power from the pedals to the wheel. On the Flyer, chains carried power from the engine to the propellers.',
        infoAge5: 'Chains on the airplane spun the propellers, like on a bike!',
      },
      {
        emoji: '🪶',
        label: 'Light but Strong',
        infoAge8: 'Good bikes are light but still strong. A flying machine had to be light enough to lift and strong enough to hold together.',
        infoAge5: 'Airplane parts had to be light, like a feather, but strong!',
      },
      {
        emoji: '🔧',
        label: 'Shop Tools',
        infoAge8: 'The tools that fixed bikes also helped build gliders, a wind tunnel, and parts for the engine.',
        infoAge5: 'Bike tools helped build the airplane too!',
      },
    ],
  },
  'wright-wing-warping': {
    title: '🪽 Tap each step to see how twisting wings works!',
    layout: 'deck',
    items: [
      {
        emoji: '🕊️',
        label: 'Watch the Birds',
        infoAge8: 'The brothers saw that gliding birds tip the ends of their wings to stay level and to turn.',
        infoAge5: 'Birds tip their wings to turn!',
      },
      {
        emoji: '📦',
        label: 'Twist a Box',
        infoAge8: 'Wilbur twisted a long, thin box. One end tipped up while the other tipped down. Wings could twist the same way!',
        infoAge5: 'Twist a box, and the ends tip opposite ways!',
      },
      {
        emoji: '🪁',
        label: 'Test It on a Kite',
        infoAge8: 'In 1899 they built a kite with wings 5 feet across. Pulling the strings twisted the wings and tipped the kite.',
        infoAge5: 'They tried the twisty wings on a kite first!',
      },
      {
        emoji: '🧍',
        label: 'Steer With Your Hips',
        infoAge8: 'On the 1902 glider, the pilot lay in a cradle. Moving his hips side to side pulled wires that twisted the wings.',
        infoAge5: 'The pilot wiggled his hips to twist the wings!',
      },
      {
        emoji: '✈️',
        label: 'Planes Today',
        infoAge8: 'Modern planes use wing flaps called ailerons instead. They do the same job: they tip the plane to turn.',
        infoAge5: 'Planes today have wing flaps that do the same job!',
      },
    ],
  },
  'wright-flyer-parts': {
    title: '✈️ Tap each part of the 1903 Wright Flyer!',
    layout: 'pills',
    items: [
      {
        emoji: '🪽',
        label: 'Two Wings',
        infoAge8: 'The Flyer had two wings, one above the other, about 40 feet across. Their shape came from the wind tunnel tests.',
        infoAge5: 'Two big wings, one on top of the other!',
      },
      {
        emoji: '↕️',
        label: 'Front Elevator',
        infoAge8: 'Small wings at the front moved up and down. They pointed the nose of the plane up or down.',
        infoAge5: 'The little front wings tip the nose up or down!',
      },
      {
        emoji: '🧭',
        label: 'Back Rudders',
        infoAge8: 'Two tall pieces at the back helped keep the plane pointed the right way during turns.',
        infoAge5: 'The back pieces help the plane turn smoothly!',
      },
      {
        emoji: '⚙️',
        label: 'Engine',
        infoAge8: 'Charlie Taylor built the engine. It had four cylinders and made 12 horsepower.',
        infoAge5: 'The engine gave the power to fly!',
      },
      {
        emoji: '🌀',
        label: 'Two Propellers',
        infoAge8: 'Two wooden propellers sat behind the wings. They spun in opposite directions and pushed the plane forward.',
        infoAge5: 'Two propellers spun and pushed the plane ahead!',
      },
    ],
  },
  'wright-four-flights': {
    title: '🛫 Tap each flight from December 17, 1903!',
    layout: 'deck',
    items: [
      {
        emoji: '1️⃣',
        label: 'Flight 1: Orville',
        infoAge8: 'Orville flew first, at about 10:35 in the morning. He stayed up for 12 seconds and went 120 feet.',
        infoAge5: 'Orville flew for 12 seconds!',
      },
      {
        emoji: '2️⃣',
        label: 'Flight 2: Wilbur',
        infoAge8: 'Next it was Wilbur’s turn. He flew about 175 feet.',
        infoAge5: 'Then Wilbur flew a little farther!',
      },
      {
        emoji: '3️⃣',
        label: 'Flight 3: Orville',
        infoAge8: 'Orville flew again. This time he went about 200 feet.',
        infoAge5: 'Orville went again, even farther!',
      },
      {
        emoji: '4️⃣',
        label: 'Flight 4: Wilbur',
        infoAge8: 'Wilbur flew last. He stayed up for 59 seconds and went 852 feet, the longest flight of the day.',
        infoAge5: 'Wilbur flew almost a whole minute! The longest one!',
      },
    ],
  },
  'wright-flight-timeline': {
    title: '📅 Tap each year to see what happened next!',
    layout: 'deck',
    items: [
      {
        emoji: '🔄',
        label: '1905: Flyer III',
        infoAge8: 'Over Huffman Prairie in Ohio, Flyer III could bank, turn, and circle. Wilbur flew over 24 miles in 39 minutes.',
        infoAge5: 'The new airplane flew around and around!',
      },
      {
        emoji: '🇫🇷',
        label: '1908: Crowds in France',
        infoAge8: 'Wilbur flew in public near Le Mans, France. People were amazed at how well he could turn.',
        infoAge5: 'Crowds in France cheered for Wilbur!',
      },
      {
        emoji: '🗽',
        label: '1909: The Army and New York',
        infoAge8: 'The U.S. Army bought its first airplane from the brothers. Wilbur also flew around the Statue of Liberty.',
        infoAge5: 'Wilbur flew around the Statue of Liberty!',
      },
      {
        emoji: '🏛️',
        label: '1948: Home at the Smithsonian',
        infoAge8: 'The 1903 Flyer went on display at the Smithsonian on December 17, 1948, 45 years after the first flight.',
        infoAge5: 'The first airplane moved into a big museum!',
      },
      {
        emoji: '🚀',
        label: '1969 and 2021: Moon and Mars',
        infoAge8: 'Bits of the Flyer went to the Moon on Apollo 11. A patch of its cloth rode on the Ingenuity helicopter on Mars.',
        infoAge5: 'Pieces of the first airplane went to the Moon and Mars!',
      },
    ],
  },
};
