import type { HistorySegment } from '../../types/history';

export const incaSegment: HistorySegment = {
  id: 'inca-empire',
  title: 'The Inca Empire & Machu Picchu',
  era: '1400s – 1500s',
  yearsAgoLabel: 'About 500 to 600 years ago',
  regionLabel: 'Andes Mountains • Peru',
  subtitle: 'Mountain Roads, Talking Knots, Thousands of Potatoes & a City in the Clouds',
  emoji: '🦙',
  themeColor: '#166534',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #14532d 0%, #15803d 55%, #f59e0b 100%)',
  heroIllustrationId: 'inca-machu-picchu',
  descriptionAge8:
    'Climb into the Andes Mountains! Visit Cusco, the Inca capital, and see stone walls built with no mortar. Pass messages with chasqui relay runners, cross a woven grass bridge, count with quipu knots, farm giant mountain steps, and explore the stone city of Machu Picchu.',
  descriptionAge5:
    'Hop up high into the mountains! Meet fluffy llamas, run with speedy messengers, tie counting knots, find purple potatoes, and peek at a stone city up in the clouds!',
  missions: [
    // ================= DAY 1 =================
    {
      id: 'inca-day-1',
      dayNumber: 1,
      title: 'The Inca and Cusco',
      subtitle: 'A mountain empire of four parts',
      estimatedMinutes: 8,
      badgeEmoji: '🏔️',
      badgeName: 'Cusco Explorer',
      locationLabel: 'Cusco, Peru',
      yearLabel: 'c. 1438 – 1471',
      slides: [
        {
          id: 'in1-s1',
          title: 'A City High in the Andes',
          illustrationId: 'inca-cusco',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-sacsayhuaman',
              x: 27,
              y: 80,
              emoji: '🧱',
              label: 'Giant Zigzag Walls',
              detailAge8:
                'These zigzag walls at Sacsayhuamán stand on a hill above Cusco. Some stones weigh more than 100 tons, yet they fit together so tightly that no mortar was needed!',
              detailAge5: 'Giant stones fit together like a puzzle, with no glue at all!',
            },
            {
              id: 'hs-coricancha',
              x: 63,
              y: 47,
              emoji: '☀️',
              label: 'Temple of the Sun',
              detailAge8:
                'The Coricancha was the most important temple in Cusco. It honored Inti, the Sun god. Spanish visitors wrote that its walls were covered with sheets of gold.',
              detailAge5: 'This special temple was for the Sun, and it sparkled with gold!',
            },
          ],
          vocab: {
            term: 'Tawantinsuyu',
            pronunciation: 'tah-wahn-tin-SOO-yoo',
            meaningAge8: 'The Inca name for their empire. In the Quechua language it means "the four parts together."',
            meaningAge5: 'The Inca name for their land. It means "four parts together"!',
          },
          textAge8:
            'High in the Andes Mountains of South America is a city called Cusco. About 600 years ago, it was the home of the Inca. In the 1400s, a ruler named Pachacuti helped their small kingdom grow. Soon it was a huge empire that ran along the mountains!',
          textAge5:
            'Way up in the tall Andes Mountains was a city named Cusco. A ruler named Pachacuti helped the Inca grow a giant mountain kingdom!',
          funFact: 'Tap the zigzag stone walls and the Sun temple above to explore!',
        },
        {
          id: 'in1-s2',
          title: 'The Four Parts Together',
          illustrationId: 'inca-cusco',
          cameraFocus: 'center-zoom',
          widgetId: 'inca-four-regions',
          textAge8:
            'The Inca called their empire Tawantinsuyu. It means "the four parts together." Four big regions met at Cusco, like slices of a pie. One part went north and one went south. The other two reached the rainforest and the ocean coast.',
          textAge5:
            'The Inca land had four big parts, like four slices of a pie. And Cusco was right in the middle!',
        },
        {
          id: 'in1-s3',
          title: 'A Language That Lives On',
          illustrationId: 'inca-cusco',
          cameraFocus: 'right',
          textAge8:
            'The Inca spoke a language called Quechua. It is still alive today! Millions of people in Peru, Bolivia, and nearby lands speak it. Some English words even come from Quechua. Llama, condor, and puma are three of them!',
          textAge5:
            'The Inca spoke Quechua, and millions of people still speak it today. The word "llama" comes from Quechua!',
        },
        {
          id: 'in1-s4',
          title: 'Stones That Fit Like a Puzzle',
          illustrationId: 'inca-cusco',
          cameraFocus: 'left',
          textAge8:
            'Inca builders were stone experts. They shaped big rocks so each one fit snugly against the next. They did not use mortar to stick them together. In some walls, not even a thin knife blade fits between the stones! Many of these walls still stand in Cusco today.',
          textAge5:
            'Inca builders shaped big rocks so they hugged each other tight. Many of their walls are still standing today!',
        },
      ],
      questions: [
        {
          id: 'in1-q1',
          cardId: 'inca-tawantinsuyu-meaning',
          type: 'multiple-choice',
          promptAge8: 'What does Tawantinsuyu, the Inca name for their empire, mean?',
          promptAge5: 'What does the Inca name for their land mean?',
          hintAge8: 'Think about the four big regions that met at Cusco.',
          hintAge5: 'Count the slices of the pie!',
          options: [
            { id: 'a', labelAge8: 'The land of ice', labelAge5: 'The land of ice', emoji: '🧊' },
            { id: 'b', labelAge8: 'The four parts together', labelAge5: 'Four parts together', emoji: '🧭' },
            { id: 'c', labelAge8: 'The river of gold', labelAge5: 'The gold river', emoji: '🏞️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Four big regions met at Cusco, so the empire was "the four parts together."',
          explanationAge5: 'Yes! Four parts together, with Cusco in the middle!',
        },
        {
          id: 'in1-q2',
          cardId: 'inca-quechua-today',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Nobody speaks Quechua, the language of the Inca, anymore.',
          promptAge5: 'Fact or Fib: Nobody speaks the Inca language anymore.',
          correctBool: false,
          explanationAge8: 'Fib! Millions of people in the Andes still speak Quechua today.',
          explanationAge5: 'Fib! Millions of people still speak it!',
        },
        {
          id: 'in1-q3',
          cardId: 'inca-stone-walls',
          type: 'multiple-choice',
          promptAge8: 'How did Inca builders make their stone walls so strong?',
          promptAge5: 'How did Inca builders make strong stone walls?',
          options: [
            { id: 'a', labelAge8: 'They glued the stones with tree sap', labelAge5: 'With sticky tree sap', emoji: '🌳' },
            { id: 'b', labelAge8: 'They nailed the stones together', labelAge5: 'With nails', emoji: '🔨' },
            { id: 'c', labelAge8: 'They shaped the stones to fit tightly, with no mortar', labelAge5: 'They shaped stones to fit like a puzzle', emoji: '🧩' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Each stone was shaped to fit snugly against its neighbors, so no mortar was needed.',
          explanationAge5: 'Yes! The stones fit together like puzzle pieces!',
        },
        {
          id: 'in1-q4',
          cardId: 'inca-day1-match',
          type: 'match',
          promptAge8: 'Match each Inca name to what it was!',
          promptAge5: 'Match each Inca word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '👑',
              leftAge8: 'Pachacuti',
              leftAge5: 'Pachacuti',
              rightAge8: 'Ruler who grew the empire in the 1400s',
              rightAge5: 'A ruler who made the kingdom grow',
            },
            {
              id: 'm2',
              leftEmoji: '🏙️',
              leftAge8: 'Cusco',
              leftAge5: 'Cusco',
              rightAge8: 'The capital city where the four parts met',
              rightAge5: 'The big city in the middle',
            },
            {
              id: 'm3',
              leftEmoji: '🗣️',
              leftAge8: 'Quechua',
              leftAge5: 'Quechua',
              rightAge8: 'The Inca language, still spoken today',
              rightAge5: 'A language people still speak',
            },
          ],
          explanationAge8: 'Cusco Explorer badge earned! Next, hit the road with the Inca runners!',
          explanationAge5: 'Hooray! You earned your Cusco Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '👑',
          title: 'The Sapa Inca',
          detailAge8:
            'The Inca emperor was called the Sapa Inca, which means "the only Inca." Pachacuti is remembered as the ninth Sapa Inca. He ruled from about 1438 to 1471.',
          detailAge5: 'The Inca king had a special name: the Sapa Inca!',
        },
        {
          emoji: '🗺️',
          title: 'The Biggest Empire in the Americas',
          detailAge8:
            'Before Europeans arrived, the Inca Empire was the largest empire in the Americas. Its lands reached into what are now six countries: Peru, Ecuador, Bolivia, Chile, Argentina, and Colombia.',
          detailAge5: 'The Inca land stretched across parts of six countries we know today!',
        },
        {
          emoji: '🦙',
          title: 'Quechua Words You Already Know',
          detailAge8:
            'Llama, condor, puma, and quinoa all came into English from Quechua through Spanish. Even the word "jerky" comes from a Quechua word for dried meat!',
          detailAge5: 'The word "llama" is a Quechua word. You already speak a little Quechua!',
        },
      ],
    },

    // ================= DAY 2 =================
    {
      id: 'inca-day-2',
      dayNumber: 2,
      title: 'Roads, Runners & Rope Bridges',
      subtitle: 'Passing messages across the Andes',
      estimatedMinutes: 9,
      badgeEmoji: '🏃',
      badgeName: 'Road Runner',
      locationLabel: 'Qhapaq Ñan, Andes Mountains',
      yearLabel: 'c. 1450 – 1530',
      slides: [
        {
          id: 'in2-s1',
          title: 'A Giant Web of Roads',
          illustrationId: 'inca-roads',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-chasqui',
              x: 42,
              y: 66,
              emoji: '🏃',
              label: 'Chasqui Runner',
              detailAge8:
                'Chasquis were relay runners. They carried spoken messages and small packages along the roads. Some may have carried a quipu, a knotted cord, to help keep numbers straight.',
              detailAge5: 'This runner carries a message to the next runner down the road!',
            },
            {
              id: 'hs-bridge',
              x: 78,
              y: 47,
              emoji: '🌉',
              label: 'Woven Grass Bridge',
              detailAge8:
                'Grass bridges like Q’eswachaka hang over deep river canyons. Every June, families from nearby villages braid new grass ropes and rebuild it.',
              detailAge5: 'This bridge is made of grass ropes! People make it new every year.',
            },
          ],
          vocab: {
            term: 'Qhapaq Ñan',
            pronunciation: 'KAH-pahk NYAHN',
            meaningAge8: 'The Quechua name for the Inca road network. It is often translated as "the main road" or "the royal road."',
            meaningAge5: 'The name of the giant Inca road. It means "the main road"!',
          },
          textAge8:
            'The Inca built a giant web of roads called the Qhapaq Ñan. The roads climbed over mountains and crossed hot deserts. UNESCO says they covered about 30,000 kilometers. That is more than 18,000 miles! The Inca had no horses or carts, so people and llamas walked.',
          textAge5:
            'The Inca built long, long roads over the mountains. People and fluffy llamas walked on them every day!',
          funFact: 'Tap the runner and the grass bridge above to explore!',
        },
        {
          id: 'in2-s2',
          title: 'Pass It On, Chasqui!',
          illustrationId: 'inca-roads',
          cameraFocus: 'center-zoom',
          widgetId: 'inca-chasqui-relay',
          textAge8:
            'How did news travel so far? Runners called chasquis worked as a team. Each one ran a short way to the next station. There, a fresh runner heard the message and dashed on. Historians think a message could go up to about 150 miles in one day!',
          textAge5:
            'Runners took turns, like a relay race! Each one ran a little way and passed the message to the next runner.',
        },
        {
          id: 'in2-s3',
          title: 'Rest Stops Along the Way',
          illustrationId: 'inca-roads',
          cameraFocus: 'left',
          textAge8:
            'Along the roads stood rest stops called tambos. Travelers could sleep there and get food. Many tambos were about a day’s walk apart. Nearby storehouses held food, cloth, and tools for people on the move.',
          textAge5:
            'Along the road were rest stops where tired walkers could eat and sleep. Yawn!',
        },
        {
          id: 'in2-s4',
          title: 'Bridges Made of Grass',
          illustrationId: 'inca-roads',
          cameraFocus: 'right',
          textAge8:
            'To cross deep canyons, the Inca wove bridges out of grass! Thin grass was twisted into ropes, then into thick cables. One bridge, Q’eswachaka, is still rebuilt by hand every year. Four Quechua villages work together for about three days to make it new.',
          textAge5:
            'People twist lots of grass into strong ropes. Then they weave a whole bridge! Neighbors still do it together every year.',
        },
      ],
      questions: [
        {
          id: 'in2-q1',
          cardId: 'inca-chasqui-relay',
          type: 'true-false',
          promptAge8: 'Fact or Fib: One chasqui ran alone with each message, all the way across the empire.',
          promptAge5: 'Fact or Fib: One runner ran all the way across the land by himself.',
          correctBool: false,
          explanationAge8: 'Fib! Chasquis worked in a relay. Each ran a short way and passed the message to a fresh runner.',
          explanationAge5: 'Fib! The runners took turns, like a relay race!',
        },
        {
          id: 'in2-q2',
          cardId: 'inca-grass-bridge',
          type: 'multiple-choice',
          promptAge8: 'What is the Q’eswachaka bridge made of?',
          promptAge5: 'What is the special Inca-style bridge made of?',
          options: [
            { id: 'a', labelAge8: 'Ropes woven from grass', labelAge5: 'Grass ropes', emoji: '🌾' },
            { id: 'b', labelAge8: 'Steel cables', labelAge5: 'Metal wires', emoji: '🔩' },
            { id: 'c', labelAge8: 'Blocks of ice', labelAge5: 'Ice blocks', emoji: '🧊' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Yes! Local families braid grass into ropes and rebuild the bridge every year.',
          explanationAge5: 'Yes! Lots and lots of grass, twisted into ropes!',
        },
        {
          id: 'in2-q3',
          cardId: 'inca-tambos',
          type: 'multiple-choice',
          promptAge8: 'What were tambos on the Inca roads?',
          promptAge5: 'What was a tambo?',
          options: [
            { id: 'a', labelAge8: 'Drums played at festivals', labelAge5: 'A drum', emoji: '🥁' },
            { id: 'b', labelAge8: 'Boats for crossing lakes', labelAge5: 'A boat', emoji: '🛶' },
            { id: 'c', labelAge8: 'Rest stops where travelers could eat and sleep', labelAge5: 'A rest stop to eat and sleep', emoji: '🛖' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Tambos gave travelers a place to rest, and many were about a day’s walk apart.',
          explanationAge5: 'Yes! A cozy stop to eat and sleep!',
        },
        {
          id: 'in2-q4',
          cardId: 'inca-day2-match',
          type: 'match',
          promptAge8: 'Match each road word to its meaning!',
          promptAge5: 'Match each road word!',
          matchPairs: [
            {
              id: 'r1',
              leftEmoji: '🏃',
              leftAge8: 'Chasqui',
              leftAge5: 'Chasqui',
              rightAge8: 'Relay runner who carried messages',
              rightAge5: 'A message runner',
            },
            {
              id: 'r2',
              leftEmoji: '🛖',
              leftAge8: 'Tambo',
              leftAge5: 'Tambo',
              rightAge8: 'Rest stop along the road',
              rightAge5: 'A rest stop',
            },
            {
              id: 'r3',
              leftEmoji: '🛤️',
              leftAge8: 'Qhapaq Ñan',
              leftAge5: 'Qhapaq Ñan',
              rightAge8: 'The giant Inca road network',
              rightAge5: 'The long Inca road',
            },
          ],
          explanationAge8: 'Road Runner badge earned! Next, learn to count with knots!',
          explanationAge5: 'Zoom! You earned your Road Runner badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌎',
          title: 'One Road, Six Countries',
          detailAge8:
            'Parts of the Inca roads still cross Peru, Ecuador, Bolivia, Chile, Argentina, and Colombia. In 2014, UNESCO named the road system a World Heritage Site.',
          detailAge5: 'The old Inca road goes through six countries today!',
        },
        {
          emoji: '🪜',
          title: 'Stone Stairs on Steep Slopes',
          detailAge8:
            'Most Inca roads were about 1 to 4 meters wide. On steep slopes, builders made stone steps so people and llama trains could climb safely.',
          detailAge5: 'On steep hills, the road turned into stone stairs!',
        },
        {
          emoji: '🤝',
          title: 'A Bridge of Teamwork',
          detailAge8:
            'In 2013, UNESCO honored the yearly rebuilding of the Q’eswachaka bridge. The skills are passed down from older people to younger people in four Quechua villages.',
          detailAge5: 'Grown-ups teach kids how to braid the grass ropes!',
        },
      ],
    },

    // ================= DAY 3 =================
    {
      id: 'inca-day-3',
      dayNumber: 3,
      title: 'Quipu: Counting with Knots',
      subtitle: 'Colorful cords that kept the records',
      estimatedMinutes: 8,
      badgeEmoji: '🪢',
      badgeName: 'Knot Keeper',
      locationLabel: 'Across Tawantinsuyu',
      yearLabel: '1400s – 1500s',
      slides: [
        {
          id: 'in3-s1',
          title: 'Records Made of Knots',
          illustrationId: 'inca-quipu',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-knots',
              x: 58,
              y: 62,
              emoji: '🪢',
              label: 'Number Knots',
              detailAge8:
                'Each group of knots is one digit of a number. Where a knot sits on the string tells you if it counts ones, tens, or hundreds.',
              detailAge5: 'Each little bunch of knots is a number. Count them!',
            },
            {
              id: 'hs-keeper',
              x: 24,
              y: 56,
              emoji: '🧑🏽',
              label: 'Quipucamayoc (Knot Keeper)',
              detailAge8:
                'Quipucamayocs were trained to make and read quipus. They kept track of people, llamas, and food in storehouses.',
              detailAge5: 'This knot keeper ties and reads the counting strings!',
            },
          ],
          vocab: {
            term: 'Quipu',
            pronunciation: 'KEE-poo',
            meaningAge8: 'A set of knotted strings the Inca used to keep records, mostly numbers. In Quechua, the word means "knot."',
            meaningAge5: 'Counting strings full of knots! The word means "knot."',
          },
          textAge8:
            'The Inca ran a huge empire, but they did not write with letters. Instead, they kept records with knots! A quipu had one main cord with many strings hanging down. Each string had knots tied in it. Most of the knots stood for numbers.',
          textAge5:
            'The Inca did not write with letters. They tied knots on colorful strings to count things!',
          funFact: 'Tap the knots and the knot keeper above to explore!',
        },
        {
          id: 'in3-s2',
          title: 'Count Like a Knot Keeper',
          illustrationId: 'inca-quipu',
          cameraFocus: 'center-zoom',
          simId: 'inca-quipu-knots',
          widgetId: 'inca-quipu-counter',
          textAge8:
            'Quipus used a base-ten system, just like our numbers. Knots in the lowest spot on a string counted ones. Knots higher up counted tens. Even higher knots counted hundreds. So four knots in the tens spot and two in the ones spot meant 42!',
          textAge5:
            'Knots low on the string count ones. Knots up higher count tens. Four up high and two down low make 42!',
        },
        {
          id: 'in3-s3',
          title: 'The Knot Keepers',
          illustrationId: 'inca-quipu',
          cameraFocus: 'left',
          textAge8:
            'Knot keepers called quipucamayocs made and read the quipus. They counted people, llamas, and food. The color of a string may have meant something too. So did the way it was twisted. Keepers read a quipu by running their fingers along the cords.',
          textAge5:
            'Knot keepers counted llamas, people, and food. They read the knots by feeling them with their fingers!',
        },
        {
          id: 'in3-s4',
          title: 'A Mystery Still Being Solved',
          illustrationId: 'inca-quipu',
          cameraFocus: 'top',
          textAge8:
            'About 1,400 quipus survive in museums around the world. Experts now understand the number knots. But some quipus do not seem to hold only numbers. Could they hold names or stories? Scientists are still working to find out!',
          textAge5:
            'Some knots are still a mystery! Scientists are trying to find out if they tell stories.',
        },
      ],
      questions: [
        {
          id: 'in3-q1',
          cardId: 'inca-quipu-numbers',
          type: 'multiple-choice',
          promptAge8: 'What did most of the knots on a quipu stand for?',
          promptAge5: 'What did most quipu knots stand for?',
          options: [
            { id: 'a', labelAge8: 'Colors of birds', labelAge5: 'Bird colors', emoji: '🦜' },
            { id: 'b', labelAge8: 'Numbers', labelAge5: 'Numbers', emoji: '🔢' },
            { id: 'c', labelAge8: 'Songs to sing', labelAge5: 'Songs', emoji: '🎵' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Most knots stood for numbers, using ones, tens, and hundreds like we do.',
          explanationAge5: 'Yes! The knots were numbers!',
        },
        {
          id: 'in3-q2',
          cardId: 'inca-no-alphabet',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Inca wrote long books using an alphabet of letters.',
          promptAge5: 'Fact or Fib: The Inca wrote books with letters.',
          correctBool: false,
          explanationAge8: 'Fib! The Inca had no writing with letters. They kept records with knotted quipus.',
          explanationAge5: 'Fib! They used knots, not letters!',
        },
        {
          id: 'in3-q3',
          cardId: 'inca-quipucamayoc',
          type: 'multiple-choice',
          promptAge8: 'Who made and read the quipus?',
          promptAge5: 'Who read the knot strings?',
          options: [
            { id: 'a', labelAge8: 'Trained knot keepers called quipucamayocs', labelAge5: 'Knot keepers', emoji: '🪢' },
            { id: 'b', labelAge8: 'Royal chefs in the palace kitchen', labelAge5: 'Cooks', emoji: '🍲' },
            { id: 'c', labelAge8: 'Sailors from far away', labelAge5: 'Sailors', emoji: '⛵' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Quipucamayocs trained to tie and read the knots.',
          explanationAge5: 'Yes! The knot keepers did!',
        },
        {
          id: 'in3-q4',
          cardId: 'inca-day3-match',
          type: 'match',
          promptAge8: 'Match each part of a quipu to what it means!',
          promptAge5: 'Match the knot clues!',
          matchPairs: [
            {
              id: 'k1',
              leftEmoji: '1️⃣',
              leftAge8: 'Knots in the lowest spot',
              leftAge5: 'Knots down low',
              rightAge8: 'Count the ones',
              rightAge5: 'Ones',
            },
            {
              id: 'k2',
              leftEmoji: '🔟',
              leftAge8: 'Knots in the next spot up',
              leftAge5: 'Knots up higher',
              rightAge8: 'Count the tens',
              rightAge5: 'Tens',
            },
            {
              id: 'k3',
              leftEmoji: '🧑🏽',
              leftAge8: 'Quipucamayoc',
              leftAge5: 'Knot keeper',
              rightAge8: 'Person trained to read quipus',
              rightAge5: 'Reads the knots',
            },
          ],
          explanationAge8: 'Knot Keeper badge earned! Next, farm the steep mountains!',
          explanationAge5: 'Tie a knot for joy! You earned your Knot Keeper badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '⏳',
          title: 'Older Than the Inca',
          detailAge8:
            'The first known knotted-cord records come from the Wari people, who lived in the Andes before the Inca. The Inca took the idea and made it their own.',
          detailAge5: 'People in the mountains tied counting knots even before the Inca!',
        },
        {
          emoji: '🎨',
          title: 'Clues in Colors and Twists',
          detailAge8:
            'Experts think the color of a cord, the way it was twisted, and the direction of a knot could all carry meaning. Some quipus even have extra cords tied onto other cords.',
          detailAge5: 'The colors of the strings may have been clues too!',
        },
        {
          emoji: '🏛️',
          title: 'Used for a Very Long Time',
          detailAge8:
            'Knotted cords were used in the Andes for about 1,000 years. Some villages still used them in the 1900s! Today, the surviving quipus are kept in more than 140 museums and collections.',
          detailAge5: 'People used knot strings for a super long time, even 100 years ago!',
        },
      ],
    },

    // ================= DAY 4 =================
    {
      id: 'inca-day-4',
      dayNumber: 4,
      title: 'Farming the Mountains',
      subtitle: 'Giant steps, potatoes & llamas',
      estimatedMinutes: 9,
      badgeEmoji: '🥔',
      badgeName: 'Terrace Farmer',
      locationLabel: 'Sacred Valley, Peru',
      yearLabel: '1400s – 1500s',
      slides: [
        {
          id: 'in4-s1',
          title: 'Giant Steps on the Hills',
          illustrationId: 'inca-terraces',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-terraces',
              x: 46,
              y: 42,
              emoji: '🌱',
              label: 'Farm Terraces',
              detailAge8:
                'Each terrace is a flat step held up by a stone wall. The steps stop rain from washing the soil away. Many Inca terraces are still farmed today!',
              detailAge5: 'These big green steps are farms! Plants grow on each step.',
            },
            {
              id: 'hs-llama',
              x: 21,
              y: 82,
              emoji: '🦙',
              label: 'Llama Helper',
              detailAge8:
                'Llamas were the Inca’s pack animals. They carried loads along mountain roads. Their wool was used for cloth and ropes.',
              detailAge5: 'Llamas helped carry heavy bags up and down the mountains!',
            },
          ],
          vocab: {
            term: 'Terrace',
            pronunciation: 'TAIR-us',
            meaningAge8: 'A flat step of land built into a hillside, held up by a wall, so crops can grow on a steep slope.',
            meaningAge5: 'A giant flat step on a hill where plants can grow!',
          },
          textAge8:
            'How do you farm on a steep mountain? The Inca built giant steps called terraces. Stone walls held up flat strips of soil. The terraces kept rain from washing the dirt away. Now crops could grow high on the hills!',
          textAge5:
            'The Inca turned steep hills into giant green stairs. Yummy food grew on every step!',
          funFact: 'Tap the green terraces and the llama above to explore!',
        },
        {
          id: 'in4-s2',
          title: 'So Many Potatoes!',
          illustrationId: 'inca-terraces',
          cameraFocus: 'bottom',
          widgetId: 'inca-potato-lab',
          textAge8:
            'Potatoes were first farmed in the Andes thousands of years ago. Farmers there grew many, many kinds. Some are purple, red, yellow, or spotted! A potato science center in Peru counts about 2,500 kinds that first grew there.',
          textAge5:
            'Potatoes first grew in these mountains! Some are purple, some are red, and some are yellow!',
        },
        {
          id: 'in4-s3',
          title: 'Freeze-Dried Potatoes',
          illustrationId: 'inca-terraces',
          cameraFocus: 'right',
          textAge8:
            'Farmers made a clever food called chuño. They left potatoes out on freezing nights and in the sunny days. People stepped on them to squeeze out the water. The dry potatoes could be stored for years! Food was kept in stone storehouses called qollqas.',
          textAge5:
            'Farmers froze potatoes at night and stomped on them to squish out the water. Then the potatoes could last for years!',
        },
        {
          id: 'in4-s4',
          title: 'Llamas, Alpacas & More Crops',
          illustrationId: 'inca-terraces',
          cameraFocus: 'left',
          textAge8:
            'Llamas carried loads along the roads. Alpacas grew soft, warm wool for cloth. Farmers also grew maize, which is corn. They grew a tiny seed called quinoa too. These foods helped feed millions of people in the empire.',
          textAge5:
            'Llamas carried bags, and alpacas grew soft, fluffy wool. Farmers grew corn and tiny quinoa seeds too!',
        },
      ],
      questions: [
        {
          id: 'in4-q1',
          cardId: 'inca-terrace-purpose',
          type: 'multiple-choice',
          promptAge8: 'Why did the Inca build terraces on the mountains?',
          promptAge5: 'Why did the Inca build giant steps on the hills?',
          options: [
            { id: 'a', labelAge8: 'So llamas could slide down them', labelAge5: 'For llama slides', emoji: '🛝' },
            { id: 'b', labelAge8: 'To keep snow on the mountains', labelAge5: 'To keep snow', emoji: '❄️' },
            { id: 'c', labelAge8: 'To make flat land for farming on steep slopes', labelAge5: 'To make flat places to grow food', emoji: '🌱' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Flat terraces let crops grow on steep slopes and kept the soil from washing away.',
          explanationAge5: 'Yes! Flat steps to grow food!',
        },
        {
          id: 'in4-q2',
          cardId: 'inca-chuno',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Chuño is a freeze-dried potato that can be stored for years.',
          promptAge5: 'Fact or Fib: Farmers froze and dried potatoes so they would last a long time.',
          correctBool: true,
          explanationAge8: 'Fact! Freezing nights, sunny days, and stomping feet turned potatoes into long-lasting chuño.',
          explanationAge5: 'Fact! Freeze, stomp, and dry. They last for years!',
        },
        {
          id: 'in4-q3',
          cardId: 'inca-llama-pack',
          type: 'multiple-choice',
          promptAge8: 'Which animal carried loads along the Inca roads?',
          promptAge5: 'Which animal carried bags on the mountain roads?',
          options: [
            { id: 'a', labelAge8: 'The llama', labelAge5: 'Llama', emoji: '🦙' },
            { id: 'b', labelAge8: 'The horse', labelAge5: 'Horse', emoji: '🐎' },
            { id: 'c', labelAge8: 'The elephant', labelAge5: 'Elephant', emoji: '🐘' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The Inca had no horses. Llamas were their pack animals.',
          explanationAge5: 'Yes! Llamas were the helpers!',
        },
        {
          id: 'in4-q4',
          cardId: 'inca-day4-match',
          type: 'match',
          promptAge8: 'Match each farm word to its job!',
          promptAge5: 'Match each farm helper!',
          matchPairs: [
            {
              id: 'f1',
              leftEmoji: '🦙',
              leftAge8: 'Llama',
              leftAge5: 'Llama',
              rightAge8: 'Carried loads on mountain roads',
              rightAge5: 'Carried bags',
            },
            {
              id: 'f2',
              leftEmoji: '🧶',
              leftAge8: 'Alpaca',
              leftAge5: 'Alpaca',
              rightAge8: 'Grew soft, warm wool for cloth',
              rightAge5: 'Grew fluffy wool',
            },
            {
              id: 'f3',
              leftEmoji: '🏚️',
              leftAge8: 'Qollqa',
              leftAge5: 'Qollqa',
              rightAge8: 'Stone storehouse for food',
              rightAge5: 'A house to keep food',
            },
          ],
          explanationAge8: 'Terrace Farmer badge earned! Last stop: the stone city of Machu Picchu!',
          explanationAge5: 'Yay! You earned your Terrace Farmer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌀',
          title: 'The Mystery Circles of Moray',
          detailAge8:
            'At Moray, near Cusco, round terraces sink into the ground like giant bowls. The biggest is about 30 meters deep. The bottom and top can feel very different in temperature. Many experts think the Inca tested crops there, but no one knows for sure.',
          detailAge5: 'At Moray, terraces go round and round like a giant bowl!',
        },
        {
          emoji: '🌍',
          title: 'Potatoes Travel the World',
          detailAge8:
            'After the 1500s, potatoes from the Andes spread to Europe and then all over the world. Today they are one of the world’s most important foods.',
          detailAge5: 'Potatoes from the Andes now grow all over the world. Hello, French fries!',
        },
        {
          emoji: '🏚️',
          title: 'Storehouses on the Hills',
          detailAge8:
            'The Inca built rows of stone storehouses called qollqas, often on breezy hillsides. They held food like dried potatoes and maize, plus cloth, for workers, soldiers, and hungry times.',
          detailAge5: 'Stone storehouses kept food safe for later!',
        },
      ],
    },

    // ================= DAY 5 =================
    {
      id: 'inca-day-5',
      dayNumber: 5,
      title: 'Machu Picchu',
      subtitle: 'The stone city in the clouds',
      estimatedMinutes: 10,
      badgeEmoji: '🌄',
      badgeName: 'Cloud City Explorer',
      locationLabel: 'Machu Picchu, Peru',
      yearLabel: 'c. 1450 – 1911',
      slides: [
        {
          id: 'in5-s1',
          title: 'A City on a Mountain Ridge',
          illustrationId: 'inca-machu-picchu',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-huayna',
              x: 64,
              y: 22,
              emoji: '⛰️',
              label: 'Huayna Picchu',
              detailAge8:
                'The tall, pointy peak behind the city is Huayna Picchu. The Inca built paths and even small terraces on its steep sides!',
              detailAge5: 'This tall pointy mountain stands right behind the stone city!',
            },
            {
              id: 'hs-mp-terraces',
              x: 30,
              y: 82,
              emoji: '🌱',
              label: 'Farm Terraces',
              detailAge8:
                'Green terraces step down the steep slopes. They gave space for crops and helped hold the mountainside in place.',
              detailAge5: 'Green steps where farmers grew food, way up high!',
            },
          ],
          vocab: {
            term: 'Machu Picchu',
            pronunciation: 'MAH-choo PEEK-choo',
            meaningAge8: 'A Quechua name usually translated as "old mountain" or "old peak." It is the name of the mountain the city sits on.',
            meaningAge5: 'It means "old mountain"!',
          },
          textAge8:
            'High on a mountain ridge sits a stone city called Machu Picchu. The Inca built it around the 1450s. Many experts think it was a royal home for Pachacuti. It sits about 2,430 meters up. That is almost 8,000 feet above the sea!',
          textAge5:
            'Way up on a mountain, almost in the clouds, is a stone city called Machu Picchu!',
          funFact: 'Tap the tall peak and the green terraces above to explore!',
        },
        {
          id: 'in5-s2',
          title: 'Take a Tour!',
          illustrationId: 'inca-machu-picchu',
          cameraFocus: 'center-zoom',
          widgetId: 'inca-machu-picchu-tour',
          textAge8:
            'Machu Picchu has about 200 buildings. There are homes, temples, stairways, and a big open plaza. Farm terraces step down the steep slopes. A carved stone called the Intihuatana may have been used to watch the sun.',
          textAge5:
            'There are stone houses, stairs, temples, and a big grassy square. Let’s take a tour!',
        },
        {
          id: 'in5-s3',
          title: 'A Hidden City',
          illustrationId: 'inca-machu-picchu',
          cameraFocus: 'left',
          textAge8:
            'In 1532, soldiers from Spain arrived in the Inca lands. A hard and sad time followed, with fighting and new sicknesses. The Inca Empire came to an end. But the Spanish never found Machu Picchu. Plants slowly grew over its quiet stones.',
          textAge5:
            'Soldiers from Spain came, and the Inca Empire ended. But they never found Machu Picchu, so it stayed safe and quiet.',
        },
        {
          id: 'in5-s4',
          title: 'Famous Around the World',
          illustrationId: 'inca-machu-picchu',
          cameraFocus: 'right',
          textAge8:
            'Families who farmed nearby always knew about Machu Picchu. Some even grew crops on its old steps. In 1911, local guides led a visitor named Hiram Bingham up the hill. His photos made it famous around the world. In 1983, UNESCO named it a World Heritage Site.',
          textAge5:
            'Families who lived nearby knew about it all along! They showed it to a visitor, and his photos made it famous.',
        },
      ],
      questions: [
        {
          id: 'in5-q1',
          cardId: 'inca-mp-local-families',
          type: 'multiple-choice',
          promptAge8: 'Who knew about Machu Picchu long before 1911?',
          promptAge5: 'Who knew about Machu Picchu all along?',
          options: [
            { id: 'a', labelAge8: 'Nobody at all', labelAge5: 'Nobody', emoji: '🙈' },
            { id: 'b', labelAge8: 'Spanish soldiers', labelAge5: 'Soldiers from Spain', emoji: '⛵' },
            { id: 'c', labelAge8: 'Local farming families', labelAge5: 'Families who lived nearby', emoji: '👨‍👩‍👧' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Local families knew it, and some farmed its terraces. They guided Hiram Bingham there in 1911.',
          explanationAge5: 'Yes! The families nearby knew all along!',
        },
        {
          id: 'in5-q2',
          cardId: 'inca-mp-height',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Machu Picchu sits high in the mountains, almost 8,000 feet above the sea.',
          promptAge5: 'Fact or Fib: Machu Picchu is way up high on a mountain.',
          correctBool: true,
          explanationAge8: 'Fact! It sits about 2,430 meters, or almost 8,000 feet, above sea level.',
          explanationAge5: 'Fact! It is way up high, near the clouds!',
        },
        {
          id: 'in5-q3',
          cardId: 'inca-day5-match',
          type: 'match',
          promptAge8: 'Match each Machu Picchu clue to what it is!',
          promptAge5: 'Match each Machu Picchu clue!',
          matchPairs: [
            {
              id: 'p1',
              leftEmoji: '📸',
              leftAge8: 'Hiram Bingham',
              leftAge5: 'Hiram Bingham',
              rightAge8: 'Explorer whose 1911 photos made it famous',
              rightAge5: 'His photos made it famous',
            },
            {
              id: 'p2',
              leftEmoji: '☀️',
              leftAge8: 'Intihuatana',
              leftAge5: 'Intihuatana',
              rightAge8: 'Carved stone that may have been used to watch the sun',
              rightAge5: 'A sun stone',
            },
            {
              id: 'p3',
              leftEmoji: '⛰️',
              leftAge8: 'Huayna Picchu',
              leftAge5: 'Huayna Picchu',
              rightAge8: 'The tall peak behind the city',
              rightAge5: 'The pointy mountain',
            },
          ],
          explanationAge8: 'Great matching! One more puzzle to go!',
          explanationAge5: 'Super! One more puzzle!',
        },
        {
          id: 'in5-q4',
          cardId: 'inca-timeline-order',
          type: 'order',
          promptAge8: 'Put these Inca events in order, from earliest to latest!',
          promptAge5: 'Put these in order, first to last!',
          orderItems: [
            { id: 'o1', labelAge8: 'Pachacuti begins growing the empire (1438)', labelAge5: 'Pachacuti grows the kingdom', emoji: '👑' },
            { id: 'o2', labelAge8: 'Machu Picchu is built (around the 1450s)', labelAge5: 'Machu Picchu is built', emoji: '🏛️' },
            { id: 'o3', labelAge8: 'Spanish soldiers arrive (1532)', labelAge5: 'Soldiers from Spain arrive', emoji: '⛵' },
            { id: 'o4', labelAge8: 'Local guides lead Hiram Bingham to Machu Picchu (1911)', labelAge5: 'Machu Picchu becomes famous', emoji: '📸' },
          ],
          explanationAge8: 'Cloud City Explorer badge earned! From Pachacuti to world fame, you hopped through about 500 years!',
          explanationAge5: 'Hooray! You earned your Cloud City Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌟',
          title: 'A New Wonder of the World',
          detailAge8:
            'In 2007, millions of people voted in a worldwide poll. Machu Picchu was named one of the "New Seven Wonders of the World."',
          detailAge5: 'People all over the world voted it a Wonder of the World!',
        },
        {
          emoji: '🧱',
          title: 'Earthquake-Smart Walls',
          detailAge8:
            'The granite blocks at Machu Picchu fit together without mortar. This careful stonework helped the walls stand through many earthquakes.',
          detailAge5: 'The stone walls are so snug they stay standing when the ground shakes!',
        },
        {
          emoji: '🥾',
          title: 'Visiting Today',
          detailAge8:
            'Today, visitors reach Machu Picchu by train and bus, or by hiking the Inca Trail. Peru limits how many people can visit each day to protect the old stones.',
          detailAge5: 'People ride a train or hike on a trail to visit it today!',
        },
      ],
    },
  ],
};
