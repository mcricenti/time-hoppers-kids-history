import type { HistorySegment } from '../../types/history';

export const ancientChinaSegment: HistorySegment = {
  id: 'ancient-china',
  title: 'Ancient China & the Great Wall',
  era: '221 BCE – 1644 CE',
  yearsAgoLabel: 'About 380 to 2,250 years ago',
  regionLabel: 'China • The Silk Road',
  subtitle: 'A Clay Army, a Giant Wall, Silkworms & Golden Roofs',
  emoji: '🐉',
  themeColor: '#b91c1c',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #7f1d1d 0%, #b91c1c 55%, #f59e0b 100%)',
  heroIllustrationId: 'china-greatwall',
  descriptionAge8:
    'Meet China’s First Emperor and his army of life-size clay soldiers. Climb a watchtower on the Great Wall and send a smoke signal. Follow a camel caravan along the Silk Road, try four great inventions, and explore the golden-roofed Forbidden City!',
  descriptionAge5:
    'Say hello to a whole army made of clay! Walk on the Great Wall, ride with camels carrying silk, and visit a palace with shiny golden roofs!',
  missions: [
    {
      id: 'china-day-1',
      dayNumber: 1,
      title: 'The First Emperor’s Clay Army',
      subtitle: 'One China, one kind of coin & thousands of clay soldiers',
      estimatedMinutes: 8,
      badgeEmoji: '🏺',
      badgeName: 'Clay Army Explorer',
      locationLabel: 'Near Xi’an, China',
      yearLabel: '221 BCE & 1974 CE',
      slides: [
        {
          id: 'cn1-s1',
          title: 'Seven Kingdoms Become One',
          illustrationId: 'china-terracotta',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-soldiers',
              x: 55,
              y: 66,
              emoji: '🗿',
              label: 'Life-Size Clay Soldiers',
              detailAge8:
                'These clay soldiers are about as tall as real grown-ups. Experts think about 8,000 of them were buried. More than 2,000 have been dug up so far.',
              detailAge5: 'These clay soldiers are as tall as a grown-up!',
            },
            {
              id: 'hs-well',
              x: 84,
              y: 84,
              emoji: '🪣',
              label: 'The Farmers’ Well',
              detailAge8:
                'In March 1974, farmers were digging a well for water. They hit pieces of a clay figure. That lucky find led to one of the most famous discoveries in the world.',
              detailAge5: 'Farmers digging a well found the first clay pieces!',
            },
          ],
          vocab: {
            term: 'Dynasty',
            pronunciation: 'DYE-nuh-stee',
            meaningAge8: 'A family of rulers. When one ruler dies, the next ruler comes from the same family.',
            meaningAge5: 'A family of kings or emperors, one after another!',
          },
          textAge8:
            'Long ago, China was split into rival kingdoms. They often fought. Then the king of a land called Qin took over the others. In 221 BCE, he gave himself a new title. He was the First Emperor! We call him Qin Shi Huang. You say it like "chin shur hwahng."',
          textAge5:
            'Long ago, the king of Qin joined many lands into one big country. He called himself the First Emperor of China!',
          funFact: 'Tap the clay soldiers and the old well above to explore!',
        },
        {
          id: 'cn1-s2',
          title: 'Making Everything Match',
          illustrationId: 'china-terracotta',
          cameraFocus: 'center-zoom',
          widgetId: 'china-qin-standards',
          textAge8:
            'The First Emperor wanted his new land to work as one. So he made one main way to write. He made one kind of coin. It was round with a square hole. He also made weights and lengths the same everywhere. Now trade was much easier!',
          textAge5:
            'The emperor said, "Let’s all use the same writing and the same coins!" That made trading much easier.',
        },
        {
          id: 'cn1-s3',
          title: 'Surprise in the Dirt!',
          illustrationId: 'china-terracotta',
          cameraFocus: 'right',
          textAge8:
            'In 1974, farmers near the city of Xi’an dug a well. They found broken bits of clay. Scientists came to look. Under the ground stood an army made of clay! There were soldiers, horses, and chariots. They were made to guard the emperor’s tomb.',
          textAge5:
            'Farmers digging for water found a secret army made of clay! The soldiers were made to guard the emperor.',
        },
        {
          id: 'cn1-s4',
          title: 'No Two Faces Alike',
          illustrationId: 'china-terracotta',
          cameraFocus: 'left',
          textAge8:
            'Look closely at the soldiers. Each one looks a little different! Workers made the bodies in parts. Then they added hair, ears, and mustaches. Long ago, the soldiers were painted bright colors. Most of the paint has worn away. The emperor’s own tomb has still not been opened.',
          textAge5:
            'Every clay soldier has a different face and hair! Long ago, they were even painted bright colors.',
          funFact: 'The clay army is part of a UNESCO World Heritage Site, a place the whole world helps protect.',
        },
      ],
      deepFacts: [
        {
          emoji: '🪙',
          title: 'A Coin Shape That Lasted 2,000 Years',
          detailAge8:
            'The round coin with a square hole became the money for the whole Qin empire. Coins with that shape were used in East Asia for about 2,000 years. People could put a string through the holes to carry many coins.',
          detailAge5: 'People strung their round coins on a string through the square holes!',
        },
        {
          emoji: '⏳',
          title: 'A Very Short Dynasty',
          detailAge8:
            'The Qin dynasty ended in 206 BCE, only about 15 years after it began. But the idea of one united China lasted much longer.',
          detailAge5: 'The First Emperor’s family did not rule for very long!',
        },
        {
          emoji: '🏛️',
          title: 'A Museum Over the Pits',
          detailAge8:
            'A museum opened over the pits in 1979. Visitors walk above the trenches and look down at rows of soldiers. Scientists are still digging carefully today.',
          detailAge5: 'Today you can visit and look down at the clay army!',
        },
      ],
      questions: [
        {
          id: 'cn1-q1',
          cardId: 'china-farmers-well',
          type: 'multiple-choice',
          promptAge8: 'What were farmers doing in 1974 when they found the first pieces of the clay army?',
          promptAge5: 'What were the farmers doing when they found the clay army?',
          hintAge8: 'They needed water!',
          hintAge5: 'They needed water!',
          options: [
            { id: 'a', labelAge8: 'Building a new road', labelAge5: 'Building a road', emoji: '🛣️' },
            { id: 'b', labelAge8: 'Digging a well for water', labelAge5: 'Digging a well for water', emoji: '🪣' },
            { id: 'c', labelAge8: 'Planting rice in a pond', labelAge5: 'Planting rice', emoji: '🌾' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! They were digging a well near Xi’an when their shovels hit pieces of clay.',
          explanationAge5: 'Yes! They were digging a well and found clay soldiers!',
        },
        {
          id: 'cn1-q2',
          cardId: 'china-clay-faces',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Every clay soldier in the Terracotta Army has the exact same face.',
          promptAge5: 'Fact or Fib: All the clay soldiers have the very same face.',
          correctBool: false,
          explanationAge8: 'Fib! Workers added different hair, ears, and mustaches, so each soldier looks a little different.',
          explanationAge5: 'Fib! Each clay soldier looks a little different.',
        },
        {
          id: 'cn1-q3',
          cardId: 'china-qin-same',
          type: 'multiple-choice',
          promptAge8: 'What did the First Emperor make the same all across his new empire?',
          promptAge5: 'What did the First Emperor make the same everywhere?',
          options: [
            { id: 'a', labelAge8: 'Everyone’s favorite food', labelAge5: 'Everyone’s lunch', emoji: '🍜' },
            { id: 'b', labelAge8: 'The color of every house', labelAge5: 'The color of houses', emoji: '🏠' },
            { id: 'c', labelAge8: 'Writing, coins, and weights', labelAge5: 'Writing and coins', emoji: '🪙' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Yes! One way to write, one kind of coin, and the same weights helped the whole land work together.',
          explanationAge5: 'Yes! Everyone used the same writing and coins!',
        },
        {
          id: 'cn1-q4',
          cardId: 'china-day1-match',
          type: 'match',
          promptAge8: 'Match each clue to what it means!',
          promptAge5: 'Match each clue!',
          matchPairs: [
            {
              id: 'q1',
              leftEmoji: '👑',
              leftAge8: 'Qin Shi Huang',
              leftAge5: 'The First Emperor',
              rightAge8: 'First emperor of a united China (221 BCE)',
              rightAge5: 'Joined many lands into one China',
            },
            {
              id: 'q2',
              leftEmoji: '🗿',
              leftAge8: 'Terracotta Army',
              leftAge5: 'Clay Army',
              rightAge8: 'Clay soldiers made to guard his tomb',
              rightAge5: 'Clay soldiers guarding the emperor',
            },
            {
              id: 'q3',
              leftEmoji: '🪙',
              leftAge8: 'Round Coin, Square Hole',
              leftAge5: 'Coin with a Hole',
              rightAge8: 'One kind of money for the whole empire',
              rightAge5: 'Money everyone used',
            },
          ],
          explanationAge8: 'Clay Army Explorer badge earned! Next stop: the Great Wall!',
          explanationAge5: 'Hooray! You are a Clay Army Explorer!',
        },
      ],
    },
    {
      id: 'china-day-2',
      dayNumber: 2,
      title: 'The Great Wall',
      subtitle: 'Many walls, many builders & smoke signals in the sky',
      estimatedMinutes: 9,
      badgeEmoji: '🧱',
      badgeName: 'Wall Watcher',
      locationLabel: 'Northern China',
      yearLabel: 'c. 700 BCE – 1644 CE',
      slides: [
        {
          id: 'cn2-s1',
          title: 'Not One Wall, but Many!',
          illustrationId: 'china-greatwall',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-tower',
              x: 50,
              y: 46,
              emoji: '🏯',
              label: 'Watchtower',
              detailAge8:
                'Watchtowers stood along the wall. Guards lived, slept, and kept lookout inside. They stored food and supplies there too.',
              detailAge5: 'Guards stayed in the towers to watch the hills!',
            },
            {
              id: 'hs-smoke',
              x: 57,
              y: 13,
              emoji: '💨',
              label: 'Smoke Signal',
              detailAge8:
                'A puff of smoke by day or a fire at night told the next tower, "Riders are coming!" Tower by tower, the news traveled fast.',
              detailAge5: 'Smoke in the sky sends a message to the next tower!',
            },
          ],
          vocab: {
            term: 'Watchtower',
            pronunciation: 'WOCH-tow-er',
            meaningAge8: 'A tall tower where guards look out over the land to see who is coming.',
            meaningAge5: 'A tall tower for looking far, far away!',
          },
          textAge8:
            'The Great Wall is not just one wall. It is many walls, built over more than 2,000 years! Early kingdoms built walls to guard their lands. Around 220 BCE, the First Emperor had old walls joined together. Later rulers kept building and fixing them.',
          textAge5:
            'The Great Wall is really lots of walls joined together. People kept building it for a super long time!',
          funFact: 'Tap the watchtower and the smoke signal above to explore!',
        },
        {
          id: 'cn2-s2',
          title: 'Send a Smoke Signal!',
          illustrationId: 'china-greatwall',
          cameraFocus: 'top',
          simId: 'china-beacon-fires',
          widgetId: 'china-wall-signals',
          textAge8:
            'How did guards share news with no phones? They used smoke and fire! In the day, they made tall clouds of smoke. At night, they lit bright fires. The next tower saw the signal and passed it on. A message could travel a long way.',
          textAge5:
            'Guards puffed up smoke in the day and lit fires at night. Each tower passed the message along!',
        },
        {
          id: 'cn2-s3',
          title: 'Builders and Bricks',
          illustrationId: 'china-greatwall',
          cameraFocus: 'bottom',
          textAge8:
            'Building the wall was very hard work. Many soldiers, farmers, and prisoners were made to do it. They worked far from home in heat and cold. Early walls were made of dirt pounded hard. Much later, the Ming dynasty used bricks and stone. Most of the wall people visit today is Ming wall.',
          textAge5:
            'Many, many workers built the wall. It was very hard work! Later builders used strong bricks and stone.',
        },
        {
          id: 'cn2-s4',
          title: 'How Long Is It? Can You See It From Space?',
          illustrationId: 'china-greatwall',
          cameraFocus: 'right',
          textAge8:
            'In 2012, China finished measuring all its old walls. Put together, they add up to about 13,171 miles! That is about 21,196 kilometers. Some people say you can see the wall from space. That is a myth. It is far too thin to spot from the Moon. Even from close to Earth, it is very hard to see with just your eyes.',
          textAge5:
            'All the walls together are super, super long! But you can’t really see the wall from space. It is too thin!',
          funFact: 'In 2003, China’s first astronaut, Yang Liwei, said he did not see the Great Wall from space.',
        },
      ],
      deepFacts: [
        {
          emoji: '🧱',
          title: 'Dirt Packed Hard as Rock',
          detailAge8:
            'Early walls used rammed earth. Workers put dirt inside wooden frames and pounded it down, layer by layer, until it was very hard.',
          detailAge5: 'Workers stomped and pounded dirt until it was hard like rock!',
        },
        {
          emoji: '🍚',
          title: 'Sticky Rice Mortar',
          detailAge8:
            'Some Ming builders mixed sticky rice soup into their mortar, the paste that holds bricks together. Scientists found it in an old Ming tomb and in the old city wall of Nanjing.',
          detailAge5: 'Some builders used sticky rice to help glue bricks together!',
        },
        {
          emoji: '🛠️',
          title: 'Taking Care of the Wall',
          detailAge8:
            'Wind, rain, and time wear the wall down. Only a small part of the Ming wall is still in good shape, so China works to repair and protect it.',
          detailAge5: 'People work hard to fix the old wall and keep it safe!',
        },
      ],
      questions: [
        {
          id: 'cn2-q1',
          cardId: 'china-wall-ming',
          type: 'multiple-choice',
          promptAge8: 'Most of the Great Wall that visitors walk on today was built by which dynasty?',
          promptAge5: 'Which builders made most of the brick wall people visit today?',
          options: [
            { id: 'a', labelAge8: 'The Ming dynasty', labelAge5: 'The Ming builders', emoji: '🧱' },
            { id: 'b', labelAge8: 'The ancient Romans', labelAge5: 'The Romans', emoji: '🏛️' },
            { id: 'c', labelAge8: 'Modern road builders', labelAge5: 'Road builders today', emoji: '🚧' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The Ming dynasty (1368–1644) rebuilt long parts of the wall with brick and stone.',
          explanationAge5: 'Yes! The Ming builders used strong bricks and stone!',
        },
        {
          id: 'cn2-q2',
          cardId: 'china-wall-space',
          type: 'true-false',
          promptAge8: 'Fact or Fib: You can easily see the Great Wall from the Moon with just your eyes.',
          promptAge5: 'Fact or Fib: You can see the Great Wall from the Moon.',
          correctBool: false,
          explanationAge8: 'Fib! That is a famous myth. The wall is long but far too thin to see from the Moon.',
          explanationAge5: 'Fib! The wall is too thin to see from the Moon.',
        },
        {
          id: 'cn2-q3',
          cardId: 'china-wall-signals',
          type: 'multiple-choice',
          promptAge8: 'How did guards on the wall send a warning to the next tower?',
          promptAge5: 'How did guards send a message to the next tower?',
          options: [
            { id: 'a', labelAge8: 'They sent an email', labelAge5: 'With a phone', emoji: '📱' },
            { id: 'b', labelAge8: 'They threw paper airplanes', labelAge5: 'With paper airplanes', emoji: '✈️' },
            { id: 'c', labelAge8: 'Smoke in the day and fire at night', labelAge5: 'With smoke and fire', emoji: '🔥' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Smoke is easy to see in daylight, and fire is easy to see in the dark.',
          explanationAge5: 'Yes! Puffs of smoke and bright fires sent the message!',
        },
        {
          id: 'cn2-q4',
          cardId: 'china-day2-match',
          type: 'match',
          promptAge8: 'Match each Great Wall clue to what it means!',
          promptAge5: 'Match each wall clue!',
          matchPairs: [
            {
              id: 'w1',
              leftEmoji: '🏯',
              leftAge8: 'Watchtower',
              leftAge5: 'Tower',
              rightAge8: 'Where guards kept lookout and slept',
              rightAge5: 'Where guards looked far away',
            },
            {
              id: 'w2',
              leftEmoji: '🟫',
              leftAge8: 'Rammed Earth',
              leftAge5: 'Pounded Dirt',
              rightAge8: 'Dirt pounded hard in layers for early walls',
              rightAge5: 'Dirt stomped hard like rock',
            },
            {
              id: 'w3',
              leftEmoji: '📏',
              leftAge8: '2012 Survey',
              leftAge5: 'Measuring',
              rightAge8: 'Found all the walls add up to about 13,171 miles',
              rightAge5: 'Found the walls are super long',
            },
          ],
          explanationAge8: 'Wall Watcher badge earned! Next, follow the camels on the Silk Road!',
          explanationAge5: 'Hooray! You are a Wall Watcher!',
        },
      ],
    },
    {
      id: 'china-day-3',
      dayNumber: 3,
      title: 'Silk & the Silk Road',
      subtitle: 'Hungry silkworms, a brave traveler & camel caravans',
      estimatedMinutes: 9,
      badgeEmoji: '🐫',
      badgeName: 'Silk Road Trader',
      locationLabel: 'China to Central Asia',
      yearLabel: 'From 138 BCE',
      slides: [
        {
          id: 'cn3-s1',
          title: 'Tiny Silkworms, Shiny Silk',
          illustrationId: 'china-silkroad',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-mulberry',
              x: 13,
              y: 45,
              emoji: '🐛',
              label: 'Silkworms on a Mulberry Tree',
              detailAge8:
                'Silkworms eat mulberry leaves. When they are big enough, each one spins a cocoon from a single long thread.',
              detailAge5: 'Silkworms munch leaves, then wrap up in a cocoon!',
            },
            {
              id: 'hs-caravan',
              x: 55,
              y: 60,
              emoji: '🐫',
              label: 'Camel Caravan',
              detailAge8:
                'A caravan is a group of travelers moving together. Camels with two humps can walk a long way in dry land and carry heavy loads.',
              detailAge5: 'Camels carry bundles of silk across the sandy desert!',
            },
          ],
          vocab: {
            term: 'Cocoon',
            pronunciation: 'kuh-KOON',
            meaningAge8: 'A soft case that a caterpillar spins around itself while it changes into a moth.',
            meaningAge5: 'A cozy sleeping bag a caterpillar makes for itself!',
          },
          textAge8:
            'Silk comes from silkworms! They munch mulberry leaves and grow fast. Then each one spins a cocoon from one long, thin thread. People in China learned to unwind that thread thousands of years ago. A legend says Empress Leizu saw a cocoon fall into her hot tea. The thread came loose!',
          textAge5:
            'Silk comes from little silkworms! They wrap themselves in cocoons made of one long, shiny thread.',
          funFact: 'Tap the silkworm tree and the camel caravan above to explore!',
        },
        {
          id: 'cn3-s2',
          title: 'From Worm to Cloth',
          illustrationId: 'china-silkroad',
          cameraFocus: 'left',
          widgetId: 'china-silk-steps',
          textAge8:
            'Making silk takes many steps. First, workers soak the cocoons in hot water. Then they unwind the thread. They twist thin strands into strong thread. Then they dye it and weave it into smooth, shiny cloth. People far away wanted it badly!',
          textAge5:
            'Soak, unwind, twist, dye, and weave! That is how a cocoon turns into soft, shiny cloth.',
        },
        {
          id: 'cn3-s3',
          title: 'Zhang Qian’s Long Journey',
          illustrationId: 'china-silkroad',
          cameraFocus: 'center-zoom',
          textAge8:
            'In 138 BCE, the Han dynasty ruled China. Emperor Wu sent a man named Zhang Qian on a trip to the west. He was held captive for years, but he did not give up. His trip took about 13 years! He came home with news of faraway lands and their strong horses.',
          textAge5:
            'A brave traveler named Zhang Qian went on a very long trip to the west. He came back with stories of new lands!',
        },
        {
          id: 'cn3-s4',
          title: 'A Web of Trade Routes',
          illustrationId: 'china-silkroad',
          cameraFocus: 'right',
          textAge8:
            'Over the years, more and more traders set out. The Silk Road was not one road. It was many paths over deserts and mountains. Camels carried silk west. Horses, glass, and grapes came east. Later, paper went west too. Ideas and beliefs traveled both ways!',
          textAge5:
            'Camels carried silk far away. Traders brought back horses, glass, and juicy grapes!',
          funFact: 'The name "Silk Road" is fairly new. A German geographer named it in 1877.',
        },
      ],
      deepFacts: [
        {
          emoji: '🤫',
          title: 'A Well-Kept Secret',
          detailAge8:
            'For many centuries, China kept the way to make silk a secret. Other lands bought the cloth but did not know it came from silkworm cocoons.',
          detailAge5: 'China kept the silk secret for a very long time!',
        },
        {
          emoji: '🐪',
          title: 'Two-Humped Helpers',
          detailAge8:
            'Bactrian camels have two humps. The humps store fat, not water. Their thick coats help them handle hot days and freezing nights.',
          detailAge5: 'Camel humps are full of fat, not water!',
        },
        {
          emoji: '🧭',
          title: 'Passing Goods Along',
          detailAge8:
            'Most traders did not travel the whole way. Goods were passed from trader to trader and town to town, like a long relay race.',
          detailAge5: 'Traders passed goods along, like a relay race!',
        },
      ],
      questions: [
        {
          id: 'cn3-q1',
          cardId: 'china-silkworm-food',
          type: 'multiple-choice',
          promptAge8: 'What do silkworms eat before they spin their cocoons?',
          promptAge5: 'What do silkworms like to munch?',
          options: [
            { id: 'a', labelAge8: 'Bamboo shoots', labelAge5: 'Bamboo', emoji: '🎋' },
            { id: 'b', labelAge8: 'Mulberry leaves', labelAge5: 'Mulberry leaves', emoji: '🍃' },
            { id: 'c', labelAge8: 'Rice and noodles', labelAge5: 'Noodles', emoji: '🍜' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Yes! Silkworms eat fresh mulberry leaves and grow fast before spinning a cocoon.',
          explanationAge5: 'Yes! Silkworms love mulberry leaves!',
        },
        {
          id: 'cn3-q2',
          cardId: 'china-silk-road-paths',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Silk Road was one long, paved highway.',
          promptAge5: 'Fact or Fib: The Silk Road was one long, smooth road.',
          correctBool: false,
          explanationAge8: 'Fib! It was a web of many paths over deserts and mountains, with goods passed from town to town.',
          explanationAge5: 'Fib! It was lots of bumpy paths, not one road.',
        },
        {
          id: 'cn3-q3',
          cardId: 'china-zhang-qian',
          type: 'multiple-choice',
          promptAge8: 'Who did Emperor Wu of the Han dynasty send on a long trip to the west in 138 BCE?',
          promptAge5: 'Who went on a very long trip to the west?',
          options: [
            { id: 'a', labelAge8: 'Zhang Qian', labelAge5: 'Zhang Qian', emoji: '🧭' },
            { id: 'b', labelAge8: 'King Tut', labelAge5: 'King Tut', emoji: '👑' },
            { id: 'c', labelAge8: 'Neil Armstrong', labelAge5: 'An astronaut', emoji: '🧑‍🚀' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Zhang Qian’s trip took about 13 years and helped trade grow along the Silk Road.',
          explanationAge5: 'Yes! Zhang Qian was a brave traveler!',
        },
        {
          id: 'cn3-q4',
          cardId: 'china-day3-match',
          type: 'match',
          promptAge8: 'Match each Silk Road clue to what it did!',
          promptAge5: 'Match each Silk Road clue!',
          matchPairs: [
            {
              id: 's1',
              leftEmoji: '🐛',
              leftAge8: 'Silkworm',
              leftAge5: 'Silkworm',
              rightAge8: 'Spins a cocoon from one long thread',
              rightAge5: 'Makes a cocoon',
            },
            {
              id: 's2',
              leftEmoji: '🐫',
              leftAge8: 'Bactrian Camel',
              leftAge5: 'Camel',
              rightAge8: 'Carries heavy loads across dry land',
              rightAge5: 'Carries silk across the desert',
            },
            {
              id: 's3',
              leftEmoji: '🍇',
              leftAge8: 'Glass & Grapes',
              leftAge5: 'Grapes',
              rightAge8: 'Goods that traveled east into China',
              rightAge5: 'Yummy things that came to China',
            },
          ],
          explanationAge8: 'Silk Road Trader badge earned! Next, discover four great inventions!',
          explanationAge5: 'Hooray! You are a Silk Road Trader!',
        },
      ],
    },
    {
      id: 'china-day-4',
      dayNumber: 4,
      title: 'Four Great Inventions',
      subtitle: 'Paper, a magnet spoon, printing blocks & firecrackers',
      estimatedMinutes: 9,
      badgeEmoji: '💡',
      badgeName: 'Clever Inventor',
      locationLabel: 'Across China',
      yearLabel: '105 CE – 868 CE',
      slides: [
        {
          id: 'cn4-s1',
          title: 'Paper for Everyone',
          illustrationId: 'china-inventions',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-paper',
              x: 25,
              y: 25,
              emoji: '📜',
              label: 'Paper Drying',
              detailAge8:
                'Wet sheets of paper were hung up to dry. Paper was light and easy to carry, so it slowly replaced heavy bamboo strips.',
              detailAge5: 'Wet paper hangs up to dry, like laundry!',
            },
            {
              id: 'hs-spoon',
              x: 46,
              y: 70,
              emoji: '🧭',
              label: 'South-Pointing Spoon',
              detailAge8:
                'This spoon is carved from lodestone, a rock that is naturally magnetic. Set on a smooth bronze board, its handle turned to point south.',
              detailAge5: 'This magic-looking spoon always points south!',
            },
          ],
          vocab: {
            term: 'Invention',
            pronunciation: 'in-VEN-shun',
            meaningAge8: 'A new tool or idea that someone makes for the first time.',
            meaningAge5: 'Something brand new that a clever person makes!',
          },
          textAge8:
            'Before paper, people in China wrote on strips of bamboo or on silk. Bamboo was heavy. Silk cost a lot. In 105 CE, an official named Cai Lun showed the emperor a way to make paper. He used bark, old rags, and fishing nets! Bits of even older paper have been found, so paper began earlier. Cai Lun helped make it better known.',
          textAge5:
            'Long ago, people wrote on heavy bamboo sticks. Then clever people in China made light, thin paper!',
          funFact: 'Tap the drying paper and the spoon on the bronze board above to explore!',
        },
        {
          id: 'cn4-s2',
          title: 'The Four Great Inventions',
          illustrationId: 'china-inventions',
          cameraFocus: 'center-zoom',
          widgetId: 'china-four-inventions',
          textAge8:
            'Paper, the compass, printing, and gunpowder are called China’s Four Great Inventions. Each one changed the world. Over time, these ideas traveled along trade routes. Soon people in many lands were using them!',
          textAge5:
            'Paper, a compass, printing, and firecracker powder! These four big ideas came from China.',
        },
        {
          id: 'cn4-s3',
          title: 'The Magnet Spoon',
          illustrationId: 'china-inventions',
          cameraFocus: 'left',
          textAge8:
            'Some rocks are natural magnets. They are called lodestones. Long ago, people in China shaped a lodestone like a spoon. They set it on a smooth bronze board. The spoon spun and its handle pointed south! At first, it helped people pick good places to build. Later, magnet needles helped sailors find their way at sea.',
          textAge5:
            'A spoon made from a magnet rock spun around and pointed south. Later, compasses helped sailors on ships!',
        },
        {
          id: 'cn4-s4',
          title: 'Printing Blocks and Firecrackers',
          illustrationId: 'china-inventions',
          cameraFocus: 'right',
          textAge8:
            'Printers carved a whole page into a wooden block. They brushed on ink and pressed paper on top. One block made many copies! A printed book from 868 CE still exists. It is the oldest printed book with a date. In the 800s, people mixing medicine found a powder that burned very fast. It was gunpowder. It made firecrackers go bang!',
          textAge5:
            'Carve a wood block, add ink, and press. Stamp! Clever people also made a powder for loud, popping firecrackers!',
          funFact: 'That 868 CE book is a long scroll called the Diamond Sutra. It is kept at the British Library in London.',
        },
      ],
      deepFacts: [
        {
          emoji: '📜',
          title: 'A Scroll as Long as a Car',
          detailAge8:
            'The Diamond Sutra scroll is about 17 feet (5 meters) long. It was found in 1900 in a cave full of old books near the town of Dunhuang.',
          detailAge5: 'The oldest dated printed book is a scroll longer than a car!',
        },
        {
          emoji: '🔠',
          title: 'Little Clay Letters',
          detailAge8:
            'Around 1040 CE, a man named Bi Sheng made movable type. Each character was a small piece of baked clay. Pieces could be moved around to print new pages.',
          detailAge5: 'Bi Sheng made tiny clay stamps that could be moved around!',
        },
        {
          emoji: '🗺️',
          title: 'Paper Older Than Cai Lun',
          detailAge8:
            'In 1986, scientists found a piece of paper with a map drawn on it in an old tomb. It is about 200 years older than Cai Lun’s report.',
          detailAge5: 'Scientists found a very old paper map in a tomb!',
        },
      ],
      questions: [
        {
          id: 'cn4-q1',
          cardId: 'china-cai-lun',
          type: 'multiple-choice',
          promptAge8: 'Who showed the Han emperor a way to make paper in 105 CE?',
          promptAge5: 'Who showed the emperor how to make paper?',
          options: [
            { id: 'a', labelAge8: 'Zhang Qian', labelAge5: 'Zhang Qian', emoji: '🐫' },
            { id: 'b', labelAge8: 'Qin Shi Huang', labelAge5: 'The First Emperor', emoji: '👑' },
            { id: 'c', labelAge8: 'Cai Lun', labelAge5: 'Cai Lun', emoji: '📜' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Cai Lun used bark, rags, and old fishing nets. Even older paper has been found, but his report made paper better known.',
          explanationAge5: 'Yes! Cai Lun showed the emperor how to make paper!',
        },
        {
          id: 'cn4-q2',
          cardId: 'china-lodestone-spoon',
          type: 'true-false',
          promptAge8: 'Fact or Fib: An early Chinese compass was a spoon carved from a magnetic rock.',
          promptAge5: 'Fact or Fib: An early compass was a spoon made from a magnet rock.',
          correctBool: true,
          explanationAge8: 'Fact! The lodestone spoon sat on a smooth bronze board, and its handle turned to point south.',
          explanationAge5: 'Fact! The magnet spoon pointed south!',
        },
        {
          id: 'cn4-q3',
          cardId: 'china-diamond-sutra',
          type: 'multiple-choice',
          promptAge8: 'The Diamond Sutra, printed in 868 CE, is famous for being what?',
          promptAge5: 'What is special about the Diamond Sutra scroll?',
          options: [
            { id: 'a', labelAge8: 'The oldest printed book with a date on it', labelAge5: 'A very old printed book', emoji: '📖' },
            { id: 'b', labelAge8: 'The first comic book', labelAge5: 'A comic book', emoji: '💥' },
            { id: 'c', labelAge8: 'A map of the Great Wall', labelAge5: 'A wall map', emoji: '🗺️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! It was printed with carved wooden blocks and is the oldest printed book that has a date.',
          explanationAge5: 'Yes! It is a super old printed book!',
        },
        {
          id: 'cn4-q4',
          cardId: 'china-day4-match',
          type: 'match',
          promptAge8: 'Match each great invention to what it did!',
          promptAge5: 'Match each invention!',
          matchPairs: [
            {
              id: 'i1',
              leftEmoji: '📜',
              leftAge8: 'Paper',
              leftAge5: 'Paper',
              rightAge8: 'A light, cheap surface for writing',
              rightAge5: 'Something light to write on',
            },
            {
              id: 'i2',
              leftEmoji: '🧭',
              leftAge8: 'Compass',
              leftAge5: 'Compass',
              rightAge8: 'Helped people find directions',
              rightAge5: 'Shows which way to go',
            },
            {
              id: 'i3',
              leftEmoji: '🎆',
              leftAge8: 'Gunpowder',
              leftAge5: 'Firecracker Powder',
              rightAge8: 'Made firecrackers go bang',
              rightAge5: 'Makes loud firecrackers',
            },
          ],
          explanationAge8: 'Clever Inventor badge earned! Last stop: the Forbidden City!',
          explanationAge5: 'Hooray! You are a Clever Inventor!',
        },
      ],
    },
    {
      id: 'china-day-5',
      dayNumber: 5,
      title: 'The Ming & the Forbidden City',
      subtitle: 'Golden roofs, red walls & almost 500 years of emperors',
      estimatedMinutes: 10,
      badgeEmoji: '🏯',
      badgeName: 'Palace Explorer',
      locationLabel: 'Beijing, China',
      yearLabel: '1368 – 1644 CE',
      slides: [
        {
          id: 'cn5-s1',
          title: 'A Palace City in Beijing',
          illustrationId: 'china-forbidden-city',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-roof',
              x: 50,
              y: 24,
              emoji: '🟨',
              label: 'Golden Yellow Roofs',
              detailAge8:
                'Yellow was the emperor’s special color. That is why almost all the roofs in the palace have yellow tiles.',
              detailAge5: 'Yellow roofs were just for the emperor!',
            },
            {
              id: 'hs-bridges',
              x: 50,
              y: 80,
              emoji: '🌉',
              label: 'Five Marble Bridges',
              detailAge8:
                'A curving stream called the Golden Water River runs through a big courtyard. Five white marble bridges cross over it.',
              detailAge5: 'Five white bridges cross a little river!',
            },
          ],
          vocab: {
            term: 'Palace',
            pronunciation: 'PAL-iss',
            meaningAge8: 'A very large, fancy home for a king, queen, or emperor.',
            meaningAge5: 'A giant fancy home for an emperor!',
          },
          textAge8:
            'The Ming dynasty ruled China from 1368 to 1644. The Yongle Emperor moved the capital to Beijing. There he built a huge palace from 1406 to 1420. It is called the Forbidden City. Most people were not allowed inside! It has about 980 buildings.',
          textAge5:
            'A Ming emperor built a giant palace with red walls and golden roofs. Most people were not allowed in!',
          funFact: 'Tap the golden roof and the marble bridges above to explore!',
        },
        {
          id: 'cn5-s2',
          title: 'Travel Through the Dynasties',
          illustrationId: 'china-forbidden-city',
          cameraFocus: 'top',
          widgetId: 'china-dynasty-timeline',
          textAge8:
            'Chinese history is often told in dynasties. Each dynasty was a family of rulers. You have met the Qin and the Han. Next came the Tang and the Song. Then came the Ming. Tap the timeline to travel from one to the next!',
          textAge5:
            'China had many families of rulers, one after another. Tap to hop through time!',
        },
        {
          id: 'cn5-s3',
          title: 'Red, Gold, and White',
          illustrationId: 'china-forbidden-city',
          cameraFocus: 'center-zoom',
          textAge8:
            'Look at the bright colors! The walls are red. The roofs are golden yellow. The biggest halls sit on white stone steps. Small animal figures line the edges of the roofs. A wide moat filled with water goes all the way around the palace.',
          textAge5:
            'The palace has red walls, golden roofs, and white stone steps. Little animal statues sit on the roofs!',
        },
        {
          id: 'cn5-s4',
          title: 'From Palace to Museum',
          illustrationId: 'china-forbidden-city',
          cameraFocus: 'bottom',
          textAge8:
            'Twenty-four emperors lived here for almost 500 years. The last emperor, Puyi, was only six years old when he gave up the throne in 1912. In 1925, the palace became the Palace Museum. Now anyone can visit! Red lanterns and decorations are a big part of Lunar New Year in China.',
          textAge5:
            'Emperors lived here for a very long time. Now it is a museum, and everyone can visit!',
          funFact: 'At Lunar New Year, many families in China hang red lanterns and share a big dinner together.',
        },
      ],
      deepFacts: [
        {
          emoji: '🚪',
          title: 'The 9,999 Rooms Legend',
          detailAge8:
            'A legend says the palace has 9,999 rooms. That is not quite right. Careful counts found fewer than 9,000, but that is still a lot of rooms!',
          detailAge5: 'People say it has 9,999 rooms. It really has a few less!',
        },
        {
          emoji: '🌊',
          title: 'A Moat All Around',
          detailAge8:
            'A moat about 171 feet (52 meters) wide surrounds the palace walls. That is about half as long as a soccer field!',
          detailAge5: 'A wide ring of water goes all around the palace!',
        },
        {
          emoji: '🏮',
          title: 'Lunar New Year Fun',
          detailAge8:
            'Lunar New Year is a big holiday in China. Families clean their homes, hang red decorations, and eat special foods like dumplings.',
          detailAge5: 'Families hang red lanterns and eat yummy dumplings!',
        },
      ],
      questions: [
        {
          id: 'cn5-q1',
          cardId: 'china-yellow-roofs',
          type: 'multiple-choice',
          promptAge8: 'Why do almost all the roofs in the Forbidden City have yellow tiles?',
          promptAge5: 'Why are the palace roofs yellow?',
          options: [
            { id: 'a', labelAge8: 'Yellow paint was the cheapest', labelAge5: 'Yellow paint was cheap', emoji: '🪣' },
            { id: 'b', labelAge8: 'Yellow was the emperor’s special color', labelAge5: 'Yellow was the emperor’s color', emoji: '👑' },
            { id: 'c', labelAge8: 'To look like bananas', labelAge5: 'To look like bananas', emoji: '🍌' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Yellow was the emperor’s color, so the palace roofs shine golden yellow.',
          explanationAge5: 'Yes! Yellow was just for the emperor!',
        },
        {
          id: 'cn5-q2',
          cardId: 'china-forbidden-500',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Emperors lived in the Forbidden City for almost 500 years.',
          promptAge5: 'Fact or Fib: Emperors lived in the palace for a very, very long time.',
          correctBool: true,
          explanationAge8: 'Fact! Twenty-four emperors lived there, from 1420 until 1912. Today it is the Palace Museum.',
          explanationAge5: 'Fact! Many emperors lived there for hundreds of years!',
        },
        {
          id: 'cn5-q3',
          cardId: 'china-day5-match',
          type: 'match',
          promptAge8: 'Match each palace clue to what it means!',
          promptAge5: 'Match each palace clue!',
          matchPairs: [
            {
              id: 'p1',
              leftEmoji: '🏯',
              leftAge8: 'Forbidden City',
              leftAge5: 'Forbidden City',
              rightAge8: 'Huge palace in Beijing finished in 1420',
              rightAge5: 'The emperor’s giant palace',
            },
            {
              id: 'p2',
              leftEmoji: '🏛️',
              leftAge8: 'Palace Museum',
              leftAge5: 'Museum',
              rightAge8: 'What the palace became in 1925',
              rightAge5: 'Where everyone can visit now',
            },
            {
              id: 'p3',
              leftEmoji: '🧒',
              leftAge8: 'Puyi',
              leftAge5: 'Puyi',
              rightAge8: 'The last emperor, a six-year-old in 1912',
              rightAge5: 'The last emperor, a little boy',
            },
          ],
          explanationAge8: 'Great matching! One last challenge: put China’s story in order!',
          explanationAge5: 'Great job! One more puzzle to go!',
        },
        {
          id: 'cn5-q4',
          cardId: 'china-timeline',
          type: 'order',
          promptAge8: 'Put these events from Ancient China in order from OLDEST to NEWEST!',
          promptAge5: 'Put China’s story in order from first to last!',
          orderItems: [
            { id: 'co1', labelAge8: 'Qin Shi Huang unites China (221 BCE)', labelAge5: 'The First Emperor joins the lands', emoji: '👑' },
            { id: 'co2', labelAge8: 'Zhang Qian travels west (138 BCE)', labelAge5: 'Zhang Qian goes west', emoji: '🐫' },
            { id: 'co3', labelAge8: 'The Diamond Sutra is printed (868 CE)', labelAge5: 'An old book is printed', emoji: '📖' },
            { id: 'co4', labelAge8: 'The Forbidden City is finished (1420 CE)', labelAge5: 'The golden palace is built', emoji: '🏯' },
          ],
          explanationAge8:
            'Amazing! From the First Emperor to the Forbidden City is about 1,640 years of history. You finished all 5 days of Ancient China!',
          explanationAge5: 'Hooray! You finished your trip to Ancient China!',
        },
      ],
    },
  ],
};
