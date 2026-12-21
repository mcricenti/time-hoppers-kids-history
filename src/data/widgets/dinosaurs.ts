import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const DINO_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'dino-time-ladder': {
    title: '⏳ Tap to climb the ladder of dinosaur time!',
    layout: 'deck',
    items: [
      {
        emoji: '🦎',
        label: 'Triassic',
        infoAge8: 'About 252 to 201 million years ago. The first dinosaurs appeared, and most were small and quick.',
        infoAge5: 'The very first dinosaurs! Most were small and fast.',
      },
      {
        emoji: '🦕',
        label: 'Jurassic',
        infoAge8: 'About 201 to 145 million years ago. Giant long-necks like Brachiosaurus and plated Stegosaurus lived.',
        infoAge5: 'Giant long necks and Stegosaurus!',
      },
      {
        emoji: '🦖',
        label: 'Cretaceous',
        infoAge8: 'About 145 to 66 million years ago. T. rex, Triceratops, and the first flowers all appeared.',
        infoAge5: 'T. rex and Triceratops, and the first flowers!',
      },
      {
        emoji: '🧒',
        label: 'You!',
        infoAge8: 'The first people of our kind showed up only about 300,000 years ago. That is very recent in Earth’s story.',
        infoAge5: 'People came much, much later. That means you!',
      },
    ],
  },
  'dino-giant-compare': {
    title: '📏 Tap to compare dinosaur sizes!',
    layout: 'pills',
    items: [
      {
        emoji: '🐔',
        label: 'Compsognathus',
        infoAge8: 'One of the smallest known dinosaurs, about the size of a chicken.',
        infoAge5: 'As small as a chicken!',
      },
      {
        emoji: '🐘',
        label: 'Triceratops',
        infoAge8: 'About 9 meters (30 feet) long and heavier than an elephant.',
        infoAge5: 'Bigger than an elephant!',
      },
      {
        emoji: '🚌',
        label: 'T. rex',
        infoAge8: 'About 12 meters (40 feet) long. That is about as long as a school bus.',
        infoAge5: 'As long as a school bus!',
      },
      {
        emoji: '🏀',
        label: 'Argentinosaurus',
        infoAge8: 'Maybe over 30 meters (100 feet) long. That is longer than a basketball court!',
        infoAge5: 'Longer than a basketball court!',
      },
    ],
  },
  'dino-tooth-detective': {
    title: '🦷 Tap each tooth to be a dino detective!',
    layout: 'pills',
    items: [
      {
        emoji: '🔪',
        label: 'Steak Knife',
        infoAge8: 'Sharp, curved teeth with tiny bumps on the edges. These belonged to meat-eaters like T. rex.',
        infoAge5: 'Sharp, pointy teeth for meat!',
      },
      {
        emoji: '✏️',
        label: 'Pegs',
        infoAge8: 'Thin teeth shaped like pencils. Long-neck sauropods raked leaves off branches with them.',
        infoAge5: 'Skinny teeth to pull off leaves!',
      },
      {
        emoji: '🦜',
        label: 'Beak',
        infoAge8: 'A hard beak like a parrot. Triceratops snipped tough plants with it.',
        infoAge5: 'A parrot beak for snipping plants!',
      },
      {
        emoji: '🦆',
        label: 'Tooth Rows',
        infoAge8: 'Duck-billed dinosaurs had hundreds of small teeth packed together for grinding plants.',
        infoAge5: 'Lots and lots of tiny teeth for chewing plants!',
      },
    ],
  },
  'dino-fossil-steps': {
    title: '⛏️ Tap each step to dig up a fossil!',
    layout: 'deck',
    items: [
      {
        emoji: '👀',
        label: '1. Spot It',
        infoAge8: 'Look carefully at rocks after a storm. A bone, a tooth, or a shell shape might be peeking out.',
        infoAge5: 'Look closely! Is a bone peeking out?',
      },
      {
        emoji: '🔨',
        label: '2. Dig Gently',
        infoAge8: 'Use small hammers, picks, and brushes. Go slowly so the fossil does not crack.',
        infoAge5: 'Tap gently and brush the dirt away.',
      },
      {
        emoji: '📝',
        label: '3. Map It',
        infoAge8: 'Draw and photograph where each bone lies. Where it was found is an important clue.',
        infoAge5: 'Draw a picture of where the bone was.',
      },
      {
        emoji: '🧪',
        label: '4. Study It',
        infoAge8: 'Back in the lab, clean the fossil and compare it to others. Maybe it is a brand new kind!',
        infoAge5: 'Clean it and learn what animal it was!',
      },
    ],
  },
  'dino-bird-clues': {
    title: '🐦 Tap each clue that birds are dinosaurs!',
    layout: 'pills',
    items: [
      {
        emoji: '🪶',
        label: 'Feathers',
        infoAge8: 'Many small dinosaurs, like Velociraptor, had feathers. Birds have feathers too.',
        infoAge5: 'Some dinosaurs had feathers, just like birds!',
      },
      {
        emoji: '🥚',
        label: 'Eggs and Nests',
        infoAge8: 'Some dinosaurs sat on their nests to keep eggs warm, the way birds do.',
        infoAge5: 'Dinosaurs sat on nests like birds!',
      },
      {
        emoji: '🦴',
        label: 'Hollow Bones',
        infoAge8: 'Meat-eating dinosaurs had bones with air spaces inside, just like birds.',
        infoAge5: 'Light bones with air inside!',
      },
      {
        emoji: '🦶',
        label: 'Three-Toed Feet',
        infoAge8: 'Many meat-eating dinosaurs walked on three main toes. Look at a chicken’s feet!',
        infoAge5: 'Three toes, like a chicken!',
      },
    ],
  },
};
