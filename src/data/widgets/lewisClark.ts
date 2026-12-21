import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const LEWIS_CLARK_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'lc-louisiana-purchase': {
    title: '📜 Tap to see Jefferson’s big questions!',
    layout: 'pills',
    items: [
      {
        emoji: '🏞️',
        label: 'Rivers',
        infoAge8: 'Could boats travel by river all the way from the Missouri River to the Pacific Ocean?',
        infoAge5: 'Is there a river that goes all the way to the ocean?',
      },
      {
        emoji: '🦬',
        label: 'Animals',
        infoAge8: 'What animals lived in the West? Jefferson even wondered if mammoths might still be alive there!',
        infoAge5: 'What animals live out West?',
      },
      {
        emoji: '🌿',
        label: 'Plants',
        infoAge8: 'Which plants grew there? Which could be used for food or medicine?',
        infoAge5: 'What plants grow out West?',
      },
      {
        emoji: '🤝',
        label: 'People',
        infoAge8: 'Many Native nations lived in the West. Jefferson wanted the explorers to meet them and learn about them.',
        infoAge5: 'Who lives out West? Let’s go say hello!',
      },
    ],
  },
  'lc-new-animals': {
    title: '🦫 Tap to open Lewis’s animal notebook!',
    layout: 'pills',
    items: [
      {
        emoji: '🐿️',
        label: 'Prairie Dog',
        infoAge8: 'A chubby ground squirrel that lives in big underground towns. The explorers called it a barking squirrel.',
        infoAge5: 'A cute critter that barks and lives in holes!',
      },
      {
        emoji: '🦌',
        label: 'Pronghorn',
        infoAge8: 'One of the fastest land animals in North America. Lewis was amazed at how fast it ran.',
        infoAge5: 'Super fast! Zoom!',
      },
      {
        emoji: '🐺',
        label: 'Coyote',
        infoAge8: 'A wild dog the explorers called a prairie wolf. It howled at night on the plains.',
        infoAge5: 'A wild dog that howls at night! Owooo!',
      },
      {
        emoji: '🐻',
        label: 'Grizzly Bear',
        infoAge8: 'A huge, powerful bear. Lewis was once chased into a river by one!',
        infoAge5: 'A giant bear! Lewis jumped in a river to get away!',
      },
    ],
  },
  'lc-sacagawea-journey': {
    title: '👩 Tap to follow Sacagawea’s story!',
    layout: 'deck',
    items: [
      {
        emoji: '🏔️',
        label: 'Childhood',
        infoAge8: 'Sacagawea grew up with the Lemhi Shoshone in the mountains of what is now Idaho.',
        infoAge5: 'Sacagawea grew up in the mountains.',
      },
      {
        emoji: '🏞️',
        label: 'Taken Away',
        infoAge8: 'When she was about 12, Hidatsa raiders took her far east to their villages on the Missouri River.',
        infoAge5: 'When she was a girl, she was taken far from home.',
      },
      {
        emoji: '👶',
        label: 'A New Baby',
        infoAge8: 'At Fort Mandan, in February 1805, she gave birth to Jean Baptiste, nicknamed Pomp.',
        infoAge5: 'She had a baby boy named Pomp!',
      },
      {
        emoji: '🧭',
        label: 'The Journey',
        infoAge8: 'She helped as an interpreter, found plants to eat, and showed Native nations the group came in peace.',
        infoAge5: 'She helped the explorers in lots of ways!',
      },
    ],
  },
  'lc-route-map': {
    title: '🗺️ Tap each stop along the trail!',
    layout: 'deck',
    items: [
      {
        emoji: '🛶',
        label: 'Missouri River',
        infoAge8: 'May 1804: The trip begins near St. Louis, heading up the Missouri River.',
        infoAge5: 'Start! Paddle up the river!',
      },
      {
        emoji: '❄️',
        label: 'Fort Mandan',
        infoAge8: 'Winter 1804: A log fort in North Dakota, near the Mandan and Hidatsa villages.',
        infoAge5: 'A snowy winter fort!',
      },
      {
        emoji: '💦',
        label: 'Great Falls',
        infoAge8: 'Summer 1805: Five waterfalls blocked the river. The men carried the boats around them for about 18 miles.',
        infoAge5: 'Big waterfalls! They carried their boats around!',
      },
      {
        emoji: '🏔️',
        label: 'Lemhi Pass',
        infoAge8: 'August 1805: They cross the Continental Divide and meet the Shoshone.',
        infoAge5: 'Up to the top of the mountains!',
      },
      {
        emoji: '🌊',
        label: 'Fort Clatsop',
        infoAge8: 'Winter 1805: A rainy fort near the Pacific Ocean in Oregon.',
        infoAge5: 'A rainy fort by the ocean!',
      },
    ],
  },
  'lc-crew-roles': {
    title: '🧑‍🤝‍🧑 Tap to meet the crew!',
    layout: 'pills',
    items: [
      {
        emoji: '🌿',
        label: 'Lewis',
        infoAge8: 'Captain who studied plants, animals, and rocks, and wrote long journal entries.',
        infoAge5: 'Loved plants and animals!',
      },
      {
        emoji: '🗺️',
        label: 'Clark',
        infoAge8: 'Captain who drew maps, led the men, and kept careful notes about the route.',
        infoAge5: 'Made the maps!',
      },
      {
        emoji: '👩',
        label: 'Sacagawea',
        infoAge8: 'Shoshone interpreter and guide to plants, who traveled with her baby son.',
        infoAge5: 'Helped the team talk with the Shoshone!',
      },
      {
        emoji: '💪',
        label: 'York',
        infoAge8: 'An enslaved man owned by Clark. He hunted, scouted, and worked as hard as anyone, but was not free.',
        infoAge5: 'A strong, hard worker on the team.',
      },
      {
        emoji: '🐕',
        label: 'Seaman',
        infoAge8: 'Lewis’s Newfoundland dog, a strong swimmer who guarded the camp.',
        infoAge5: 'The team’s furry, swimming dog!',
      },
    ],
  },
};
