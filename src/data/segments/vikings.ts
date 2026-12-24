import type { HistorySegment } from '../../types/history';

export const vikingsSegment: HistorySegment = {
  id: 'vikings',
  title: 'Vikings & Dragon Longships',
  era: '793 – 1066 CE',
  yearsAgoLabel: 'About 1,000 to 1,200 years ago',
  regionLabel: 'Scandinavia • North Atlantic • Vinland',
  subtitle: 'Longships, Longhouses, Runes & Voyages to Vinland',
  emoji: '⛵',
  themeColor: '#1e3a5f',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #0c2340 0%, #1e3a5f 50%, #2f7f8f 100%)',
  heroIllustrationId: 'vikings-longship',
  descriptionAge8:
    'Sail back to the Viking Age! Climb aboard a real-style longship, help out on a busy longhouse farm, write your name in runes, follow Leif Erikson across the ocean to North America, and weigh silver coins at a trading town.',
  descriptionAge5:
    'Hop aboard a dragon-headed ship! Feed the sheep on a Viking farm, draw secret rune letters, sail to a faraway land, and shop for shiny amber beads!',
  missions: [
    // ================= DAY 1: LONGSHIPS =================
    {
      id: 'vikings-day-1',
      dayNumber: 1,
      title: 'Dragon-Headed Longships',
      subtitle: 'Overlapping planks, oars, and one big wool sail',
      estimatedMinutes: 8,
      badgeEmoji: '⛵',
      badgeName: 'Longship Sailor',
      locationLabel: 'Fjords of Norway',
      yearLabel: 'c. 800 – 900 CE',
      slides: [
        {
          id: 'vk1-s1',
          title: 'A Ship Built for Sea and River',
          illustrationId: 'vikings-longship',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-sail',
              x: 50,
              y: 30,
              emoji: '🟥',
              label: 'The Big Square Sail',
              detailAge8:
                'The sail was one big square of woven wool. Making the cloth for one sail took a very long time, so sails were precious!',
              detailAge5: 'The big sail was made of sheep’s wool! The wind pushed on it to make the ship go.',
            },
            {
              id: 'hs-prow',
              x: 22,
              y: 34,
              emoji: '🐉',
              label: 'The Carved Prow',
              detailAge8:
                'The front of a ship is called the prow. Some Viking ships had carved animal heads or swirls up front. The Oseberg ship has a tall curly prow.',
              detailAge5: 'The front of the ship curled up high, and some had carved animal heads!',
            },
          ],
          vocab: {
            term: 'Longship',
            pronunciation: 'LONG-ship',
            meaningAge8: 'A long, narrow wooden Viking ship that could be rowed with oars or pushed by the wind with one square sail.',
            meaningAge5: 'A long skinny Viking boat with oars and a big sail!',
          },
          textAge8:
            'The Vikings lived in Scandinavia. Today that is Norway, Sweden, and Denmark. They were great boat builders. A longship was long and thin. It had oars for rowing and one big sail. It could cross the sea and go up rivers too!',
          textAge5:
            'Vikings built long, skinny wooden ships. They could row with oars or let the wind fill the big sail!',
          funFact: 'Tap the big sail and the curly front of the ship above to explore!',
        },
        {
          id: 'vk1-s2',
          title: 'Overlapping Planks',
          illustrationId: 'vikings-longship',
          cameraFocus: 'center-zoom',
          widgetId: 'vikings-longship-parts',
          textAge8:
            'Builders split oak logs into long planks. Each plank overlapped the one below it, like shingles on a roof. This is called clinker building. Iron rivets held the planks tight. The hull could bend a bit in big waves, so it did not crack.',
          textAge5:
            'The wooden boards on the ship overlapped like stairs. That made the ship strong and a little bendy in the waves!',
        },
        {
          id: 'vk1-s3',
          title: 'Sailing Up Rivers and Onto Beaches',
          illustrationId: 'vikings-longship',
          cameraFocus: 'bottom',
          textAge8:
            'A longship did not sit deep in the water. This is called a shallow draft. It let Vikings row far up rivers. They could also pull the ship right up onto a sandy beach. No dock was needed!',
          textAge5:
            'The ship floated high on the water, so it could slide right up onto a sandy beach!',
        },
        {
          id: 'vk1-s4',
          title: 'Real Ships Found in the Ground',
          illustrationId: 'vikings-longship',
          cameraFocus: 'left',
          textAge8:
            'Some Vikings were buried in ships under big mounds of earth. The clay kept the wood safe for over 1,000 years. The Oseberg ship was found in 1904. The Gokstad ship was found in 1880. Both are now in Oslo, Norway.',
          textAge5:
            'People dug up two real Viking ships from big dirt hills. You can still see them in Norway today!',
        },
      ],
      questions: [
        {
          id: 'vk1-q1',
          cardId: 'vikings-clinker-built',
          type: 'multiple-choice',
          promptAge8: 'How were the wooden planks on a Viking longship put together?',
          promptAge5: 'How did the boards on a Viking ship fit together?',
          hintAge8: 'Think about shingles on a roof.',
          hintAge5: 'Like stairs, one on top of the next!',
          options: [
            { id: 'a', labelAge8: 'Glued side by side with tree sap', labelAge5: 'Stuck with sticky sap', emoji: '🍯' },
            { id: 'b', labelAge8: 'Each plank overlapped the one below, held with iron rivets', labelAge5: 'Each board overlapped the next one', emoji: '🪵' },
            { id: 'c', labelAge8: 'Tied together with grass ropes only', labelAge5: 'Tied with grass', emoji: '🌾' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Overlapping planks is called clinker building. Iron rivets held them together.',
          explanationAge5: 'Yes! The boards overlapped to make the ship strong!',
        },
        {
          id: 'vk1-q2',
          cardId: 'vikings-shallow-draft',
          type: 'true-false',
          promptAge8: 'Fact or Fib: A longship sat so shallow in the water that Vikings could row it up rivers and pull it onto beaches.',
          promptAge5: 'Fact or Fib: Viking ships could slide right up onto a sandy beach.',
          correctBool: true,
          explanationAge8: 'Fact! A shallow draft let longships go where big deep ships could not.',
          explanationAge5: 'Fact! No dock needed. Just slide up onto the sand!',
        },
        {
          id: 'vk1-q3',
          cardId: 'vikings-ship-finds',
          type: 'multiple-choice',
          promptAge8: 'Where can you see the real Oseberg and Gokstad Viking ships today?',
          promptAge5: 'Which country keeps two real Viking ships?',
          options: [
            { id: 'a', labelAge8: 'In Oslo, Norway', labelAge5: 'Norway', emoji: '🇳🇴' },
            { id: 'b', labelAge8: 'At the bottom of the Pacific Ocean', labelAge5: 'Under the ocean', emoji: '🌊' },
            { id: 'c', labelAge8: 'On top of a mountain in Peru', labelAge5: 'On a tall mountain', emoji: '⛰️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Both ships were dug out of burial mounds in Norway and taken to Oslo.',
          explanationAge5: 'Yes! The ships are in Norway!',
        },
        {
          id: 'vk1-q4',
          cardId: 'vikings-day1-match',
          type: 'match',
          promptAge8: 'Match each longship part to its job!',
          promptAge5: 'Match each ship part!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '⛵',
              leftAge8: 'Square wool sail',
              leftAge5: 'Big sail',
              rightAge8: 'Caught the wind to push the ship',
              rightAge5: 'Catches the wind',
            },
            {
              id: 'm2',
              leftEmoji: '🚣',
              leftAge8: 'Oars',
              leftAge5: 'Oars',
              rightAge8: 'Let the crew row when there was no wind',
              rightAge5: 'For rowing',
            },
            {
              id: 'm3',
              leftEmoji: '🧭',
              leftAge8: 'Steering oar',
              leftAge5: 'Steering paddle',
              rightAge8: 'A big paddle at the back right side that turned the ship',
              rightAge5: 'Turns the ship',
            },
          ],
          explanationAge8: 'Longship Sailor badge earned! Next, visit a Viking farm.',
          explanationAge5: 'Ahoy! You earned your Longship Sailor badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '➡️',
          title: 'Why Is It Called Starboard?',
          detailAge8:
            'Viking ships steered with a big oar on the right side at the back. The old word for steering board gave us starboard. It is the sailor word for the right side of a ship.',
          detailAge5: 'Sailors call the right side of a ship starboard. That word comes from the Viking steering oar!',
        },
        {
          emoji: '🚣',
          title: '32 Oars on the Gokstad Ship',
          detailAge8:
            'The Gokstad ship is about 24 meters (78 feet) long. It has 16 oar holes on each side, so 32 people could row at once.',
          detailAge5: 'One real Viking ship had room for 32 rowers!',
        },
        {
          emoji: '🌳',
          title: 'Tree Rings Tell the Date',
          detailAge8:
            'Scientists count tree rings in the wood to find dates. They found that the Oseberg ship was buried in the year 834.',
          detailAge5: 'Scientists counted rings in the wood to learn how old the ship is!',
        },
      ],
    },
    // ================= DAY 2: FARM LIFE =================
    {
      id: 'vikings-day-2',
      dayNumber: 2,
      title: 'Life on a Viking Farm',
      subtitle: 'Longhouses, sheep, fishing, and helping out',
      estimatedMinutes: 9,
      badgeEmoji: '🐑',
      badgeName: 'Farm Helper',
      locationLabel: 'A Farm in Scandinavia',
      yearLabel: 'c. 900 CE',
      slides: [
        {
          id: 'vk2-s1',
          title: 'Welcome to the Longhouse',
          illustrationId: 'vikings-village',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-roof',
              x: 50,
              y: 34,
              emoji: '🏠',
              label: 'Grass Roof and Smoke Hole',
              detailAge8:
                'Many longhouse roofs were covered with turf or straw. There was no chimney. Smoke from the fire drifted out through a hole in the roof.',
              detailAge5: 'Some roofs had grass growing on top! Smoke puffed out a hole in the roof.',
            },
            {
              id: 'hs-sheep',
              x: 18,
              y: 73,
              emoji: '🐑',
              label: 'Sheep and Chores',
              detailAge8:
                'Sheep gave wool for clothes and sails. Kids helped feed animals, gather eggs, and carry water.',
              detailAge5: 'Kids helped feed the sheep and find the chicken eggs!',
            },
          ],
          vocab: {
            term: 'Longhouse',
            pronunciation: 'LONG-house',
            meaningAge8: 'A long Viking home with one big room, a fire in the middle, and benches along the walls for sitting and sleeping.',
            meaningAge5: 'A long Viking house where the whole family lived together!',
          },
          textAge8:
            'Most Vikings were not sailors all the time. They were farmers! A whole family lived in one long house. A fire burned in the middle of the floor. It kept everyone warm and cooked the food. People slept on wide benches by the walls.',
          textAge5:
            'Most Vikings were farmers! The family lived in one long house with a cozy fire right in the middle.',
          funFact: 'Tap the grassy roof and the sheep above to explore!',
        },
        {
          id: 'vk2-s2',
          title: 'A Day of Farm Work',
          illustrationId: 'vikings-village',
          cameraFocus: 'left',
          widgetId: 'vikings-longhouse-life',
          textAge8:
            'Farm days were busy. People grew barley, oats, and rye. They kept cows, sheep, goats, and pigs. Near the sea, they caught lots of fish. Kids helped too. They fed animals, fetched water, and herded sheep.',
          textAge5:
            'Everyone helped on the farm! Kids fed the animals, carried water, and watched the sheep.',
        },
        {
          id: 'vk2-s3',
          title: 'Who Ran the Farm?',
          illustrationId: 'vikings-village',
          cameraFocus: 'right',
          textAge8:
            'Viking women had big jobs. They cooked, cared for kids, and spun wool into cloth. When men sailed away, women ran the whole farm. Some women were buried with keys. Experts think keys could show a woman who was in charge of the home.',
          textAge5:
            'Viking moms and grandmas were in charge of the farm when others sailed away. Some even carried the house keys!',
        },
        {
          id: 'vk2-s4',
          title: 'Myth Buster: No Horns!',
          illustrationId: 'vikings-village',
          cameraFocus: 'center-zoom',
          textAge8:
            'Do you picture Vikings in helmets with horns? That is a myth! It came from art and plays in the 1800s. A real Viking helmet found in Norway is round. It has a guard for the eyes and nose. It has no horns at all.',
          textAge5:
            'Surprise! Real Viking helmets did not have horns. That idea came from pictures made much later!',
        },
      ],
      questions: [
        {
          id: 'vk2-q1',
          cardId: 'vikings-most-were-farmers',
          type: 'multiple-choice',
          promptAge8: 'What did most Vikings do for most of their lives?',
          promptAge5: 'What job did most Vikings have?',
          options: [
            { id: 'a', labelAge8: 'They lived in castles as kings', labelAge5: 'Kings in castles', emoji: '🏰' },
            { id: 'b', labelAge8: 'They sailed nonstop and never came home', labelAge5: 'Sailed all the time', emoji: '⛵' },
            { id: 'c', labelAge8: 'They farmed, fished, and raised animals', labelAge5: 'Farmers', emoji: '🌾' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Most Vikings were farmers who also fished and kept animals.',
          explanationAge5: 'Yes! Most Vikings were farmers!',
        },
        {
          id: 'vk2-q2',
          cardId: 'vikings-no-horns',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Real Viking helmets had big horns sticking out of the sides.',
          promptAge5: 'Fact or Fib: Viking helmets had horns.',
          hintAge8: 'Think about the real helmet found in Norway.',
          hintAge5: 'Remember the myth buster!',
          correctBool: false,
          explanationAge8: 'Fib! Horned helmets came from art and opera costumes in the 1800s. Real helmets were round.',
          explanationAge5: 'Fib! Real Viking helmets were round with no horns!',
        },
        {
          id: 'vk2-q3',
          cardId: 'vikings-women-run-farm',
          type: 'true-false',
          promptAge8: 'Fact or Fib: When men sailed away, Viking women ran the farm and the household.',
          promptAge5: 'Fact or Fib: Viking women were in charge of the farm when others sailed away.',
          correctBool: true,
          explanationAge8: 'Fact! Women made sure the harvest was brought in and the family had food.',
          explanationAge5: 'Fact! They kept the whole farm going!',
        },
        {
          id: 'vk2-q4',
          cardId: 'vikings-day2-match',
          type: 'match',
          promptAge8: 'Match each part of farm life to what it was for!',
          promptAge5: 'Match each farm thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🔥',
              leftAge8: 'Fire in the middle of the floor',
              leftAge5: 'Middle fire',
              rightAge8: 'Kept the house warm and cooked food',
              rightAge5: 'Warm and cooking',
            },
            {
              id: 'm2',
              leftEmoji: '🐑',
              leftAge8: 'Sheep',
              leftAge5: 'Sheep',
              rightAge8: 'Gave wool for clothes and sails',
              rightAge5: 'Wool for clothes',
            },
            {
              id: 'm3',
              leftEmoji: '🗝️',
              leftAge8: 'Keys',
              leftAge5: 'Keys',
              rightAge8: 'May have shown a woman in charge of the home',
              rightAge5: 'The boss of the house',
            },
          ],
          explanationAge8: 'Farm Helper badge earned! Next, learn to write in runes.',
          explanationAge5: 'Baa! You earned your Farm Helper badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '⛑️',
          title: 'Only One Whole Viking Helmet',
          detailAge8:
            'The Gjermundbu helmet was found on a farm in Norway in 1943. It is the only nearly complete Viking helmet ever found. It is made of iron and has no horns.',
          detailAge5: 'Only one whole Viking helmet has been found. It is round and has no horns!',
        },
        {
          emoji: '🧶',
          title: 'Wool, Wool, Wool',
          detailAge8:
            'Women spent many hours spinning wool into yarn and weaving cloth. They made clothes, blankets, and even huge ship sails.',
          detailAge5: 'Women spun fluffy sheep wool into yarn and wove it into clothes!',
        },
        {
          emoji: '🛶',
          title: 'Toys for Viking Kids',
          detailAge8:
            'Archaeologists have found small wooden toy boats and toy animals from the Viking Age. Kids worked hard, but they played too!',
          detailAge5: 'Viking kids played with little wooden boats and toy animals!',
        },
      ],
    },
    // ================= DAY 3: RUNES, SAGAS & GODS =================
    {
      id: 'vikings-day-3',
      dayNumber: 3,
      title: 'Runes, Sagas & Norse Gods',
      subtitle: 'Stick-shaped letters, long stories, and the days of the week',
      estimatedMinutes: 9,
      badgeEmoji: '📜',
      badgeName: 'Rune Reader',
      locationLabel: 'Jelling, Denmark',
      yearLabel: 'c. 965 CE',
      slides: [
        {
          id: 'vk3-s1',
          title: 'Letters Made of Straight Lines',
          illustrationId: 'vikings-runes',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-stone',
              x: 48,
              y: 44,
              emoji: '🪨',
              label: 'A Runestone',
              detailAge8:
                'A runestone is a big stone with runes carved on it. Many say who put up the stone and who it remembers. There are about 3,000 runestones in Scandinavia.',
              detailAge5: 'This big rock has rune letters carved into it, like a giant stone note!',
            },
            {
              id: 'hs-skald',
              x: 80,
              y: 66,
              emoji: '🎶',
              label: 'The Storyteller',
              detailAge8:
                'A skald was a poet. Skalds made up poems about kings and brave deeds. People listened by the fire on long winter nights.',
              detailAge5: 'A storyteller shared poems and tales by the warm fire!',
            },
          ],
          vocab: {
            term: 'Rune',
            pronunciation: 'ROON',
            meaningAge8: 'A letter in the old alphabet used by the Vikings and other early peoples of northern Europe.',
            meaningAge5: 'A Viking letter made of straight lines!',
          },
          textAge8:
            'Vikings wrote with letters called runes. Runes are made of straight lines. Straight lines are easy to carve into wood or stone. The Viking rune alphabet had only 16 letters. It is called the younger futhark, after its first six sounds.',
          textAge5:
            'Vikings wrote with runes! Each rune is made of straight lines, so it is easy to carve into wood or stone.',
          funFact: 'Tap the carved stone and the storyteller above to explore!',
        },
        {
          id: 'vk3-s2',
          title: 'Write Like a Viking',
          illustrationId: 'vikings-runes',
          cameraFocus: 'center-zoom',
          widgetId: 'vikings-rune-writer',
          textAge8:
            'With only 16 runes, one rune often stood for more than one sound. The rune for U could also mean O. Carvers often put dots or small marks between words. Tap a rune to hear its sound!',
          textAge5:
            'Each rune makes a sound, just like our letters. Tap a rune to learn its sound!',
        },
        {
          id: 'vk3-s3',
          title: 'The Jelling Stones',
          illustrationId: 'vikings-runes',
          cameraFocus: 'left',
          textAge8:
            'In Jelling, Denmark, stand two famous runestones. King Gorm put up the small one for his wife, Thyra. Their son, King Harald Bluetooth, put up the big one. It says Harald made the Danes Christian. The stones are a World Heritage Site.',
          textAge5:
            'In Denmark, two kings carved giant stones to tell about their family. People still visit them today!',
        },
        {
          id: 'vk3-s4',
          title: 'Sagas, Gods, and the Days of the Week',
          illustrationId: 'vikings-runes',
          cameraFocus: 'right',
          textAge8:
            'Long stories called sagas were written down in Iceland in the 1200s. Vikings told tales of gods like Odin, Thor, and Frigg. Some of our days still have their names! Thursday is Thor’s day. Wednesday is Woden’s day. Woden is another name for Odin.',
          textAge5:
            'Thursday is named after Thor, a Viking god of thunder in old stories! Friday is named after Frigg.',
        },
      ],
      questions: [
        {
          id: 'vk3-q1',
          cardId: 'vikings-16-runes',
          type: 'multiple-choice',
          promptAge8: 'How many runes were in the Viking Age rune alphabet, the younger futhark?',
          promptAge5: 'How many rune letters did Vikings use?',
          options: [
            { id: 'a', labelAge8: '16 runes', labelAge5: '16', emoji: '🔤' },
            { id: 'b', labelAge8: '100 runes', labelAge5: '100', emoji: '💯' },
            { id: 'c', labelAge8: '3 runes', labelAge5: '3', emoji: '3️⃣' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The younger futhark had just 16 runes, fewer than our 26 letters.',
          explanationAge5: 'Yes! Just 16 rune letters!',
        },
        {
          id: 'vk3-q2',
          cardId: 'vikings-thursday-thor',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Thursday is named after Thor, the Norse god of thunder.',
          promptAge5: 'Fact or Fib: Thursday is named after Thor.',
          correctBool: true,
          explanationAge8: 'Fact! Thursday means Thor’s day. Tuesday, Wednesday, and Friday also come from Norse and old Germanic gods.',
          explanationAge5: 'Fact! Thursday is Thor’s day!',
        },
        {
          id: 'vk3-q3',
          cardId: 'vikings-why-straight-lines',
          type: 'multiple-choice',
          promptAge8: 'Why were runes made mostly of straight lines?',
          promptAge5: 'Why are runes made of straight lines?',
          hintAge8: 'Think about carving with a knife.',
          hintAge5: 'Try carving a circle into wood. Hard!',
          options: [
            { id: 'a', labelAge8: 'Because Vikings did not like circles', labelAge5: 'Circles were silly', emoji: '⭕' },
            { id: 'b', labelAge8: 'Straight lines are easy to carve into wood and stone', labelAge5: 'Easy to carve!', emoji: '🪓' },
            { id: 'c', labelAge8: 'They were drawn with a ruler on paper', labelAge5: 'Drawn on paper', emoji: '📏' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Straight cuts are easy to make in wood and stone. Curves are much harder.',
          explanationAge5: 'Yes! Straight lines are easy to carve!',
        },
        {
          id: 'vk3-q4',
          cardId: 'vikings-day3-match',
          type: 'match',
          promptAge8: 'Match each day of the week to the Norse god it is named for!',
          promptAge5: 'Match each day to its god!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '⚡',
              leftAge8: 'Thursday',
              leftAge5: 'Thursday',
              rightAge8: 'Thor, god of thunder',
              rightAge5: 'Thor',
            },
            {
              id: 'm2',
              leftEmoji: '🦉',
              leftAge8: 'Wednesday',
              leftAge5: 'Wednesday',
              rightAge8: 'Woden, also called Odin',
              rightAge5: 'Odin',
            },
            {
              id: 'm3',
              leftEmoji: '🌸',
              leftAge8: 'Friday',
              leftAge5: 'Friday',
              rightAge8: 'Frigg, wife of Odin in the stories',
              rightAge5: 'Frigg',
            },
          ],
          explanationAge8: 'Rune Reader badge earned! Next, sail west across the ocean.',
          explanationAge5: 'Hooray! You earned your Rune Reader badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📶',
          title: 'Bluetooth Is Named After a Viking King',
          detailAge8:
            'The wireless Bluetooth on phones is named after King Harald Bluetooth. Its logo mixes the runes for H and B, his first letters.',
          detailAge5: 'Bluetooth on phones is named after a Viking king, Harald Bluetooth!',
        },
        {
          emoji: '⚔️',
          title: 'Tuesday Comes From Tyr',
          detailAge8:
            'Tuesday is named for Tiw, the old English name for the Norse god Tyr. In the stories he was a brave god linked with war and fair rules.',
          detailAge5: 'Tuesday is named after Tyr, a brave god from Viking stories!',
        },
        {
          emoji: '📜',
          title: 'Stories Written Down Later',
          detailAge8:
            'Vikings did not write books. Their stories were told out loud for years. Later, writers in Iceland wrote many down as sagas in the 1200s and 1300s.',
          detailAge5: 'Viking stories were told out loud, then written in books much later!',
        },
      ],
    },
    // ================= DAY 4: EXPLORERS =================
    {
      id: 'vikings-day-4',
      dayNumber: 4,
      title: 'Explorers of the North Atlantic',
      subtitle: 'Iceland, Greenland, and Vinland',
      estimatedMinutes: 9,
      badgeEmoji: '🧭',
      badgeName: 'Vinland Voyager',
      locationLabel: 'L’Anse aux Meadows, Newfoundland, Canada',
      yearLabel: 'c. 1000 – 1021 CE',
      slides: [
        {
          id: 'vk4-s1',
          title: 'Sailing West',
          illustrationId: 'vikings-explorers',
          cameraFocus: 'wide',
          simId: 'vikings-sail-west',
          hotspots: [
            {
              id: 'hs-houses',
              x: 70,
              y: 52,
              emoji: '🏡',
              label: 'Sod Houses',
              detailAge8:
                'At L’Anse aux Meadows, the Norse built houses with thick walls of sod. Sod is grass and dirt cut into blocks. Archaeologists found the remains of eight buildings.',
              detailAge5: 'The houses had walls made of grassy dirt blocks to keep everyone warm!',
            },
            {
              id: 'hs-ship',
              x: 30,
              y: 62,
              emoji: '⛵',
              label: 'An Ocean-Going Ship',
              detailAge8:
                'For long ocean trips, Norse sailors used wide, deep cargo ships. They had room for people, animals, and supplies.',
              detailAge5: 'This sturdy ship carried people, animals, and food across the big ocean!',
            },
          ],
          vocab: {
            term: 'Explorer',
            pronunciation: 'ex-PLOR-er',
            meaningAge8: 'A person who travels to places they have never seen to find out what is there.',
            meaningAge5: 'Someone who goes to new places to see what is there!',
          },
          textAge8:
            'Vikings did not only stay close to home. They sailed west across the cold North Atlantic Ocean. Around the year 870, people from Norway began to settle Iceland. Families brought sheep, cows, and horses on their ships.',
          textAge5:
            'Vikings sailed across a big cold ocean to find new places to live, like Iceland!',
          funFact: 'Tap the grassy houses and the sturdy ship above to explore!',
        },
        {
          id: 'vk4-s2',
          title: 'Hop Across the Ocean',
          illustrationId: 'vikings-explorers',
          cameraFocus: 'top',
          widgetId: 'vikings-voyage-map',
          textAge8:
            'A man named Erik the Red had to leave Iceland. He sailed west to explore a huge land. He named it Greenland. The old stories say he picked that name so people would want to come. Around 985, settlers sailed there with him.',
          textAge5:
            'Erik the Red explored a big new land and named it Greenland. Tap each stop to follow the trip!',
        },
        {
          id: 'vk4-s3',
          title: 'Leif Erikson Reaches Vinland',
          illustrationId: 'vikings-explorers',
          cameraFocus: 'left',
          textAge8:
            'Erik had a son named Leif Erikson. Around the year 1000, Leif sailed even farther west. He reached North America! The sagas call one place he found Vinland. That was nearly 500 years before Columbus.',
          textAge5:
            'Leif Erikson sailed all the way to North America about 1,000 years ago!',
        },
        {
          id: 'vk4-s4',
          title: 'Proof in the Tree Rings',
          illustrationId: 'vikings-explorers',
          cameraFocus: 'right',
          textAge8:
            'In 1960, explorers found old Norse ruins in Newfoundland, Canada. The place is called L’Anse aux Meadows. In 2021, scientists studied tree rings in wood cut there. They found the trees were cut in the year 1021!',
          textAge5:
            'Scientists found wood the Vikings cut in Canada. Tree rings showed it was cut 1,000 years ago!',
        },
      ],
      questions: [
        {
          id: 'vk4-q1',
          cardId: 'vikings-leif-north-america',
          type: 'multiple-choice',
          promptAge8: 'Who led a Norse voyage to North America around the year 1000?',
          promptAge5: 'Who sailed to North America about 1,000 years ago?',
          options: [
            { id: 'a', labelAge8: 'Christopher Columbus', labelAge5: 'Columbus', emoji: '🚢' },
            { id: 'b', labelAge8: 'King Harald Bluetooth', labelAge5: 'King Harald', emoji: '👑' },
            { id: 'c', labelAge8: 'Leif Erikson', labelAge5: 'Leif Erikson', emoji: '🧭' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Leif Erikson reached North America nearly 500 years before Columbus.',
          explanationAge5: 'Yes! Leif Erikson!',
        },
        {
          id: 'vk4-q2',
          cardId: 'vikings-greenland-name',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The sagas say Erik the Red chose the name Greenland so people would want to move there.',
          promptAge5: 'Fact or Fib: Erik the Red picked a nice name so people would want to move to Greenland.',
          correctBool: true,
          explanationAge8: 'Fact! The old stories say a good name would bring more settlers.',
          explanationAge5: 'Fact! A nice name helped bring more people!',
        },
        {
          id: 'vk4-q3',
          cardId: 'vikings-1021-tree-rings',
          type: 'multiple-choice',
          promptAge8: 'How did scientists learn that the Norse cut wood at L’Anse aux Meadows in the year 1021?',
          promptAge5: 'How did scientists find out when the Vikings cut wood in Canada?',
          options: [
            { id: 'a', labelAge8: 'They found a calendar carved on a wall', labelAge5: 'A calendar on a wall', emoji: '📅' },
            { id: 'b', labelAge8: 'They studied the tree rings in the wood', labelAge5: 'They looked at tree rings', emoji: '🌳' },
            { id: 'c', labelAge8: 'A parrot told them', labelAge5: 'A parrot told them', emoji: '🦜' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! A sun storm in 993 left a mark in tree rings. Scientists counted rings from that mark to find 1021.',
          explanationAge5: 'Yes! Tree rings are like a wooden calendar!',
        },
        {
          id: 'vk4-q4',
          cardId: 'vikings-day4-match',
          type: 'match',
          promptAge8: 'Match each place to what happened there!',
          promptAge5: 'Match each place!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🌋',
              leftAge8: 'Iceland',
              leftAge5: 'Iceland',
              rightAge8: 'Settled by Norse families starting around 870',
              rightAge5: 'Families moved there first',
            },
            {
              id: 'm2',
              leftEmoji: '🧊',
              leftAge8: 'Greenland',
              leftAge5: 'Greenland',
              rightAge8: 'Named and settled by Erik the Red',
              rightAge5: 'Erik the Red’s land',
            },
            {
              id: 'm3',
              leftEmoji: '🍁',
              leftAge8: 'L’Anse aux Meadows',
              leftAge5: 'Canada camp',
              rightAge8: 'Norse camp in Newfoundland, Canada',
              rightAge5: 'Viking houses in North America',
            },
          ],
          explanationAge8: 'Vinland Voyager badge earned! Next, visit a busy trading town.',
          explanationAge5: 'Land ho! You earned your Vinland Voyager badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌰',
          title: 'A Clue From Butternuts',
          detailAge8:
            'Butternuts were found at L’Anse aux Meadows. Butternut trees do not grow that far north. So the Norse must have sailed farther south to find them.',
          detailAge5: 'Vikings left nuts in Canada that only grow farther south. They must have explored more!',
        },
        {
          emoji: '🏛️',
          title: 'A World Heritage Site',
          detailAge8:
            'L’Anse aux Meadows became a UNESCO World Heritage Site in 1978. It is the only confirmed Norse site in North America. You can visit rebuilt sod houses there today.',
          detailAge5: 'You can visit the Viking houses in Canada today!',
        },
        {
          emoji: '☀️',
          title: 'A Sun Storm Helped Date It',
          detailAge8:
            'A big storm on the Sun in the year 993 left a mark in tree rings all over the world. Scientists counted 28 rings after that mark to reach the bark. That gave 1021.',
          detailAge5: 'A storm on the Sun left a mark in the trees that helped scientists count years!',
        },
      ],
    },
    // ================= DAY 5: TRADERS & THE END =================
    {
      id: 'vikings-day-5',
      dayNumber: 5,
      title: 'Traders and the End of the Viking Age',
      subtitle: 'Market towns, silver coins, and far-off cities',
      estimatedMinutes: 10,
      badgeEmoji: '🪙',
      badgeName: 'Silver Trader',
      locationLabel: 'Birka • Hedeby • Dublin • York',
      yearLabel: '793 – 1066 CE',
      slides: [
        {
          id: 'vk5-s1',
          title: 'A Busy Market Town',
          illustrationId: 'vikings-traders',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-scales',
              x: 50,
              y: 58,
              emoji: '⚖️',
              label: 'Folding Scales',
              detailAge8:
                'Traders often paid by weight, not by counting coins. They weighed silver on small folding scales. Sometimes they cut silver into bits to get the right amount.',
              detailAge5: 'Traders put silver on a tiny scale to see how much it weighed!',
            },
            {
              id: 'hs-amber',
              x: 22,
              y: 60,
              emoji: '🟠',
              label: 'Amber and Furs',
              detailAge8:
                'Amber is old tree sap that turned hard and golden. It washes up on Baltic Sea beaches. Vikings traded amber beads and warm furs.',
              detailAge5: 'Shiny golden amber beads and soft furs were for sale!',
            },
          ],
          vocab: {
            term: 'Trade',
            pronunciation: 'TRAYD',
            meaningAge8: 'To swap goods with someone, or to buy and sell things.',
            meaningAge5: 'Swapping things with someone else!',
          },
          textAge8:
            'Many Vikings were traders. They sailed to busy market towns. Birka was in Sweden. Hedeby is now in Germany. Vikings also started Dublin and ruled York, which they called Jorvik. People swapped furs, amber, walrus tusks, and wool cloth.',
          textAge5:
            'Many Vikings were traders! They swapped soft furs and shiny amber at busy markets by the sea.',
          funFact: 'Tap the silver scales and the amber beads above to explore!',
        },
        {
          id: 'vk5-s2',
          title: 'Silver From Far Away',
          illustrationId: 'vikings-traders',
          cameraFocus: 'center-zoom',
          widgetId: 'vikings-trade-goods',
          textAge8:
            'Some Vikings sailed east on long rivers. They traded with merchants from Arab lands. They came home with silver coins called dirhams. Over 80,000 of these coins have been found on one Swedish island, Gotland!',
          textAge5:
            'Vikings traded for shiny silver coins from faraway lands. People still dig them up today!',
        },
        {
          id: 'vk5-s3',
          title: 'Guards for an Emperor',
          illustrationId: 'vikings-traders',
          cameraFocus: 'right',
          textAge8:
            'Some Norse travelers reached the great city of Constantinople. Today it is Istanbul. The emperor there picked Norse men to be his guards. They were called the Varangian Guard. One of them may have carved runes in a big church there!',
          textAge5:
            'Some Vikings traveled all the way to a giant city and became guards for an emperor!',
        },
        {
          id: 'vk5-s4',
          title: 'Raids and the End of an Age',
          illustrationId: 'vikings-traders',
          cameraFocus: 'bottom',
          textAge8:
            'Some Vikings also went raiding. In 793, raiders took treasure from a church on Lindisfarne, an island in England. Many people date the start of the Viking Age from then. In 1066, a Norwegian king lost a battle in England. That is often called the end of the Viking Age.',
          textAge5:
            'Sometimes Vikings took things that were not theirs. But most were farmers and traders. After about 300 years, the Viking Age ended.',
        },
      ],
      questions: [
        {
          id: 'vk5-q1',
          cardId: 'vikings-dirhams',
          type: 'multiple-choice',
          promptAge8: 'What were the silver coins from Arab lands that Vikings brought home?',
          promptAge5: 'What were the shiny coins from far away called?',
          options: [
            { id: 'a', labelAge8: 'Pennies', labelAge5: 'Pennies', emoji: '🟤' },
            { id: 'b', labelAge8: 'Dirhams', labelAge5: 'Dirhams', emoji: '🪙' },
            { id: 'c', labelAge8: 'Dollars', labelAge5: 'Dollars', emoji: '💵' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Dirhams came from Arab lands far to the east and south.',
          explanationAge5: 'Yes! Shiny dirhams!',
        },
        {
          id: 'vk5-q2',
          cardId: 'vikings-weigh-silver',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Viking traders often weighed silver on small scales instead of counting coins.',
          promptAge5: 'Fact or Fib: Viking traders weighed silver on tiny scales.',
          correctBool: true,
          explanationAge8: 'Fact! What mattered was how much the silver weighed. Some silver was even cut into pieces.',
          explanationAge5: 'Fact! They weighed silver to see how much it was worth!',
        },
        {
          id: 'vk5-q3',
          cardId: 'vikings-day5-match',
          type: 'match',
          promptAge8: 'Match each trade good to where it came from!',
          promptAge5: 'Match each treasure!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🟠',
              leftAge8: 'Amber',
              leftAge5: 'Amber',
              rightAge8: 'Old tree sap found on Baltic Sea beaches',
              rightAge5: 'Hard golden tree sap',
            },
            {
              id: 'm2',
              leftEmoji: '🦭',
              leftAge8: 'Walrus ivory',
              leftAge5: 'Walrus tusks',
              rightAge8: 'Tusks from walruses in the far north',
              rightAge5: 'From walruses',
            },
            {
              id: 'm3',
              leftEmoji: '🧵',
              leftAge8: 'Silk',
              leftAge5: 'Silk',
              rightAge8: 'Fine cloth that came from lands far to the east',
              rightAge5: 'Soft cloth from far away',
            },
          ],
          explanationAge8: 'Great trading! Vikings swapped goods across a huge part of the world.',
          explanationAge5: 'Nice trading!',
        },
        {
          id: 'vk5-q4',
          cardId: 'vikings-timeline-order',
          type: 'order',
          promptAge8: 'Put these Viking Age events in order, from earliest to latest!',
          promptAge5: 'Put these in order, first to last!',
          hintAge8: 'The Viking Age is often said to start in 793 and end in 1066.',
          hintAge5: 'The raid on the island came first!',
          orderItems: [
            { id: 'o1', labelAge8: '793: Raid on Lindisfarne in England', labelAge5: 'Raid on an island church', emoji: '⛪' },
            { id: 'o2', labelAge8: 'About 870: Norse families settle Iceland', labelAge5: 'Families move to Iceland', emoji: '🌋' },
            { id: 'o3', labelAge8: '1021: Norse cut wood at L’Anse aux Meadows', labelAge5: 'Vikings cut wood in Canada', emoji: '🌳' },
            { id: 'o4', labelAge8: '1066: Norwegian king loses a battle in England', labelAge5: 'The Viking Age ends', emoji: '🏁' },
          ],
          explanationAge8: 'Silver Trader badge earned! You traveled through about 300 years of Viking history.',
          explanationAge5: 'You did it! You earned your Silver Trader badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏙️',
          title: 'Jorvik Under Your Feet',
          detailAge8:
            'In Viking York, people made combs, jewelry, and metal tools. Archaeologists dug up their houses and workshops, and even old shoes!',
          detailAge5: 'People in Viking York made combs and jewelry. Diggers found their old shoes!',
        },
        {
          emoji: '🛡️',
          title: 'The Emperor’s Guard',
          detailAge8:
            'Emperor Basil II set up the Varangian Guard around the year 988. Its members swore to protect the emperor.',
          detailAge5: 'An emperor picked Viking helpers to keep him safe!',
        },
        {
          emoji: '📏',
          title: 'England Has Viking Words',
          detailAge8:
            'Vikings settled in parts of England. Some English words come from their language. Words like sky, egg, and knife have Norse roots.',
          detailAge5: 'The words sky and egg come from the Vikings!',
        },
      ],
    },
  ],
};
