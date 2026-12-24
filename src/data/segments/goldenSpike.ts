import type { HistorySegment } from '../../types/history';

export const goldenSpikeSegment: HistorySegment = {
  id: 'transcontinental-railroad',
  title: 'The Golden Spike Railroad',
  era: '1862 – 1869',
  yearsAgoLabel: 'About 155 years ago',
  regionLabel: 'Sacramento • Sierra Nevada • Great Plains • Promontory, Utah',
  subtitle: 'Two Railroads, Granite Mountains, Steam Engines, a Ten-Mile Day, and a Golden Spike',
  emoji: '🚂',
  themeColor: '#7c2d12',
  accentColor: '#facc15',
  gradient: 'linear-gradient(135deg, #431407 0%, #7c2d12 50%, #c2410c 100%)',
  heroIllustrationId: 'rail-golden-spike',
  descriptionAge8:
    'All aboard! See why America wanted a railroad from coast to coast, blast tunnels through snowy mountains with Chinese workers, lay track across the Great Plains, cheer for a record ten-mile day, and watch the golden spike join two railroads in Utah.',
  descriptionAge5:
    'Choo choo! Two teams built train tracks toward each other, over mountains and across grassy plains, until they met in the middle. Then they tapped in a shiny golden spike!',
  missions: [
    // ================= DAY 1: A BIG IDEA =================
    {
      id: 'rail-day-1',
      dayNumber: 1,
      title: 'A Railroad Across America',
      subtitle: 'A slow trip west, a big plan, and two railroad companies',
      estimatedMinutes: 9,
      badgeEmoji: '📜',
      badgeName: 'Railroad Planner',
      locationLabel: 'Washington, D.C., Sacramento, and Omaha',
      yearLabel: '1862 – 1863',
      slides: [
        {
          id: 'rr1-s1',
          title: 'A Long, Slow Trip',
          illustrationId: 'rail-sacramento',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-locomotive',
              x: 40,
              y: 56,
              emoji: '🚂',
              label: 'A Steam Locomotive',
              detailAge8:
                'Steam locomotives burned wood or coal to boil water. The steam pushed pistons that turned the wheels.',
              detailAge5: 'Fire heats water to make steam. Steam makes the wheels go! Choo choo!',
            },
            {
              id: 'hs-riverboat',
              x: 82,
              y: 58,
              emoji: '🛳️',
              label: 'A River Steamboat',
              detailAge8:
                'Sacramento sat on a river. Heavy rails and even whole locomotives came by ship from the East Coast, then up the river by boat.',
              detailAge5: 'Boats brought the train parts up the river!',
            },
          ],
          vocab: {
            term: 'Transcontinental',
            pronunciation: 'trans-kon-tuh-NEN-tul',
            meaningAge8: 'Going all the way across a continent. A transcontinental railroad links one side of a country to the other.',
            meaningAge5: 'All the way across the land!',
          },
          textAge8:
            'In the 1850s, getting from the East Coast to California was very slow. A wagon trip took about five months. A ship trip took weeks or months. Many people dreamed of a railroad that went all the way across the country.',
          textAge5:
            'Long ago, going across America took months and months. People wanted a train to make the trip fast!',
          funFact: 'Tap the steam engine and the riverboat above to explore!',
        },
        {
          id: 'rr1-s2',
          title: 'Lincoln Signs the Law',
          illustrationId: 'rail-sacramento',
          cameraFocus: 'left',
          widgetId: 'rail-before-after',
          textAge8:
            'In 1862, during the Civil War, President Abraham Lincoln signed a law called the Pacific Railway Act. It said two companies would build the railroad. The government helped pay with land and loans.',
          textAge5:
            'President Lincoln signed a law to build a giant train track across the country!',
        },
        {
          id: 'rr1-s3',
          title: 'Two Teams',
          illustrationId: 'rail-sacramento',
          cameraFocus: 'center-zoom',
          simId: 'rail-meet-in-the-middle',
          textAge8:
            'One company was the Central Pacific. It started in Sacramento, California, and built east. The other was the Union Pacific. It started near Omaha, Nebraska, and built west. The two teams built toward each other. Their tracks would meet in the middle.',
          textAge5:
            'One team started in California. One team started in Nebraska. They built toward each other!',
        },
        {
          id: 'rr1-s4',
          title: 'Breaking Ground',
          illustrationId: 'rail-sacramento',
          cameraFocus: 'right',
          textAge8:
            'In January 1863, the Central Pacific held a party in Sacramento to start work. Bands played in the rain. But building was slow at first. The Union Pacific started that December. The hardest parts were still ahead.',
          textAge5:
            'People had a party in the rain to start building the railroad!',
        },
      ],
      questions: [
        {
          id: 'rr1-q1',
          cardId: 'rail-lincoln',
          type: 'multiple-choice',
          promptAge8: 'Which president signed the Pacific Railway Act in 1862?',
          promptAge5: 'Which president signed the railroad law?',
          hintAge8: 'He was president during the Civil War.',
          hintAge5: 'He wore a tall hat!',
          options: [
            { id: 'a', labelAge8: 'Abraham Lincoln', labelAge5: 'Abraham Lincoln', emoji: '🎩' },
            { id: 'b', labelAge8: 'Thomas Jefferson', labelAge5: 'Thomas Jefferson', emoji: '📜' },
            { id: 'c', labelAge8: 'George Washington', labelAge5: 'George Washington', emoji: '🇺🇸' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Lincoln signed the Pacific Railway Act on July 1, 1862.',
          explanationAge5: 'Yes! Abraham Lincoln!',
        },
        {
          id: 'rr1-q2',
          cardId: 'rail-two-teams',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Two railroad companies built toward each other from the east and the west.',
          promptAge5: 'Fact or Fib: Two teams built tracks toward each other.',
          correctBool: true,
          explanationAge8: 'Fact! The Central Pacific built east and the Union Pacific built west.',
          explanationAge5: 'Fact! They met in the middle!',
        },
        {
          id: 'rr1-q3',
          cardId: 'rail-central-pacific-start',
          type: 'multiple-choice',
          promptAge8: 'Where did the Central Pacific Railroad start building?',
          promptAge5: 'Where did the western team start?',
          options: [
            { id: 'a', labelAge8: 'New York City', labelAge5: 'New York', emoji: '🗽' },
            { id: 'b', labelAge8: 'Sacramento, California', labelAge5: 'California', emoji: '🌉' },
            { id: 'c', labelAge8: 'Miami, Florida', labelAge5: 'Florida', emoji: '🌴' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! The Central Pacific started in Sacramento and built east over the mountains.',
          explanationAge5: 'Yes! California!',
        },
        {
          id: 'rr1-q4',
          cardId: 'rail-day1-match',
          type: 'match',
          promptAge8: 'Match each railroad word to its meaning!',
          promptAge5: 'Match each train word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🌎',
              leftAge8: 'Transcontinental',
              leftAge5: 'Transcontinental',
              rightAge8: 'All the way across a continent',
              rightAge5: 'All the way across',
            },
            {
              id: 'm2',
              leftEmoji: '🚂',
              leftAge8: 'Locomotive',
              leftAge5: 'Locomotive',
              rightAge8: 'The engine that pulls a train',
              rightAge5: 'Train engine',
            },
            {
              id: 'm3',
              leftEmoji: '📜',
              leftAge8: 'Pacific Railway Act',
              leftAge5: 'Railroad law',
              rightAge8: 'The 1862 law that started the railroad',
              rightAge5: 'The law Lincoln signed',
            },
          ],
          explanationAge8: 'Railroad Planner badge earned! Next, blast through the snowy Sierra Nevada mountains.',
          explanationAge5: 'Choo choo! You earned your Railroad Planner badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🛳️',
          title: 'Trains by Ship',
          detailAge8:
            'There were no factories for train engines in California. So the Central Pacific’s first locomotives and rails came by ship from the East, all the way around South America!',
          detailAge5: 'The first trains for California came on big ships!',
        },
        {
          emoji: '🧠',
          title: 'The Railroad Dreamer',
          detailAge8:
            'An engineer named Theodore Judah mapped a path for trains over the Sierra Nevada. He helped start the Central Pacific but died in 1863, before the work was done.',
          detailAge5: 'A man named Theodore Judah found a path for trains over the mountains!',
        },
        {
          emoji: '📏',
          title: 'Standard Track',
          detailAge8:
            'Lincoln first picked a track width of 5 feet. A few months later, Congress changed it to 4 feet 8½ inches. Most American railroads still use that width today.',
          detailAge5: 'Train tracks across America are almost all the same width!',
        },
      ],
    },
    // ================= DAY 2: THROUGH THE MOUNTAINS =================
    {
      id: 'rail-day-2',
      dayNumber: 2,
      title: 'Through the Mountains',
      subtitle: 'Chinese workers, granite tunnels, and deep snow',
      estimatedMinutes: 9,
      badgeEmoji: '⛰️',
      badgeName: 'Tunnel Digger',
      locationLabel: 'The Sierra Nevada, California',
      yearLabel: '1865 – 1868',
      slides: [
        {
          id: 'rr2-s1',
          title: 'A Wall of Mountains',
          illustrationId: 'rail-sierra',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-tunnel',
              x: 52,
              y: 58,
              emoji: '🕳️',
              label: 'A Tunnel Entrance',
              detailAge8:
                'Workers dug 15 tunnels through the Sierra Nevada. The longest, the Summit Tunnel, is about a third of a mile long.',
              detailAge5: 'Workers dug tunnels right through the mountain!',
            },
            {
              id: 'hs-snowshed',
              x: 82,
              y: 40,
              emoji: '🏚️',
              label: 'A Snow Shed',
              detailAge8:
                'Wooden roofs called snow sheds covered miles of track. They kept snow and avalanches off the rails.',
              detailAge5: 'Wooden roofs kept snow off the train tracks!',
            },
          ],
          vocab: {
            term: 'Granite',
            pronunciation: 'GRAN-it',
            meaningAge8: 'A very hard kind of rock with speckles. Much of the Sierra Nevada is made of it.',
            meaningAge5: 'Super hard, speckled rock!',
          },
          textAge8:
            'The Central Pacific had to cross the Sierra Nevada. These mountains are tall and made of hard granite. Workers had to cut ledges into cliffs. They had to dig tunnels right through solid rock. It was some of the hardest building work in the world.',
          textAge5:
            'The western team had to build over giant mountains made of super hard rock!',
          funFact: 'Tap the tunnel and the snow shed above to explore!',
        },
        {
          id: 'rr2-s2',
          title: 'Chinese Workers',
          illustrationId: 'rail-sierra',
          cameraFocus: 'left',
          widgetId: 'rail-tunnel-blasting',
          textAge8:
            'The Central Pacific could not find enough workers. In 1865, it hired a group of Chinese workers. They worked so well that the company hired many more. More than 10,000 Chinese workers helped build the railroad. They did much of the hardest and most dangerous work.',
          textAge5:
            'Thousands of workers from China helped build the railroad. They did the hardest jobs!',
        },
        {
          id: 'rr2-s3',
          title: 'Inch by Inch',
          illustrationId: 'rail-sierra',
          cameraFocus: 'center-zoom',
          textAge8:
            'Tunnel workers chipped at granite with hammers and steel drills. They packed holes with black powder and blasted the rock. Later they used a strong, dangerous liquid called nitroglycerin. Some days, a tunnel grew only about a foot.',
          textAge5:
            'Workers chipped and blasted the hard rock. Boom! Some days the tunnel grew only a tiny bit.',
        },
        {
          id: 'rr2-s4',
          title: 'Snow, Snow, Snow',
          illustrationId: 'rail-sierra',
          cameraFocus: 'right',
          textAge8:
            'The winters were terrible. Snow piled up many feet deep. Workers dug tunnels under the snow to reach their work. Avalanches were a deadly danger. More than a thousand Chinese workers may have died building the railroad.',
          textAge5:
            'Winter brought deep, deep snow. Workers kept going, even though it was very dangerous.',
        },
      ],
      questions: [
        {
          id: 'rr2-q1',
          cardId: 'rail-chinese-workers',
          type: 'multiple-choice',
          promptAge8: 'Who did much of the hardest work building the Central Pacific through the Sierra Nevada?',
          promptAge5: 'Who did the hardest work in the mountains?',
          hintAge8: 'More than 10,000 of them came to help.',
          hintAge5: 'They came from a country in Asia!',
          options: [
            { id: 'a', labelAge8: 'Chinese workers', labelAge5: 'Workers from China', emoji: '👷' },
            { id: 'b', labelAge8: 'Robots', labelAge5: 'Robots', emoji: '🤖' },
            { id: 'c', labelAge8: 'Knights in armor', labelAge5: 'Knights', emoji: '🛡️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! More than 10,000 Chinese workers helped build the Central Pacific.',
          explanationAge5: 'Yes! Workers from China!',
        },
        {
          id: 'rr2-q2',
          cardId: 'rail-granite',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Sierra Nevada mountains are made of soft sand that was easy to dig.',
          promptAge5: 'Fact or Fib: The mountains were soft and easy to dig.',
          correctBool: false,
          explanationAge8: 'Fib! Much of the Sierra Nevada is hard granite. Some days a tunnel grew only about a foot.',
          explanationAge5: 'Fib! The rock was super hard!',
        },
        {
          id: 'rr2-q3',
          cardId: 'rail-snow-sheds',
          type: 'multiple-choice',
          promptAge8: 'What did snow sheds do?',
          promptAge5: 'What did the wooden roofs do?',
          options: [
            { id: 'a', labelAge8: 'Stored snow for snowball fights', labelAge5: 'Saved snowballs', emoji: '⛄' },
            { id: 'b', labelAge8: 'Kept snow and avalanches off the tracks', labelAge5: 'Kept snow off the tracks', emoji: '🏚️' },
            { id: 'c', labelAge8: 'Made the snow melt', labelAge5: 'Melted snow', emoji: '🔥' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Miles of wooden snow sheds covered the tracks high in the mountains.',
          explanationAge5: 'Yes! No snow on the tracks!',
        },
        {
          id: 'rr2-q4',
          cardId: 'rail-day2-order',
          type: 'order',
          promptAge8: 'Put the steps of blasting a tunnel in order!',
          promptAge5: 'Put the tunnel steps in order!',
          hintAge8: 'You need a hole before you can fill it.',
          hintAge5: 'Drilling comes first!',
          orderItems: [
            { id: 'o1', labelAge8: 'Drill a hole into the rock', labelAge5: 'Drill a hole', emoji: '🔩' },
            { id: 'o2', labelAge8: 'Pack it with black powder', labelAge5: 'Fill it with powder', emoji: '🧨' },
            { id: 'o3', labelAge8: 'Everyone moves back, and it blasts', labelAge5: 'Boom!', emoji: '💥' },
            { id: 'o4', labelAge8: 'Clear away the broken rock', labelAge5: 'Clean up the rocks', emoji: '🪨' },
          ],
          explanationAge8: 'Tunnel Digger badge earned! Next, race across the Great Plains with the Union Pacific.',
          explanationAge5: 'Boom! You earned your Tunnel Digger badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '💰',
          title: 'Unfair Pay',
          detailAge8:
            'Chinese workers were paid less than white workers and had to buy their own food. In June 1867, thousands of them went on strike for fair pay and hours.',
          detailAge5: 'Chinese workers were paid less. They stood together and asked for fair pay.',
        },
        {
          emoji: '🍵',
          title: 'Healthy Tea',
          detailAge8:
            'Many Chinese workers drank tea made with boiled water and cooked their own food. This may have helped them stay healthier than some other workers.',
          detailAge5: 'Chinese workers drank lots of hot tea!',
        },
        {
          emoji: '🏔️',
          title: 'Still in Use',
          detailAge8:
            'The tunnels and ledges built through the Sierra Nevada were so well made that trains used parts of them for more than 100 years.',
          detailAge5: 'The mountain tunnels were built so well that trains used them for a long, long time!',
        },
      ],
    },
    // ================= DAY 3: ACROSS THE PLAINS =================
    {
      id: 'rail-day-3',
      dayNumber: 3,
      title: 'Across the Great Plains',
      subtitle: 'Track gangs, bison herds, and Native nations',
      estimatedMinutes: 9,
      badgeEmoji: '🦬',
      badgeName: 'Track Layer',
      locationLabel: 'Nebraska, Wyoming, and Utah',
      yearLabel: '1865 – 1869',
      slides: [
        {
          id: 'rr3-s1',
          title: 'Flat Land, Fast Work',
          illustrationId: 'rail-plains',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-rail-cart',
              x: 34,
              y: 70,
              emoji: '🛤️',
              label: 'The Rail Cart',
              detailAge8:
                'A horse pulled a small cart loaded with rails to the end of the track. Workers lifted each rail off and set it down.',
              detailAge5: 'A horse pulled a cart full of rails!',
            },
            {
              id: 'hs-bison',
              x: 84,
              y: 44,
              emoji: '🦬',
              label: 'Bison on the Plains',
              detailAge8:
                'Millions of bison once roamed the Great Plains. Many Plains nations depended on bison for food, clothing, and shelter.',
              detailAge5: 'Big shaggy bison lived on the grassy plains!',
            },
          ],
          vocab: {
            term: 'Rail',
            pronunciation: 'RAYL',
            meaningAge8: 'A long steel or iron bar that train wheels roll on. Two rails side by side make a track.',
            meaningAge5: 'A long metal bar that train wheels roll on!',
          },
          textAge8:
            'The Union Pacific built west across the Great Plains. The land was mostly flat, so the work could go fast. Many workers were Irish immigrants. Many had been soldiers in the Civil War. Later, Mormon workers in Utah helped too.',
          textAge5:
            'The eastern team built across flat, grassy land. They could build fast!',
          funFact: 'Tap the rail cart and the bison above to explore!',
        },
        {
          id: 'rr3-s2',
          title: 'How to Lay Track',
          illustrationId: 'rail-plains',
          cameraFocus: 'center-zoom',
          widgetId: 'rail-track-laying',
          textAge8:
            'Laying track was like a team dance. Graders made the ground smooth. Workers set wooden ties across it. Rail crews dropped the heavy rails on the ties. Spikers hammered in the spikes. Then the next rail came, and the next.',
          textAge5:
            'One team set down wood, one team set down rails, and one team hammered spikes. Bang, bang!',
        },
        {
          id: 'rr3-s3',
          title: 'Whose Land?',
          illustrationId: 'rail-plains',
          cameraFocus: 'right',
          textAge8:
            'The railroad crossed the homelands of Native nations, like the Lakota and the Cheyenne. They did not agree to it. Some fought to protect their land. The railroad brought hunters and settlers. Hunters killed huge numbers of bison. This hurt the Plains nations deeply.',
          textAge5:
            'The train tracks went right through Native people’s land. They did not want it there. It made life very hard for them.',
        },
        {
          id: 'rr3-s4',
          title: 'Towns Along the Tracks',
          illustrationId: 'rail-plains',
          cameraFocus: 'left',
          textAge8:
            'As the track moved west, new towns popped up along it. Some, like Cheyenne in Wyoming, grew into real cities. Others packed up and moved along with the workers. Telegraph wires were strung beside the track to carry messages.',
          textAge5:
            'New towns popped up next to the train tracks!',
        },
      ],
      questions: [
        {
          id: 'rr3-q1',
          cardId: 'rail-union-pacific-workers',
          type: 'multiple-choice',
          promptAge8: 'Many Union Pacific workers were immigrants from which country?',
          promptAge5: 'Where did many eastern team workers come from?',
          hintAge8: 'It is a green island country in Europe.',
          hintAge5: 'A green island country!',
          options: [
            { id: 'a', labelAge8: 'Ireland', labelAge5: 'Ireland', emoji: '☘️' },
            { id: 'b', labelAge8: 'Japan', labelAge5: 'Japan', emoji: '🗾' },
            { id: 'c', labelAge8: 'Brazil', labelAge5: 'Brazil', emoji: '⚽' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Many Union Pacific workers were Irish immigrants and Civil War veterans.',
          explanationAge5: 'Yes! Ireland!',
        },
        {
          id: 'rr3-q2',
          cardId: 'rail-native-land',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Native nations of the Plains agreed to let the railroad cross their land.',
          promptAge5: 'Fact or Fib: Native people wanted the railroad on their land.',
          correctBool: false,
          explanationAge8: 'Fib! Nations like the Lakota and Cheyenne did not agree, and some fought to protect their land.',
          explanationAge5: 'Fib! They did not want it there.',
        },
        {
          id: 'rr3-q3',
          cardId: 'rail-ties',
          type: 'multiple-choice',
          promptAge8: 'What are the wooden pieces laid across the ground under the rails called?',
          promptAge5: 'What goes under the rails?',
          options: [
            { id: 'a', labelAge8: 'Shoelaces', labelAge5: 'Shoelaces', emoji: '👟' },
            { id: 'b', labelAge8: 'Ladders', labelAge5: 'Ladders', emoji: '🪜' },
            { id: 'c', labelAge8: 'Ties', labelAge5: 'Wooden ties', emoji: '🪵' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! The rails are spiked down onto wooden ties.',
          explanationAge5: 'Yes! Wooden ties!',
        },
        {
          id: 'rr3-q4',
          cardId: 'rail-day3-match',
          type: 'match',
          promptAge8: 'Match each track-laying job to what the workers did!',
          promptAge5: 'Match each job!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🚜',
              leftAge8: 'Graders',
              leftAge5: 'Graders',
              rightAge8: 'Made the ground flat and smooth',
              rightAge5: 'Smoothed the ground',
            },
            {
              id: 'm2',
              leftEmoji: '🛤️',
              leftAge8: 'Rail crew',
              leftAge5: 'Rail crew',
              rightAge8: 'Lifted heavy rails onto the ties',
              rightAge5: 'Set down rails',
            },
            {
              id: 'm3',
              leftEmoji: '🔨',
              leftAge8: 'Spikers',
              leftAge5: 'Spikers',
              rightAge8: 'Hammered spikes to hold rails down',
              rightAge5: 'Hammered spikes',
            },
          ],
          explanationAge8: 'Track Layer badge earned! Next, cheer for the race to the finish.',
          explanationAge5: 'Bang bang! You earned your Track Layer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '⚡',
          title: 'Messages by Wire',
          detailAge8:
            'A telegraph line ran alongside the tracks. Messages zipped along the wire in Morse code, much faster than any train.',
          detailAge5: 'Wires next to the tracks sent quick messages!',
        },
        {
          emoji: '🦬',
          title: 'From Millions to Hundreds',
          detailAge8:
            'Before the railroad, tens of millions of bison lived on the plains. By the 1880s, hunting had left only a few hundred. Today, careful protection has helped bison come back.',
          detailAge5: 'Hunters took almost all the bison. Now people protect them, and there are more again!',
        },
        {
          emoji: '🏙️',
          title: 'Railroad Cities',
          detailAge8:
            'Cheyenne, Wyoming, began in 1867 as a Union Pacific town. Today it is the capital of Wyoming.',
          detailAge5: 'A railroad town grew into Wyoming’s capital city!',
        },
      ],
    },
    // ================= DAY 4: THE RACE =================
    {
      id: 'rail-day-4',
      dayNumber: 4,
      title: 'The Big Race',
      subtitle: 'Two railroads racing, and a record ten-mile day',
      estimatedMinutes: 9,
      badgeEmoji: '🏁',
      badgeName: 'Record Breaker',
      locationLabel: 'Utah',
      yearLabel: '1868 – 1869',
      slides: [
        {
          id: 'rr4-s1',
          title: 'Racing Toward Each Other',
          illustrationId: 'rail-race',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-sign',
              x: 80,
              y: 45,
              emoji: '🪧',
              label: 'The Ten-Mile Sign',
              detailAge8:
                'A sign near the spot says Ten miles of track laid in one day. It honors the record set on April 28, 1869.',
              detailAge5: 'A sign shows where workers built ten miles of track in one day!',
            },
            {
              id: 'hs-crew',
              x: 34,
              y: 70,
              emoji: '👷',
              label: 'The Track Crew',
              detailAge8:
                'About 1,000 men worked together that day. Chinese workers set ties, spiked, and bolted. Eight Irish workers lifted the rails.',
              detailAge5: 'Lots and lots of workers worked as one big team!',
            },
          ],
          vocab: {
            term: 'Record',
            pronunciation: 'REK-erd',
            meaningAge8: 'The best ever done, like the most track laid in one day. Someone sets a record when they do better than anyone before.',
            meaningAge5: 'The best anyone has ever done!',
          },
          textAge8:
            'By 1868, both railroads were racing. Each company got money and land for every mile it built. So each wanted to build as many miles as it could. The two crews worked faster and faster as they got closer in Utah.',
          textAge5:
            'The two teams raced to build the most track. Faster, faster!',
          funFact: 'Tap the sign and the work crew above to explore!',
        },
        {
          id: 'rr4-s2',
          title: 'Ten Miles in One Day',
          illustrationId: 'rail-race',
          cameraFocus: 'center-zoom',
          widgetId: 'rail-ten-mile-day',
          textAge8:
            'The Union Pacific once laid eight and a half miles of track in a day. The Central Pacific wanted to beat that. On April 28, 1869, its crew laid ten miles and 56 feet of track in one day! No one had ever done that before.',
          textAge5:
            'One day, the western team built ten whole miles of track. That was a record!',
        },
        {
          id: 'rr4-s3',
          title: 'Grading Side by Side',
          illustrationId: 'rail-race',
          cameraFocus: 'left',
          textAge8:
            'During the race, the two companies’ ground crews worked right past each other. They built side-by-side grades in Utah that went for many miles. Some of those grades were never used. You can still see them today!',
          textAge5:
            'The teams got so close that they built paths right next to each other!',
        },
        {
          id: 'rr4-s4',
          title: 'Pick a Meeting Place',
          illustrationId: 'rail-race',
          cameraFocus: 'right',
          textAge8:
            'Finally, Congress picked a meeting place. The two railroads would join at Promontory Summit, in Utah, north of the Great Salt Lake. Crews hurried to finish the last miles.',
          textAge5:
            'Leaders picked a meeting spot in Utah. The teams hurried to get there!',
        },
      ],
      questions: [
        {
          id: 'rr4-q1',
          cardId: 'rail-ten-miles',
          type: 'multiple-choice',
          promptAge8: 'How much track did the Central Pacific crew lay on April 28, 1869?',
          promptAge5: 'How much track did they build in one day?',
          hintAge8: 'It was a record, more than the Union Pacific’s eight and a half miles.',
          hintAge5: 'Count to ten!',
          options: [
            { id: 'a', labelAge8: 'One mile', labelAge5: 'One mile', emoji: '1️⃣' },
            { id: 'b', labelAge8: 'Ten miles and 56 feet', labelAge5: 'Ten miles', emoji: '🔟' },
            { id: 'c', labelAge8: 'One hundred miles', labelAge5: 'One hundred miles', emoji: '💯' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Ten miles and 56 feet in one day, a record.',
          explanationAge5: 'Yes! Ten miles!',
        },
        {
          id: 'rr4-q2',
          cardId: 'rail-paid-per-mile',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Each railroad got money and land for every mile it built, so they raced.',
          promptAge5: 'Fact or Fib: The railroads raced to build the most track.',
          correctBool: true,
          explanationAge8: 'Fact! More miles meant more money and land, so both companies hurried.',
          explanationAge5: 'Fact! They raced!',
        },
        {
          id: 'rr4-q3',
          cardId: 'rail-promontory',
          type: 'multiple-choice',
          promptAge8: 'Where did the two railroads meet?',
          promptAge5: 'Which state did the railroads meet in?',
          options: [
            { id: 'a', labelAge8: 'Promontory Summit, Utah', labelAge5: 'Utah', emoji: '🏜️' },
            { id: 'b', labelAge8: 'Boston, Massachusetts', labelAge5: 'Boston', emoji: '🦞' },
            { id: 'c', labelAge8: 'On the Moon', labelAge5: 'The Moon', emoji: '🌕' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! They met at Promontory Summit, north of the Great Salt Lake.',
          explanationAge5: 'Yes! Utah!',
        },
        {
          id: 'rr4-q4',
          cardId: 'rail-day4-match',
          type: 'match',
          promptAge8: 'Match each railroad to where it started!',
          promptAge5: 'Match each team!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🌅',
              leftAge8: 'Central Pacific',
              leftAge5: 'Central Pacific',
              rightAge8: 'Started in Sacramento and built east',
              rightAge5: 'Started in California',
            },
            {
              id: 'm2',
              leftEmoji: '🌄',
              leftAge8: 'Union Pacific',
              leftAge5: 'Union Pacific',
              rightAge8: 'Started near Omaha and built west',
              rightAge5: 'Started in Nebraska',
            },
            {
              id: 'm3',
              leftEmoji: '🤝',
              leftAge8: 'Promontory Summit',
              leftAge5: 'Promontory',
              rightAge8: 'Where the two railroads met',
              rightAge5: 'Where they met',
            },
          ],
          explanationAge8: 'Record Breaker badge earned! Next, join the crowd for the golden spike.',
          explanationAge5: 'Zoom! You earned your Record Breaker badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '💪',
          title: 'Super Strong Rail Crew',
          detailAge8:
            'On the ten-mile day, eight Irish workers lifted and placed every rail. Together they handled over a million pounds of iron that day!',
          detailAge5: 'Eight strong workers lifted every heavy rail that day!',
        },
        {
          emoji: '🎰',
          title: 'A Big Bet',
          detailAge8:
            'People say a Union Pacific boss bet $10,000 that the Central Pacific could not lay ten miles in a day. Whether or not the bet was real, the record was!',
          detailAge5: 'A story says someone made a big bet. The record was real!',
        },
        {
          emoji: '🥾',
          title: 'Walk the Old Grades',
          detailAge8:
            'At Golden Spike National Historical Park in Utah, you can walk or drive along the old railroad grades from 1869.',
          detailAge5: 'You can walk along the old railroad paths in Utah!',
        },
      ],
    },
    // ================= DAY 5: THE GOLDEN SPIKE =================
    {
      id: 'rail-day-5',
      dayNumber: 5,
      title: 'The Golden Spike',
      subtitle: 'Two engines meet, one word on the telegraph, and a faster America',
      estimatedMinutes: 9,
      badgeEmoji: '🏅',
      badgeName: 'Golden Spike Hero',
      locationLabel: 'Promontory Summit, Utah',
      yearLabel: 'May 10, 1869',
      slides: [
        {
          id: 'rr5-s1',
          title: 'Nose to Nose',
          illustrationId: 'rail-golden-spike',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-jupiter',
              x: 22,
              y: 56,
              emoji: '🚂',
              label: 'Jupiter',
              detailAge8:
                'The Central Pacific engine was named Jupiter. It had a big funnel-shaped smokestack because it burned wood.',
              detailAge5: 'This engine was named Jupiter!',
            },
            {
              id: 'hs-119',
              x: 79,
              y: 56,
              emoji: '🚂',
              label: 'Engine No. 119',
              detailAge8:
                'The Union Pacific engine was No. 119. It had a straight smokestack because it burned coal.',
              detailAge5: 'This engine was called Number 119!',
            },
          ],
          vocab: {
            term: 'Ceremony',
            pronunciation: 'SER-uh-moh-nee',
            meaningAge8: 'A special event held to celebrate or mark something important.',
            meaningAge5: 'A special party for something important!',
          },
          textAge8:
            'On May 10, 1869, two trains pulled up nose to nose at Promontory Summit. One was the Central Pacific’s Jupiter. The other was the Union Pacific’s No. 119. A crowd gathered. Workers, leaders, soldiers, and reporters came to watch.',
          textAge5:
            'Two trains drove up and met nose to nose. Toot toot! A big crowd came to watch!',
          funFact: 'Tap each train engine above to explore!',
        },
        {
          id: 'rr5-s2',
          title: 'The Last Spike',
          illustrationId: 'rail-golden-spike',
          cameraFocus: 'center-zoom',
          widgetId: 'rail-golden-spike-day',
          textAge8:
            'Workers laid the last rail. Leaders tapped in special spikes, including one made of gold. Leland Stanford of the Central Pacific swung a hammer at the last spike. Stories say he missed! Then the job was done.',
          textAge5:
            'Leaders tapped in a shiny gold spike. One leader swung his hammer and missed! Oops!',
        },
        {
          id: 'rr5-s3',
          title: 'DONE!',
          illustrationId: 'rail-golden-spike',
          cameraFocus: 'right',
          textAge8:
            'A telegraph operator sent one word to the whole country: DONE. Bells rang and cannons boomed in cities far away. People in New York, Chicago, and San Francisco cheered. The East and the West were joined by rails.',
          textAge5:
            'A message zoomed across the country: DONE! People in cities everywhere cheered!',
        },
        {
          id: 'rr5-s4',
          title: 'A Faster Country',
          illustrationId: 'rail-golden-spike',
          cameraFocus: 'left',
          textAge8:
            'Before, a trip from coast to coast could take months. Now it took about a week. Mail, people, and goods moved fast. But a famous photo of the day did not show the Chinese workers. Today, people work to make sure their story is told.',
          textAge5:
            'Now a trip across the country took about a week instead of months. Wow!',
        },
      ],
      questions: [
        {
          id: 'rr5-q1',
          cardId: 'rail-done',
          type: 'multiple-choice',
          promptAge8: 'What one word did the telegraph send when the railroad was finished?',
          promptAge5: 'What did the message say?',
          hintAge8: 'It means finished!',
          hintAge5: 'It means all finished!',
          options: [
            { id: 'a', labelAge8: 'HELP', labelAge5: 'HELP', emoji: '🆘' },
            { id: 'b', labelAge8: 'DONE', labelAge5: 'DONE', emoji: '✅' },
            { id: 'c', labelAge8: 'LUNCH', labelAge5: 'LUNCH', emoji: '🥪' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! DONE was sent over the telegraph wires to cities across the country.',
          explanationAge5: 'Yes! DONE!',
        },
        {
          id: 'rr5-q2',
          cardId: 'rail-one-week',
          type: 'true-false',
          promptAge8: 'Fact or Fib: After 1869, a trip across the country took about a week instead of months.',
          promptAge5: 'Fact or Fib: The train made the trip across America much faster.',
          correctBool: true,
          explanationAge8: 'Fact! The railroad cut the trip from months to about a week.',
          explanationAge5: 'Fact! Zoom zoom!',
        },
        {
          id: 'rr5-q3',
          cardId: 'rail-engines',
          type: 'multiple-choice',
          promptAge8: 'What were the names of the two engines that met at Promontory Summit?',
          promptAge5: 'What was one engine named?',
          options: [
            { id: 'a', labelAge8: 'Thomas and Percy', labelAge5: 'Thomas', emoji: '🚃' },
            { id: 'b', labelAge8: 'Jupiter and No. 119', labelAge5: 'Jupiter', emoji: '🚂' },
            { id: 'c', labelAge8: 'Apollo and Eagle', labelAge5: 'Apollo', emoji: '🚀' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Jupiter for the Central Pacific and No. 119 for the Union Pacific.',
          explanationAge5: 'Yes! Jupiter!',
        },
        {
          id: 'rr5-q4',
          cardId: 'rail-day5-order',
          type: 'order',
          promptAge8: 'Put the railroad story in order, from first to last!',
          promptAge5: 'Put the railroad story in order!',
          hintAge8: 'The law came first, and the golden spike came last.',
          hintAge5: 'The law came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1862: Lincoln signs the railroad law', labelAge5: 'Lincoln signs the law', emoji: '📜' },
            { id: 'o2', labelAge8: '1865: Chinese workers join the Central Pacific', labelAge5: 'Workers from China join', emoji: '👷' },
            { id: 'o3', labelAge8: 'April 1869: Ten miles of track in one day', labelAge5: 'Ten miles in one day', emoji: '🏁' },
            { id: 'o4', labelAge8: 'May 10, 1869: The golden spike', labelAge5: 'The golden spike', emoji: '🏅' },
          ],
          explanationAge8: 'Golden Spike Hero badge earned! You helped join the East and the West.',
          explanationAge5: 'You did it! You earned your Golden Spike Hero badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏛️',
          title: 'Where Is the Golden Spike?',
          detailAge8:
            'The real golden spike was pulled out after the ceremony and replaced with an iron one. Today the golden spike is in a museum at Stanford University in California.',
          detailAge5: 'The real golden spike is in a museum now!',
        },
        {
          emoji: '📸',
          title: 'A Photo Made Right',
          detailAge8:
            'In 2019, for the 150th anniversary, people retook the famous photo at Promontory. This time, descendants of Chinese railroad workers were in it.',
          detailAge5: 'Years later, people took the famous photo again, and this time they included the Chinese workers’ families!',
        },
        {
          emoji: '🚂',
          title: 'Engines You Can See',
          detailAge8:
            'At Golden Spike National Historical Park, working copies of Jupiter and No. 119 puff steam and meet nose to nose, just like in 1869.',
          detailAge5: 'You can still watch the two trains meet in Utah!',
        },
      ],
    },
  ],
};
