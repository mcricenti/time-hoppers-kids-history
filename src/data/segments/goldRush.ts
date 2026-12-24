import type { HistorySegment } from '../../types/history';

export const goldRushSegment: HistorySegment = {
  id: 'gold-rush',
  title: 'The California Gold Rush',
  era: '1848 – 1855',
  yearsAgoLabel: 'About 170 years ago',
  regionLabel: 'Coloma • San Francisco • California',
  subtitle: 'Shiny Flakes, the Forty-Niners, Gold Pans, Boomtowns, and a New State',
  emoji: '⛏️',
  themeColor: '#b45309',
  accentColor: '#fde047',
  gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 50%, #f59e0b 100%)',
  heroIllustrationId: 'gold-panning',
  descriptionAge8:
    'Strike it rich in California! Watch James Marshall spot a shiny flake at a sawmill, race west with the forty-niners, swirl a gold pan in an icy stream, walk through booming San Francisco, and see how the gold rush changed California forever.',
  descriptionAge5:
    'Gold! Gold! Find a shiny gold flake by a river, sail on a big ship to California, swirl a pan to find gold, and visit a busy town full of tents and ships!',
  missions: [
    // ================= DAY 1: GOLD AT SUTTER'S MILL =================
    {
      id: 'gold-day-1',
      dayNumber: 1,
      title: 'Gold at Sutter’s Mill',
      subtitle: 'A shiny flake, a secret, and a shout in the street',
      estimatedMinutes: 9,
      badgeEmoji: '✨',
      badgeName: 'Gold Spotter',
      locationLabel: 'Coloma, California',
      yearLabel: '1848',
      slides: [
        {
          id: 'gr1-s1',
          title: 'Something Shiny',
          illustrationId: 'gold-sutters-mill',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-mill',
              x: 36,
              y: 42,
              emoji: '🪚',
              label: 'The Sawmill',
              detailAge8:
                'John Sutter wanted a sawmill to cut logs into boards. Water from the river turned the big wheel that ran the saw.',
              detailAge5: 'Rushing water turned the wheel that made the saw go!',
            },
            {
              id: 'hs-flake',
              x: 64,
              y: 80,
              emoji: '✨',
              label: 'The Gold Flake',
              detailAge8:
                'Marshall saw tiny shiny flakes in the ditch where water ran out of the mill. Some were about the size of a pea.',
              detailAge5: 'Look! Shiny gold flakes in the water!',
            },
          ],
          vocab: {
            term: 'Nugget',
            pronunciation: 'NUG-it',
            meaningAge8: 'A small lump of gold found in nature, bigger than a flake.',
            meaningAge5: 'A little lump of gold!',
          },
          textAge8:
            'On January 24, 1848, a carpenter named James Marshall was building a sawmill. It was for a man named John Sutter, near the American River in California. Marshall looked into the water. He saw something shiny. Was it gold?',
          textAge5:
            'A man named James Marshall was building a mill by a river. He looked down and saw something shiny. Gold!',
          funFact: 'Tap the sawmill and the shiny flake above to explore!',
        },
        {
          id: 'gr1-s2',
          title: 'Is It Real Gold?',
          illustrationId: 'gold-sutters-mill',
          cameraFocus: 'bottom',
          widgetId: 'gold-real-or-fools',
          textAge8:
            'Marshall tested the flakes. He hit one with a rock. It bent and flattened instead of breaking. That is what real gold does! Fool’s gold, called pyrite, breaks into pieces. Sutter tested it too. It was real gold.',
          textAge5:
            'Marshall hit the flake with a rock. It bent flat and did not break. That meant it was real gold!',
        },
        {
          id: 'gr1-s3',
          title: 'Keep It Secret!',
          illustrationId: 'gold-sutters-mill',
          cameraFocus: 'left',
          textAge8:
            'Sutter wanted to keep the gold a secret. He worried his workers would leave to look for gold. But secrets are hard to keep. Soon the workers were digging for gold too. News began to spread.',
          textAge5:
            'Sutter wanted to keep the gold a secret. But secrets are hard to keep! Soon everyone knew.',
        },
        {
          id: 'gr1-s4',
          title: 'Gold! Gold!',
          illustrationId: 'gold-sutters-mill',
          cameraFocus: 'right',
          textAge8:
            'In May 1848, a store owner named Sam Brannan walked through San Francisco. He held up a bottle of gold dust. He shouted, Gold! Gold from the American River! Almost every man in town rushed off to the hills. Shops and ships were left empty.',
          textAge5:
            'A man walked down the street shouting, Gold! Gold! Everybody ran to the hills to look for it!',
        },
      ],
      questions: [
        {
          id: 'gr1-q1',
          cardId: 'gold-marshall',
          type: 'multiple-choice',
          promptAge8: 'Who found gold at Sutter’s Mill in 1848?',
          promptAge5: 'Who found the shiny gold?',
          hintAge8: 'He was the carpenter building the mill.',
          hintAge5: 'His name starts with J!',
          options: [
            { id: 'a', labelAge8: 'James Marshall', labelAge5: 'James Marshall', emoji: '🔨' },
            { id: 'b', labelAge8: 'George Washington', labelAge5: 'George Washington', emoji: '🎩' },
            { id: 'c', labelAge8: 'Meriwether Lewis', labelAge5: 'Lewis', emoji: '🧭' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! James Marshall found gold on January 24, 1848.',
          explanationAge5: 'Yes! James Marshall!',
        },
        {
          id: 'gr1-q2',
          cardId: 'gold-bends',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Real gold bends and flattens when you hit it, instead of breaking.',
          promptAge5: 'Fact or Fib: Real gold bends when you hit it.',
          correctBool: true,
          explanationAge8: 'Fact! Gold is soft. Fool’s gold breaks into pieces.',
          explanationAge5: 'Fact! Gold squishes flat!',
        },
        {
          id: 'gr1-q3',
          cardId: 'gold-brannan',
          type: 'multiple-choice',
          promptAge8: 'What did Sam Brannan do in San Francisco in May 1848?',
          promptAge5: 'What did Sam Brannan do?',
          options: [
            { id: 'a', labelAge8: 'He built a castle', labelAge5: 'Built a castle', emoji: '🏰' },
            { id: 'b', labelAge8: 'He hid all the gold', labelAge5: 'Hid the gold', emoji: '🙈' },
            { id: 'c', labelAge8: 'He shouted about the gold and showed a bottle of gold dust', labelAge5: 'Shouted Gold! Gold!', emoji: '📣' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! His shouting helped start the rush. He also sold lots of tools to miners!',
          explanationAge5: 'Yes! Gold! Gold!',
        },
        {
          id: 'gr1-q4',
          cardId: 'gold-day1-order',
          type: 'order',
          promptAge8: 'Put the start of the gold rush in order!',
          promptAge5: 'Put the gold story in order!',
          hintAge8: 'First someone spots it, then tests it, then shouts about it.',
          hintAge5: 'Seeing the shiny flake came first!',
          orderItems: [
            { id: 'o1', labelAge8: 'Marshall sees shiny flakes in the water', labelAge5: 'Something shiny!', emoji: '✨' },
            { id: 'o2', labelAge8: 'He tests the flakes, and they bend', labelAge5: 'He tests it', emoji: '🔨' },
            { id: 'o3', labelAge8: 'Sutter tries to keep it secret', labelAge5: 'Shh! A secret!', emoji: '🤫' },
            { id: 'o4', labelAge8: 'Sam Brannan shouts about gold in the street', labelAge5: 'Gold! Gold!', emoji: '📣' },
          ],
          explanationAge8: 'Gold Spotter badge earned! Next, race to California with the forty-niners.',
          explanationAge5: 'Shiny! You earned your Gold Spotter badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏛️',
          title: 'The Flake in a Museum',
          detailAge8:
            'A tiny gold flake said to be one of the very first from Sutter’s Mill is kept at the Smithsonian in Washington, D.C.',
          detailAge5: 'One of the very first gold flakes is in a museum!',
        },
        {
          emoji: '😢',
          title: 'Bad Luck for Sutter',
          detailAge8:
            'Gold seekers rushed onto John Sutter’s land. His workers left, and people took his crops and animals. The gold rush made him poorer, not richer.',
          detailAge5: 'The gold rush was bad luck for Sutter. People took over his land.',
        },
        {
          emoji: '🗺️',
          title: 'California Was Brand New',
          detailAge8:
            'Just days after the gold was found, Mexico signed a treaty that gave California to the United States. Neither side knew about the gold yet!',
          detailAge5: 'California had just become part of the United States!',
        },
      ],
    },
    // ================= DAY 2: THE FORTY-NINERS =================
    {
      id: 'gold-day-2',
      dayNumber: 2,
      title: 'The Forty-Niners',
      subtitle: 'Wagons, ships, and a shortcut through the jungle',
      estimatedMinutes: 9,
      badgeEmoji: '⛵',
      badgeName: 'Forty-Niner',
      locationLabel: 'Trails and Seas to California',
      yearLabel: '1849',
      slides: [
        {
          id: 'gr2-s1',
          title: 'Gold Fever!',
          illustrationId: 'gold-journey',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-ship',
              x: 74,
              y: 44,
              emoji: '⛵',
              label: 'A Sailing Ship',
              detailAge8:
                'Ships sailed from New York and Boston all the way around the tip of South America. The trip could take five months or more.',
              detailAge5: 'Big sailing ships sailed for months and months!',
            },
            {
              id: 'hs-wagon',
              x: 22,
              y: 66,
              emoji: '🐂',
              label: 'A Covered Wagon',
              detailAge8:
                'Oxen pulled covered wagons across plains, deserts, and mountains. Many people walked next to their wagons the whole way.',
              detailAge5: 'Strong oxen pulled covered wagons across the land!',
            },
          ],
          vocab: {
            term: 'Forty-niner',
            pronunciation: 'FOR-tee NY-ner',
            meaningAge8: 'A person who rushed to California to look for gold, many of them in the year 1849.',
            meaningAge5: 'A person who went to find gold in 1849!',
          },
          textAge8:
            'Late in 1848, President James Polk told the whole country about the gold. Soon people all over had gold fever! In 1849, huge crowds set off for California. People called them the forty-niners. That name comes from the year 1849.',
          textAge5:
            'The president told everyone about the gold. People everywhere wanted to go! They were called forty-niners.',
          funFact: 'Tap the ship and the covered wagon above to explore!',
        },
        {
          id: 'gr2-s2',
          title: 'Three Ways to Go',
          illustrationId: 'gold-journey',
          cameraFocus: 'center-zoom',
          widgetId: 'gold-three-routes',
          textAge8:
            'There were three main ways to get there. You could take a wagon over land. You could sail all the way around South America. Or you could sail to Panama, cross the jungle, and catch another ship. Every way was long and hard.',
          textAge5:
            'People went by wagon, by ship, or through a jungle. Every way was a long, bumpy trip!',
        },
        {
          id: 'gr2-s3',
          title: 'From All Over the World',
          illustrationId: 'gold-journey',
          cameraFocus: 'right',
          textAge8:
            'Gold seekers came from all over the world. They came from Mexico, Chile, China, Australia, France, and more. Many Chinese people called California Gold Mountain. Most gold seekers were young men. Some women and families came too.',
          textAge5:
            'People came from all over the world to find gold, even from China and Chile!',
        },
        {
          id: 'gr2-s4',
          title: 'A Hard Journey',
          illustrationId: 'gold-journey',
          cameraFocus: 'left',
          textAge8:
            'The trip was dangerous. Wagons broke. Food ran out. People got sick. Ships faced huge storms. Some people sold everything they owned just to make the trip. They all hoped to strike it rich.',
          textAge5:
            'The trip was hard. People got tired and hungry. But they all hoped to find gold!',
        },
      ],
      questions: [
        {
          id: 'gr2-q1',
          cardId: 'gold-forty-niner',
          type: 'multiple-choice',
          promptAge8: 'Why were gold seekers called forty-niners?',
          promptAge5: 'Why were they called forty-niners?',
          hintAge8: 'Think about the year many of them came.',
          hintAge5: 'Think about the year!',
          options: [
            { id: 'a', labelAge8: 'They each found 49 nuggets', labelAge5: '49 nuggets', emoji: '💰' },
            { id: 'b', labelAge8: 'Many of them came in the year 1849', labelAge5: 'They came in 1849', emoji: '📅' },
            { id: 'c', labelAge8: 'They were all 49 years old', labelAge5: 'They were 49', emoji: '🎂' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Many arrived in 1849, so they were called forty-niners.',
          explanationAge5: 'Yes! The year 1849!',
        },
        {
          id: 'gr2-q2',
          cardId: 'gold-world-came',
          type: 'true-false',
          promptAge8: 'Fact or Fib: People came from all over the world, including China and Chile, to look for gold.',
          promptAge5: 'Fact or Fib: People came from far away countries to find gold.',
          correctBool: true,
          explanationAge8: 'Fact! Gold seekers came from many countries across the oceans.',
          explanationAge5: 'Fact! From all over the world!',
        },
        {
          id: 'gr2-q3',
          cardId: 'gold-polk',
          type: 'multiple-choice',
          promptAge8: 'Who told the whole country about the gold in December 1848?',
          promptAge5: 'Who told the whole country about the gold?',
          options: [
            { id: 'a', labelAge8: 'A parrot', labelAge5: 'A parrot', emoji: '🦜' },
            { id: 'b', labelAge8: 'King Henry VIII', labelAge5: 'A king', emoji: '👑' },
            { id: 'c', labelAge8: 'President James Polk', labelAge5: 'The president', emoji: '🇺🇸' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! When President Polk said it was true, gold fever spread everywhere.',
          explanationAge5: 'Yes! The president!',
        },
        {
          id: 'gr2-q4',
          cardId: 'gold-day2-match',
          type: 'match',
          promptAge8: 'Match each route to California with how people traveled!',
          promptAge5: 'Match each way to travel!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🐂',
              leftAge8: 'Overland',
              leftAge5: 'Over land',
              rightAge8: 'Covered wagons pulled by oxen',
              rightAge5: 'Wagons',
            },
            {
              id: 'm2',
              leftEmoji: '⛵',
              leftAge8: 'Around Cape Horn',
              leftAge5: 'Around the bottom',
              rightAge8: 'A months-long ship trip around South America',
              rightAge5: 'A long ship trip',
            },
            {
              id: 'm3',
              leftEmoji: '🌴',
              leftAge8: 'Panama shortcut',
              leftAge5: 'Jungle shortcut',
              rightAge8: 'Ship, then a jungle crossing, then another ship',
              rightAge5: 'Ship, jungle, ship',
            },
          ],
          explanationAge8: 'Forty-Niner badge earned! Next, grab a pan and look for gold.',
          explanationAge5: 'All aboard! You earned your Forty-Niner badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🚢',
          title: 'Ships Left Behind',
          detailAge8:
            'When ships reached San Francisco, sailors often ran off to look for gold. Hundreds of ships were left in the bay. Some became stores, hotels, and even a jail. Some are still buried under the city!',
          detailAge5: 'Sailors left their ships to find gold. Some ships became stores!',
        },
        {
          emoji: '🏈',
          title: 'A Team Named for Them',
          detailAge8:
            'The San Francisco 49ers football team is named after the gold rush forty-niners.',
          detailAge5: 'A football team is named the 49ers!',
        },
        {
          emoji: '💌',
          title: 'Letters Took Months',
          detailAge8:
            'Mail from California to the East Coast often went by ship through Panama. A letter home could take a month or more.',
          detailAge5: 'Sending a letter home took a long, long time!',
        },
      ],
    },
    // ================= DAY 3: PANNING FOR GOLD =================
    {
      id: 'gold-day-3',
      dayNumber: 3,
      title: 'Panning for Gold',
      subtitle: 'Gold pans, rockers, sluices, and very cold water',
      estimatedMinutes: 9,
      badgeEmoji: '🥘',
      badgeName: 'Gold Panner',
      locationLabel: 'The Sierra Nevada Foothills',
      yearLabel: '1849 – 1852',
      slides: [
        {
          id: 'gr3-s1',
          title: 'Swirl, Swirl, Swirl',
          illustrationId: 'gold-panning',
          cameraFocus: 'wide',
          simId: 'gold-pan-swirl',
          hotspots: [
            {
              id: 'hs-pan',
              x: 36,
              y: 70,
              emoji: '🥘',
              label: 'A Gold Pan',
              detailAge8:
                'Miners scooped dirt and water into a wide metal pan. Then they swirled it so light dirt spilled over the edge.',
              detailAge5: 'Swirl, swirl, swirl! The dirt splashes out!',
            },
            {
              id: 'hs-tent',
              x: 80,
              y: 56,
              emoji: '⛺',
              label: 'A Miner’s Camp',
              detailAge8:
                'Many miners lived in tents or rough cabins near the stream. Camps had funny names like Rough and Ready.',
              detailAge5: 'Miners slept in tents by the river!',
            },
          ],
          vocab: {
            term: 'Panning',
            pronunciation: 'PAN-ing',
            meaningAge8: 'Looking for gold by swirling dirt and water in a pan, so the heavy gold sinks to the bottom.',
            meaningAge5: 'Swirling dirt in a pan to find gold!',
          },
          textAge8:
            'How do you find gold? Many miners used a pan. They scooped up dirt and water from a stream. Then they swirled the pan around and around. Gold is very heavy, so it sank to the bottom. The light dirt washed away.',
          textAge5:
            'Miners scooped water and dirt into a pan. They swirled it around. The heavy gold sank to the bottom!',
          funFact: 'Tap the gold pan and the camp above to explore!',
        },
        {
          id: 'gr3-s2',
          title: 'Bigger Tools',
          illustrationId: 'gold-panning',
          cameraFocus: 'center-zoom',
          widgetId: 'gold-mining-tools',
          textAge8:
            'Panning was slow. So miners built bigger tools. A rocker looked like a baby’s cradle. Miners rocked it back and forth to wash lots of dirt. A sluice was a long wooden box. Water ran through it, and gold got caught on little bumps.',
          textAge5:
            'Miners built a rocking box and a long wooden water slide to find gold faster!',
        },
        {
          id: 'gr3-s3',
          title: 'Hard, Cold Work',
          illustrationId: 'gold-panning',
          cameraFocus: 'left',
          textAge8:
            'Mining was hard work. Miners stood in icy mountain water for hours. They dug and lifted heavy rocks all day. Many got sick. Food was expensive. Most miners found only a little gold. Very few got rich.',
          textAge5:
            'Miners stood in cold water all day. It was very hard work, and most found only a little gold.',
        },
        {
          id: 'gr3-s4',
          title: 'Who Got Rich?',
          illustrationId: 'gold-panning',
          cameraFocus: 'right',
          textAge8:
            'Often the people who got rich were not miners. They were the people selling things to miners! Store owners sold shovels, pans, boots, and food for high prices. Sam Brannan, the man who shouted Gold!, became very rich from his stores.',
          textAge5:
            'People who sold shovels and food to the miners often got the richest!',
        },
      ],
      questions: [
        {
          id: 'gr3-q1',
          cardId: 'gold-pan-heavy',
          type: 'multiple-choice',
          promptAge8: 'When a miner swirled a gold pan, why did gold stay at the bottom?',
          promptAge5: 'Why did gold stay in the pan?',
          hintAge8: 'Think about heavy and light things in water.',
          hintAge5: 'Gold is super heavy!',
          options: [
            { id: 'a', labelAge8: 'Gold is very heavy, so it sinks', labelAge5: 'Gold is heavy', emoji: '⬇️' },
            { id: 'b', labelAge8: 'Gold is sticky like glue', labelAge5: 'Gold is sticky', emoji: '🍯' },
            { id: 'c', labelAge8: 'Gold is afraid of water', labelAge5: 'Gold is scared', emoji: '😨' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Gold is about 19 times heavier than the same amount of water, so it sinks fast.',
          explanationAge5: 'Yes! Heavy gold sinks!',
        },
        {
          id: 'gr3-q2',
          cardId: 'gold-most-rich',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Most gold miners got very rich.',
          promptAge5: 'Fact or Fib: Almost every miner got rich.',
          correctBool: false,
          explanationAge8: 'Fib! Most miners found only a little gold. Many sellers got richer than the miners.',
          explanationAge5: 'Fib! Most found only a little gold.',
        },
        {
          id: 'gr3-q3',
          cardId: 'gold-sluice',
          type: 'multiple-choice',
          promptAge8: 'What was a sluice?',
          promptAge5: 'What was a sluice?',
          options: [
            { id: 'a', labelAge8: 'A kind of mule', labelAge5: 'A mule', emoji: '🫏' },
            { id: 'b', labelAge8: 'A miner’s hat', labelAge5: 'A hat', emoji: '🤠' },
            { id: 'c', labelAge8: 'A long wooden box where running water left gold behind', labelAge5: 'A long water box', emoji: '🪵' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Little bumps called riffles caught the heavy gold as water rushed through.',
          explanationAge5: 'Yes! A long water box!',
        },
        {
          id: 'gr3-q4',
          cardId: 'gold-day3-match',
          type: 'match',
          promptAge8: 'Match each mining tool to how it worked!',
          promptAge5: 'Match each gold tool!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🥘',
              leftAge8: 'Gold pan',
              leftAge5: 'Pan',
              rightAge8: 'Swirl dirt and water by hand',
              rightAge5: 'Swirl it',
            },
            {
              id: 'm2',
              leftEmoji: '👶',
              leftAge8: 'Rocker',
              leftAge5: 'Rocker',
              rightAge8: 'Rock a cradle-shaped box back and forth',
              rightAge5: 'Rock it',
            },
            {
              id: 'm3',
              leftEmoji: '🪵',
              leftAge8: 'Sluice',
              leftAge5: 'Sluice',
              rightAge8: 'Run lots of water through a long box',
              rightAge5: 'Water slide box',
            },
          ],
          explanationAge8: 'Gold Panner badge earned! Next, visit a booming gold rush town.',
          explanationAge5: 'Swirl swirl! You earned your Gold Panner badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '⚖️',
          title: 'Gold Is Heavy',
          detailAge8:
            'Gold is about 19 times heavier than water. A gold bar the size of a big chocolate bar weighs about as much as a gallon of milk!',
          detailAge5: 'Gold is super, super heavy!',
        },
        {
          emoji: '👖',
          title: 'Jeans Came Later',
          detailAge8:
            'A merchant named Levi Strauss came to San Francisco in 1853 to sell goods. In 1873, he and tailor Jacob Davis got a patent for work pants with metal rivets. They became blue jeans!',
          detailAge5: 'Strong work pants for miners helped lead to blue jeans!',
        },
        {
          emoji: '🧑‍🌾',
          title: 'You Can Still Pan Today',
          detailAge8:
            'At Marshall Gold Discovery State Historic Park in Coloma, visitors can still try panning for gold in the river.',
          detailAge5: 'You can still try panning for gold in California!',
        },
      ],
    },
    // ================= DAY 4: BOOMTOWNS =================
    {
      id: 'gold-day-4',
      dayNumber: 4,
      title: 'Boomtowns',
      subtitle: 'Busy San Francisco, tent towns, and people from everywhere',
      estimatedMinutes: 9,
      badgeEmoji: '🏘️',
      badgeName: 'Boomtown Builder',
      locationLabel: 'San Francisco and the Mining Towns',
      yearLabel: '1849 – 1853',
      slides: [
        {
          id: 'gr4-s1',
          title: 'A Town Grows Overnight',
          illustrationId: 'gold-boomtown',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-masts',
              x: 80,
              y: 42,
              emoji: '⛵',
              label: 'A Forest of Masts',
              detailAge8:
                'So many ships filled San Francisco Bay that their tall masts looked like a forest.',
              detailAge5: 'So many ships! Their poles looked like a forest!',
            },
            {
              id: 'hs-store',
              x: 26,
              y: 58,
              emoji: '🏪',
              label: 'A General Store',
              detailAge8:
                'Stores sold everything a miner needed: pans, shovels, boots, flour, beans, and coffee.',
              detailAge5: 'The store sold shovels, boots, and food!',
            },
          ],
          vocab: {
            term: 'Boomtown',
            pronunciation: 'BOOM-town',
            meaningAge8: 'A town that grows very big, very fast, often because of gold or another treasure nearby.',
            meaningAge5: 'A town that grows super fast!',
          },
          textAge8:
            'Before the gold rush, San Francisco was a small town. Then ships full of people arrived every day. Tents and wooden buildings went up fast. In just a few years, it grew into a busy city. Towns like this are called boomtowns.',
          textAge5:
            'San Francisco was a little town. Then lots of people came, and it grew big super fast. Boom!',
          funFact: 'Tap the ship masts and the store above to explore!',
        },
        {
          id: 'gr4-s2',
          title: 'Everything Cost a Lot',
          illustrationId: 'gold-boomtown',
          cameraFocus: 'left',
          widgetId: 'gold-boomtown-life',
          textAge8:
            'With so many people and so much gold, prices went way up. Eggs, boots, and shovels could cost many times more than back east. Some people paid with pinches of gold dust. Stores weighed the dust on small scales.',
          textAge5:
            'Things cost lots and lots of money. Some people paid with sprinkles of gold dust!',
        },
        {
          id: 'gr4-s3',
          title: 'Many Kinds of People',
          illustrationId: 'gold-boomtown',
          cameraFocus: 'center-zoom',
          textAge8:
            'Mexican and Chilean miners taught others how to find gold. Chinese workers opened shops, restaurants, and laundries. Free Black Americans came too. But some miners were unfair. California made foreign miners pay a special tax.',
          textAge5:
            'People from many countries lived and worked together. Sadly, some were treated unfairly.',
        },
        {
          id: 'gr4-s4',
          title: 'A Sad Time for Native Californians',
          illustrationId: 'gold-boomtown',
          cameraFocus: 'right',
          textAge8:
            'Native Californians had lived on this land for thousands of years. Miners dug up their rivers and took over their land. Many thousands of Native people died from sickness, hunger, and violence. Their story is an important and sad part of the gold rush.',
          textAge5:
            'Native people already lived in California. Many lost their homes, and many were hurt. That was very sad and wrong.',
        },
      ],
      questions: [
        {
          id: 'gr4-q1',
          cardId: 'gold-boomtown',
          type: 'multiple-choice',
          promptAge8: 'What is a boomtown?',
          promptAge5: 'What is a boomtown?',
          hintAge8: 'Boom! It grows fast.',
          hintAge5: 'Boom! Super fast!',
          options: [
            { id: 'a', labelAge8: 'A town with loud fireworks', labelAge5: 'Fireworks', emoji: '🎆' },
            { id: 'b', labelAge8: 'A town that grows very big, very fast', labelAge5: 'A town that grows fast', emoji: '🏘️' },
            { id: 'c', labelAge8: 'A town under the sea', labelAge5: 'An ocean town', emoji: '🐠' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! San Francisco grew from a small town into a city in just a few years.',
          explanationAge5: 'Yes! It grew super fast!',
        },
        {
          id: 'gr4-q2',
          cardId: 'gold-dust-pay',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Some people in gold rush towns paid for things with gold dust.',
          promptAge5: 'Fact or Fib: People paid with gold dust.',
          correctBool: true,
          explanationAge8: 'Fact! Stores used small scales to weigh the gold dust.',
          explanationAge5: 'Fact! Sprinkle, sprinkle!',
        },
        {
          id: 'gr4-q3',
          cardId: 'gold-prices',
          type: 'multiple-choice',
          promptAge8: 'What happened to prices in gold rush towns?',
          promptAge5: 'Were things cheap or expensive?',
          options: [
            { id: 'a', labelAge8: 'Everything was free', labelAge5: 'Free', emoji: '🆓' },
            { id: 'b', labelAge8: 'Prices went way down', labelAge5: 'Cheap', emoji: '⬇️' },
            { id: 'c', labelAge8: 'Prices went way up', labelAge5: 'Expensive', emoji: '⬆️' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! So many people wanted things that sellers charged very high prices.',
          explanationAge5: 'Yes! Very expensive!',
        },
        {
          id: 'gr4-q4',
          cardId: 'gold-day4-match',
          type: 'match',
          promptAge8: 'Match each gold rush word to its meaning!',
          promptAge5: 'Match each word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🏘️',
              leftAge8: 'Boomtown',
              leftAge5: 'Boomtown',
              rightAge8: 'A town that grows very fast',
              rightAge5: 'Fast-growing town',
            },
            {
              id: 'm2',
              leftEmoji: '🪙',
              leftAge8: 'Nugget',
              leftAge5: 'Nugget',
              rightAge8: 'A small lump of gold',
              rightAge5: 'Gold lump',
            },
            {
              id: 'm3',
              leftEmoji: '⛰️',
              leftAge8: 'Gold Mountain',
              leftAge5: 'Gold Mountain',
              rightAge8: 'What many Chinese gold seekers called California',
              rightAge5: 'A name for California',
            },
          ],
          explanationAge8: 'Boomtown Builder badge earned! Next, see how California became a state.',
          explanationAge5: 'Boom! You earned your Boomtown Builder badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🔥',
          title: 'A Town of Fires',
          detailAge8:
            'Early San Francisco was built mostly of wood and canvas. Big fires burned large parts of the city several times between 1849 and 1851. People rebuilt each time.',
          detailAge5: 'Fires burned the wooden town, but people built it again!',
        },
        {
          emoji: '🏮',
          title: 'Chinatown Begins',
          detailAge8:
            'San Francisco’s Chinatown started during the gold rush. Today it is one of the oldest Chinatowns in North America.',
          detailAge5: 'San Francisco’s Chinatown started back then!',
        },
        {
          emoji: '👻',
          title: 'Ghost Towns',
          detailAge8:
            'When the gold ran out, many mining camps were left empty. These ghost towns still stand in California, like Bodie.',
          detailAge5: 'Some old gold towns are empty now. They are called ghost towns. Boo!',
        },
      ],
    },
    // ================= DAY 5: THE GOLDEN STATE =================
    {
      id: 'gold-day-5',
      dayNumber: 5,
      title: 'The Golden State',
      subtitle: 'Statehood, a state motto, and how gold changed everything',
      estimatedMinutes: 9,
      badgeEmoji: '🐻',
      badgeName: 'Golden State Expert',
      locationLabel: 'California',
      yearLabel: '1850 – today',
      slides: [
        {
          id: 'gr5-s1',
          title: 'The 31st State',
          illustrationId: 'gold-statehood',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-bear-flag',
              x: 30,
              y: 26,
              emoji: '🐻',
              label: 'The Bear Flag',
              detailAge8:
                'California’s flag shows a grizzly bear and a red star. The state animal is the California grizzly bear.',
              detailAge5: 'California’s flag has a big bear on it!',
            },
            {
              id: 'hs-crowd',
              x: 60,
              y: 80,
              emoji: '🎉',
              label: 'Celebrating',
              detailAge8:
                'When news of statehood reached San Francisco by ship in October 1850, people celebrated with cannons, bonfires, and parades.',
              detailAge5: 'Hooray! People had a party when California became a state!',
            },
          ],
          vocab: {
            term: 'Statehood',
            pronunciation: 'STAYT-hood',
            meaningAge8: 'When a place officially becomes one of the states of the United States.',
            meaningAge5: 'When a place becomes a new state!',
          },
          textAge8:
            'So many people came that California grew fast. On September 9, 1850, California became the 31st state. It joined as a free state, where slavery was not allowed. The gold rush had helped it grow from a territory to a state in just two years.',
          textAge5:
            'So many people moved to California that it became a brand new state! Hooray!',
          funFact: 'Tap the bear flag and the crowd above to explore!',
        },
        {
          id: 'gr5-s2',
          title: 'Eureka!',
          illustrationId: 'gold-statehood',
          cameraFocus: 'center-zoom',
          widgetId: 'gold-what-changed',
          textAge8:
            'California’s state motto is Eureka. It is an old Greek word that means I have found it! It reminds people of the gold rush. California is also called the Golden State.',
          textAge5:
            'California’s special word is Eureka! It means I found it! California is called the Golden State.',
        },
        {
          id: 'gr5-s3',
          title: 'How Much Gold?',
          illustrationId: 'gold-statehood',
          cameraFocus: 'left',
          textAge8:
            'Miners dug out more than 750,000 pounds of gold during the gold rush years. Over time, mining moved from pans to big companies with machines. Some of those machines washed away whole hillsides and hurt rivers.',
          textAge5:
            'Miners found lots and lots of gold. Later, big machines dug for gold, and they hurt the rivers.',
        },
        {
          id: 'gr5-s4',
          title: 'A Changed Country',
          illustrationId: 'gold-statehood',
          cameraFocus: 'right',
          textAge8:
            'The gold rush changed the country. People wanted faster ways to cross it. Soon there were plans for a railroad all the way to California. Families from all over the world made California their home. Today it has more people than any other state.',
          textAge5:
            'After the gold rush, lots of families stayed in California. Today, more people live there than in any other state!',
        },
      ],
      questions: [
        {
          id: 'gr5-q1',
          cardId: 'gold-eureka',
          type: 'multiple-choice',
          promptAge8: 'What does California’s state motto, Eureka, mean?',
          promptAge5: 'What does Eureka mean?',
          hintAge8: 'It is what a happy gold miner might shout.',
          hintAge5: 'What do you say when you find something?',
          options: [
            { id: 'a', labelAge8: 'I have found it!', labelAge5: 'I found it!', emoji: '💡' },
            { id: 'b', labelAge8: 'Time for lunch!', labelAge5: 'Lunch time!', emoji: '🥪' },
            { id: 'c', labelAge8: 'Go to sleep!', labelAge5: 'Bed time!', emoji: '😴' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Eureka is an old Greek word for I have found it!',
          explanationAge5: 'Yes! I found it!',
        },
        {
          id: 'gr5-q2',
          cardId: 'gold-statehood-1850',
          type: 'true-false',
          promptAge8: 'Fact or Fib: California became a state in 1850, just two years after gold was found.',
          promptAge5: 'Fact or Fib: California became a state soon after the gold was found.',
          correctBool: true,
          explanationAge8: 'Fact! California became the 31st state on September 9, 1850.',
          explanationAge5: 'Fact! It happened fast!',
        },
        {
          id: 'gr5-q3',
          cardId: 'gold-golden-state',
          type: 'multiple-choice',
          promptAge8: 'What is California’s nickname?',
          promptAge5: 'What is California called?',
          options: [
            { id: 'a', labelAge8: 'The Lone Star State', labelAge5: 'Lone Star State', emoji: '⭐' },
            { id: 'b', labelAge8: 'The Golden State', labelAge5: 'Golden State', emoji: '🌟' },
            { id: 'c', labelAge8: 'The Sunshine State', labelAge5: 'Sunshine State', emoji: '☀️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! California is the Golden State. Texas is the Lone Star State, and Florida is the Sunshine State.',
          explanationAge5: 'Yes! The Golden State!',
        },
        {
          id: 'gr5-q4',
          cardId: 'gold-day5-order',
          type: 'order',
          promptAge8: 'Put the gold rush story in order!',
          promptAge5: 'Put the gold story in order!',
          hintAge8: 'Gold was found first, and statehood came last.',
          hintAge5: 'Finding gold came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1848: Gold found at Sutter’s Mill', labelAge5: 'Gold is found', emoji: '✨' },
            { id: 'o2', labelAge8: '1849: The forty-niners rush west', labelAge5: 'People rush west', emoji: '⛵' },
            { id: 'o3', labelAge8: '1850: California becomes the 31st state', labelAge5: 'A new state', emoji: '🐻' },
          ],
          explanationAge8: 'Golden State Expert badge earned! You went from one shiny flake to a brand new state.',
          explanationAge5: 'You did it! You earned your Golden State Expert badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏛️',
          title: 'A Gold-Topped Capitol',
          detailAge8:
            'Sacramento, near Sutter’s land, became California’s capital. The dome of the state capitol has a ball on top covered in real gold.',
          detailAge5: 'California’s capitol building has a gold ball on top!',
        },
        {
          emoji: '🐻',
          title: 'A Bear on the Flag',
          detailAge8:
            'The grizzly on California’s flag honors the California grizzly bear. Sadly, it is now extinct. The last one was seen in the 1920s.',
          detailAge5: 'The bear on the flag is a California grizzly bear.',
        },
        {
          emoji: '🚂',
          title: 'Faster Trains Coming',
          detailAge8:
            'People in California wanted a faster way to reach the East. In 1869, a railroad across the country was finished. Check out the Golden Spike world to learn how!',
          detailAge5: 'Next, a giant train track was built all the way to California!',
        },
      ],
    },
  ],
};
