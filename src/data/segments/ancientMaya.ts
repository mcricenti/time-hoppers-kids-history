import type { HistorySegment } from '../../types/history';

export const ancientMayaSegment: HistorySegment = {
  id: 'ancient-maya',
  title: 'The Ancient Maya',
  era: 'About 1000 BCE – 1500s CE (and Maya people today)',
  yearsAgoLabel: 'About 500 to 3,000 years ago',
  regionLabel: 'Guatemala • Southern Mexico • Belize • Honduras • El Salvador',
  subtitle: 'Rainforest Cities, Giant Pyramids, Picture Writing, Star Watchers, Chocolate, and the Ball Game',
  emoji: '🌽',
  themeColor: '#047857',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #fbbf24 100%)',
  heroIllustrationId: 'maya-pyramid',
  descriptionAge8:
    'Explore stone cities hidden in the rainforest. Climb giant pyramids, learn to write numbers with dots, bars, and a shell for zero, watch the sky with Maya star watchers, and taste the first chocolate drinks. Meet the Maya people who still live there today!',
  descriptionAge5:
    'Visit the Maya! They built tall stone pyramids in the jungle, watched the stars, and made yummy chocolate drinks. Maya people still live there today.',
  missions: [
    // ================= DAY 1: CITIES IN THE RAINFOREST =================
    {
      id: 'maya-day-1',
      dayNumber: 1,
      title: 'Cities in the Rainforest',
      subtitle: 'Where the Maya lived, and the animals all around them',
      estimatedMinutes: 9,
      badgeEmoji: '🐆',
      badgeName: 'Jungle Explorer',
      locationLabel: 'Tikal, in the rainforest of Guatemala',
      yearLabel: 'About 300 – 900 CE',
      slides: [
        {
          id: 'my1-s1',
          title: 'Stone Cities in the Trees',
          illustrationId: 'maya-rainforest',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-temple',
              x: 50,
              y: 26,
              emoji: '🛕',
              label: 'Temple Tops',
              detailAge8:
                'The tallest temples poked up above the treetops. From the top, you could see the green forest for miles.',
              detailAge5: 'The temples were taller than the trees!',
            },
            {
              id: 'hs-trees',
              x: 14,
              y: 62,
              emoji: '🌳',
              label: 'Rainforest',
              detailAge8:
                'The rainforest is hot, wet, and full of life. Huge trees, vines, and plants grow everywhere.',
              detailAge5: 'The jungle is hot and rainy and very green!',
            },
          ],
          textAge8:
            'The Maya lived in what is now southern Mexico and Central America. They built amazing stone cities right in the rainforest. One big city was Tikal, in Guatemala. More than 50,000 people may have lived in and around it. Its tallest temple was about 230 feet high, taller than the trees!',
          textAge5:
            'The Maya built big stone cities in the jungle. One city was called Tikal. Its temples were taller than the trees!',
          funFact: 'Tap the temple and the trees above to explore!',
        },
        {
          id: 'my1-s2',
          title: 'Rainforest Animals',
          illustrationId: 'maya-rainforest',
          cameraFocus: 'left',
          widgetId: 'maya-rainforest-life',
          vocab: {
            term: 'Rainforest',
            pronunciation: 'RAYN-for-ist',
            meaningAge8: 'A thick, warm forest where it rains almost every day.',
            meaningAge5: 'A jungle where it rains a lot.',
          },
          textAge8:
            'The Maya shared their land with amazing animals. Jaguars hunted on the forest floor. Howler monkeys roared from the trees. Bright green quetzal birds flew past. The Maya thought the jaguar was very powerful, and kings wore jaguar skins.',
          textAge5:
            'Jaguars, monkeys, and bright birds lived near the Maya. Kings wore spotted jaguar skins!',
        },
        {
          id: 'my1-s3',
          title: 'Many Cities, Many Kings',
          illustrationId: 'maya-rainforest',
          cameraFocus: 'right',
          textAge8:
            'The Maya were not one big country with one ruler. There were many cities, and each had its own king. The cities traded with each other. Sometimes they were friends, and sometimes they fought. Wide white roads called sacbeob connected some cities.',
          textAge5:
            'There were lots of Maya cities. Each one had its own king. White stone roads joined some cities.',
          funFact: 'The word sacbe means “white road” in the Maya language Yucatec.',
        },
        {
          id: 'my1-s4',
          title: 'The Maya Are Still Here!',
          illustrationId: 'maya-rainforest',
          cameraFocus: 'center-zoom',
          textAge8:
            'By about the year 900, people left many big cities in the south. The forest slowly grew over them. But the Maya did not disappear! More than seven million Maya people live today. They live in Mexico, Guatemala, Belize, Honduras, and El Salvador. They speak about 30 Maya languages.',
          textAge5:
            'People left the old cities, and the jungle grew over them. But the Maya are still here! Millions of Maya people live there today.',
        },
      ],
      questions: [
        {
          id: 'my1-q1',
          cardId: 'maya-where',
          type: 'multiple-choice',
          promptAge8: 'Where did the ancient Maya build their cities?',
          promptAge5: 'Where did the Maya build cities?',
          hintAge8: 'It was hot, green, and rainy.',
          hintAge5: 'Think of a jungle!',
          options: [
            { id: 'a', labelAge8: 'In the rainforests of Mexico and Central America', labelAge5: 'In the jungle', emoji: '🌳' },
            { id: 'b', labelAge8: 'On icy mountains in Alaska', labelAge5: 'In the snow', emoji: '❄️' },
            { id: 'c', labelAge8: 'In the Sahara Desert', labelAge5: 'In the desert', emoji: '🏜️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! They built stone cities in the rainforests of southern Mexico and Central America.',
          explanationAge5: 'Yes! In the jungle!',
        },
        {
          id: 'my1-q2',
          cardId: 'maya-still-here',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Maya people all disappeared long ago.',
          promptAge5: 'Fact or Fib: There are no Maya people today.',
          correctBool: false,
          explanationAge8: 'Fib! More than seven million Maya people live today, and they speak about 30 Mayan languages.',
          explanationAge5: 'Fib! Millions of Maya people live today!',
        },
        {
          id: 'my1-q3',
          cardId: 'maya-jaguar',
          type: 'multiple-choice',
          promptAge8: 'Which powerful rainforest cat did Maya kings admire?',
          promptAge5: 'Which big cat lived in the jungle?',
          options: [
            { id: 'a', labelAge8: 'Lion', labelAge5: 'Lion', emoji: '🦁' },
            { id: 'b', labelAge8: 'Jaguar', labelAge5: 'Jaguar', emoji: '🐆' },
            { id: 'c', labelAge8: 'Snow leopard', labelAge5: 'Snow leopard', emoji: '🏔️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! The jaguar stood for power, and kings sometimes wore jaguar skins.',
          explanationAge5: 'Yes! The spotted jaguar!',
        },
        {
          id: 'my1-q4',
          cardId: 'maya-day1-match',
          type: 'match',
          promptAge8: 'Match each rainforest animal to its clue!',
          promptAge5: 'Match each animal!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🐆',
              leftAge8: 'Jaguar',
              leftAge5: 'Jaguar',
              rightAge8: 'A spotted cat that stood for power',
              rightAge5: 'A spotted big cat',
            },
            {
              id: 'm2',
              leftEmoji: '🐒',
              leftAge8: 'Howler monkey',
              leftAge5: 'Howler monkey',
              rightAge8: 'Roars loudly from the treetops',
              rightAge5: 'Very loud in the trees',
            },
            {
              id: 'm3',
              leftEmoji: '🦜',
              leftAge8: 'Quetzal',
              leftAge5: 'Quetzal',
              rightAge8: 'A bird with long shiny green tail feathers',
              rightAge5: 'A bright green bird',
            },
          ],
          explanationAge8: 'Jungle Explorer badge earned! Next, climb a giant Maya pyramid.',
          explanationAge5: 'Roar! You earned your Jungle Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '💵',
          title: 'A Bird on the Money',
          detailAge8:
            'Guatemala’s money is called the quetzal, named after the bird. The bird is on the country’s flag too.',
          detailAge5: 'Guatemala’s money is named after the quetzal bird!',
        },
        {
          emoji: '🛩️',
          title: 'Finding Lost Cities',
          detailAge8:
            'Today, scientists fly over the forest with lasers that can “see” through the trees. They have found thousands of hidden Maya buildings this way.',
          detailAge5: 'Scientists use special lasers to find hidden buildings under the trees!',
        },
        {
          emoji: '💧',
          title: 'Saving Water',
          detailAge8:
            'Some months had almost no rain. Maya cities built big stone-lined ponds called reservoirs to save rainwater for dry times.',
          detailAge5: 'The Maya saved rainwater in big ponds!',
        },
      ],
    },

    // ================= DAY 2: PYRAMIDS AND KINGS =================
    {
      id: 'maya-day-2',
      dayNumber: 2,
      title: 'Pyramids and Kings',
      subtitle: 'Giant stone temples and a boy who became king at 12',
      estimatedMinutes: 9,
      badgeEmoji: '🛕',
      badgeName: 'Pyramid Climber',
      locationLabel: 'Palenque and Chichén Itzá, Mexico',
      yearLabel: 'About 600 – 1000 CE',
      slides: [
        {
          id: 'my2-s1',
          title: 'Stairs to the Sky',
          illustrationId: 'maya-pyramid',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-stairs',
              x: 50,
              y: 62,
              emoji: '🪜',
              label: 'Steep Stairs',
              detailAge8:
                'The stairs were very steep. Priests and kings climbed them to reach the temple at the top.',
              detailAge5: 'The stairs went way up high!',
            },
            {
              id: 'hs-top',
              x: 50,
              y: 14,
              emoji: '🛖',
              label: 'Temple on Top',
              detailAge8:
                'A small stone room sat at the very top. It was a holy place for ceremonies.',
              detailAge5: 'A little temple sat on top.',
            },
          ],
          textAge8:
            'The Maya built tall pyramids with steep stairs. At the top was a small temple. Unlike Egypt’s pyramids, Maya pyramids had flat tops for ceremonies. Workers stacked stone and filled it with rubble. Then they covered it with smooth white plaster and often painted it red!',
          textAge5:
            'The Maya built tall pyramids with steep stairs. A little temple sat on top. Many were painted bright red!',
          funFact: 'Tap the stairs and the temple on top to explore!',
        },
        {
          id: 'my2-s2',
          title: 'A Pyramid Calendar',
          illustrationId: 'maya-pyramid',
          cameraFocus: 'left',
          simId: 'maya-snake-shadow',
          widgetId: 'maya-pyramid-tour',
          textAge8:
            'At Chichén Itzá stands a pyramid called El Castillo. It has four stairways with 91 steps each. Add one more step at the top, and you get 365. That is the number of days in a year! Twice a year, the sun makes a shadow that looks like a snake sliding down the stairs.',
          textAge5:
            'One pyramid has 365 steps, one for each day of the year! Sometimes its shadow looks like a giant snake!',
        },
        {
          id: 'my2-s3',
          title: 'Pakal the Great',
          illustrationId: 'maya-pyramid',
          cameraFocus: 'right',
          vocab: {
            term: 'Ruler',
            pronunciation: 'ROO-ler',
            meaningAge8: 'A person, like a king or queen, who is in charge of a place.',
            meaningAge5: 'The person in charge, like a king.',
          },
          textAge8:
            'In the city of Palenque, a boy named Pakal became king in 615. He was only 12 years old! He ruled for 68 years and lived to be about 80. Under Pakal, Palenque built beautiful palaces and temples. People still call him Pakal the Great.',
          textAge5:
            'A boy named Pakal became king when he was only 12! He ruled for a very long time.',
        },
        {
          id: 'my2-s4',
          title: 'A Hidden Tomb',
          illustrationId: 'maya-pyramid',
          cameraFocus: 'center-zoom',
          textAge8:
            'Pakal had a tall pyramid built over his tomb. It is called the Temple of the Inscriptions. Its stone walls are carved with lots of Maya writing. In 1952, explorers found a secret stairway inside it. At the bottom was Pakal’s tomb, with a green jade mask!',
          textAge5:
            'Explorers found a secret stairway inside Pakal’s pyramid. At the bottom was his tomb with a green jade mask!',
          funFact: 'Jade was more valuable to the Maya than gold.',
        },
      ],
      questions: [
        {
          id: 'my2-q1',
          cardId: 'maya-flat-top',
          type: 'multiple-choice',
          promptAge8: 'What was at the top of most Maya pyramids?',
          promptAge5: 'What was on top of the pyramid?',
          options: [
            { id: 'a', labelAge8: 'A sharp point', labelAge5: 'A sharp point', emoji: '🔺' },
            { id: 'b', labelAge8: 'A swimming pool', labelAge5: 'A pool', emoji: '🏊' },
            { id: 'c', labelAge8: 'A small temple on a flat top', labelAge5: 'A little temple', emoji: '🛕' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Maya pyramids had flat tops with a small temple for ceremonies.',
          explanationAge5: 'Yes! A little temple!',
        },
        {
          id: 'my2-q2',
          cardId: 'maya-365-steps',
          type: 'true-false',
          promptAge8: 'Fact or Fib: El Castillo has 365 steps, one for each day of the year.',
          promptAge5: 'Fact or Fib: One pyramid has a step for every day of the year.',
          correctBool: true,
          explanationAge8: 'Fact! Four stairways of 91 steps, plus one at the top, make 365.',
          explanationAge5: 'Fact! 365 steps!',
        },
        {
          id: 'my2-q3',
          cardId: 'maya-pakal-age',
          type: 'multiple-choice',
          promptAge8: 'How old was Pakal when he became king of Palenque?',
          promptAge5: 'How old was Pakal when he became king?',
          hintAge8: 'He was a kid, not a grown-up.',
          hintAge5: 'He was just a kid!',
          options: [
            { id: 'a', labelAge8: '12', labelAge5: '12', emoji: '👦' },
            { id: 'b', labelAge8: '40', labelAge5: '40', emoji: '🧔' },
            { id: 'c', labelAge8: '75', labelAge5: '75', emoji: '👴' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Pakal became king at 12 in the year 615 and ruled for 68 years.',
          explanationAge5: 'Yes! Only 12!',
        },
        {
          id: 'my2-q4',
          cardId: 'maya-day2-match',
          type: 'match',
          promptAge8: 'Match each place to what you find there!',
          promptAge5: 'Match each place!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🐍',
              leftAge8: 'El Castillo',
              leftAge5: 'El Castillo',
              rightAge8: 'A pyramid with a snake-shaped shadow',
              rightAge5: 'The snake shadow pyramid',
            },
            {
              id: 'm2',
              leftEmoji: '🎭',
              leftAge8: 'Temple of the Inscriptions',
              leftAge5: 'Pakal’s pyramid',
              rightAge8: 'Pakal’s tomb with a jade mask',
              rightAge5: 'The green mask tomb',
            },
            {
              id: 'm3',
              leftEmoji: '🌳',
              leftAge8: 'Tikal',
              leftAge5: 'Tikal',
              rightAge8: 'A huge city in Guatemala’s rainforest',
              rightAge5: 'A jungle city',
            },
          ],
          explanationAge8: 'Pyramid Climber badge earned! Next, learn to read and count like the Maya.',
          explanationAge5: 'Way up high! You earned your Pyramid Climber badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🪆',
          title: 'Pyramids Inside Pyramids',
          detailAge8:
            'The Maya often built new pyramids right over old ones, like nesting dolls. Inside El Castillo is an older, smaller pyramid.',
          detailAge5: 'Some pyramids have a smaller pyramid hidden inside!',
        },
        {
          emoji: '👏',
          title: 'Chirping Stairs',
          detailAge8:
            'If you clap in front of El Castillo’s stairs, the echo sounds a bit like a bird’s chirp. Some people think it sounds like a quetzal.',
          detailAge5: 'Clap at the pyramid and it chirps back like a bird!',
        },
        {
          emoji: '👑',
          title: 'Queens Too',
          detailAge8:
            'Some Maya cities had powerful queens. Pakal’s own mother, Lady Sak K’uk’, ruled Palenque for a few years before him.',
          detailAge5: 'Pakal’s mom was a queen who ruled before him!',
        },
      ],
    },

    // ================= DAY 3: WRITING AND NUMBERS =================
    {
      id: 'maya-day-3',
      dayNumber: 3,
      title: 'Picture Writing and Zero',
      subtitle: 'Glyphs, bark-paper books, and dots, bars, and shells',
      estimatedMinutes: 9,
      badgeEmoji: '🐚',
      badgeName: 'Number Wizard',
      locationLabel: 'Maya cities across the region',
      yearLabel: 'About 300 BCE – 1500s CE',
      slides: [
        {
          id: 'my3-s1',
          title: 'Writing in Glyphs',
          illustrationId: 'maya-glyphs',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-stela',
              x: 21,
              y: 46,
              emoji: '🗿',
              label: 'Carved Stone',
              detailAge8:
                'Tall carved stones called stelae told about kings, battles, and important dates.',
              detailAge5: 'Tall stones had stories carved on them!',
            },
            {
              id: 'hs-book',
              x: 68,
              y: 60,
              emoji: '📖',
              label: 'Folding Book',
              detailAge8:
                'Maya books folded like an accordion. They were painted on paper made from tree bark.',
              detailAge5: 'Their books folded up like a fan!',
            },
          ],
          vocab: {
            term: 'Glyph',
            pronunciation: 'GLIF',
            meaningAge8: 'A picture sign that stands for a word or a sound.',
            meaningAge5: 'A little picture that is part of writing.',
          },
          textAge8:
            'The Maya had a full writing system. They used about 800 signs called glyphs. Some glyphs stood for whole words. Others stood for sounds. Scribes carved glyphs on stone and painted them in books. It is one of the few writing systems invented in the Americas.',
          textAge5:
            'The Maya wrote with little pictures called glyphs. They carved them in stone and painted them in books.',
          funFact: 'Tap the carved stone and the book above to explore!',
        },
        {
          id: 'my3-s2',
          title: 'Only Four Books Left',
          illustrationId: 'maya-glyphs',
          cameraFocus: 'left',
          textAge8:
            'The Maya made many books, called codices. In the 1500s, Spanish invaders came. They burned many Maya books because they did not understand them. Today only four old Maya books are known to survive. One of them is kept in Dresden, Germany.',
          textAge5:
            'The Maya made lots of books. Sadly, many were burned long ago. Only four are left today.',
        },
        {
          id: 'my3-s3',
          title: 'Dots, Bars, and a Shell',
          illustrationId: 'maya-glyphs',
          cameraFocus: 'right',
          widgetId: 'maya-number-maker',
          textAge8:
            'Maya numbers were easy to write. A dot meant 1. A bar meant 5. So three dots on top of two bars made 13. And a shell meant zero! The Maya were one of the first peoples in the world to use a sign for zero.',
          textAge5:
            'Maya numbers used dots and bars. A dot is 1. A bar is 5. A shell means zero!',
          funFact: 'People in Europe did not use a zero until hundreds of years later.',
        },
        {
          id: 'my3-s4',
          title: 'Counting by Twenties',
          illustrationId: 'maya-glyphs',
          cameraFocus: 'center-zoom',
          textAge8:
            'We count in groups of ten, maybe because we have ten fingers. The Maya counted in groups of twenty. Maybe they used fingers and toes! They stacked numbers in levels, from bottom to top. Each level up was worth twenty times more.',
          textAge5:
            'We count by tens. The Maya counted by twenties. Maybe they used their fingers and toes!',
        },
      ],
      questions: [
        {
          id: 'my3-q1',
          cardId: 'maya-zero-shell',
          type: 'multiple-choice',
          promptAge8: 'What sign did the Maya use for zero?',
          promptAge5: 'What meant zero?',
          hintAge8: 'You might find it on a beach.',
          hintAge5: 'It comes from the beach!',
          options: [
            { id: 'a', labelAge8: 'A shell', labelAge5: 'A shell', emoji: '🐚' },
            { id: 'b', labelAge8: 'A star', labelAge5: 'A star', emoji: '⭐' },
            { id: 'c', labelAge8: 'A heart', labelAge5: 'A heart', emoji: '❤️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! A shell meant zero. The Maya were among the first people to use a zero.',
          explanationAge5: 'Yes! A shell!',
        },
        {
          id: 'my3-q2',
          cardId: 'maya-bar-five',
          type: 'multiple-choice',
          promptAge8: 'In Maya numbers, what does one bar stand for?',
          promptAge5: 'What does a bar mean?',
          options: [
            { id: 'a', labelAge8: '1', labelAge5: '1', emoji: '1️⃣' },
            { id: 'b', labelAge8: '5', labelAge5: '5', emoji: '🖐️' },
            { id: 'c', labelAge8: '100', labelAge5: '100', emoji: '💯' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! A bar is 5 and a dot is 1. Two bars and three dots make 13.',
          explanationAge5: 'Yes! A bar is 5, like five fingers!',
        },
        {
          id: 'my3-q3',
          cardId: 'maya-four-books',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Thousands of old Maya books still survive today.',
          promptAge5: 'Fact or Fib: Lots of old Maya books are still around.',
          correctBool: false,
          explanationAge8: 'Fib! Many were burned in the 1500s. Only four old Maya books are known to survive.',
          explanationAge5: 'Fib! Only four are left.',
        },
        {
          id: 'my3-q4',
          cardId: 'maya-day3-match',
          type: 'match',
          promptAge8: 'Match each Maya sign to its number!',
          promptAge5: 'Match each sign!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '⚫',
              leftAge8: 'A dot',
              leftAge5: 'A dot',
              rightAge8: 'One',
              rightAge5: 'One',
            },
            {
              id: 'm2',
              leftEmoji: '➖',
              leftAge8: 'A bar',
              leftAge5: 'A bar',
              rightAge8: 'Five',
              rightAge5: 'Five',
            },
            {
              id: 'm3',
              leftEmoji: '🐚',
              leftAge8: 'A shell',
              leftAge5: 'A shell',
              rightAge8: 'Zero',
              rightAge5: 'Zero',
            },
          ],
          explanationAge8: 'Number Wizard badge earned! Next, watch the stars with the Maya.',
          explanationAge5: 'So smart! You earned your Number Wizard badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🔍',
          title: 'Cracking the Code',
          detailAge8:
            'For hundreds of years, no one could read Maya glyphs. In the 1950s to 1980s, experts finally figured out that many glyphs stand for sounds. Now most Maya writing can be read.',
          detailAge5: 'Experts learned to read Maya writing again!',
        },
        {
          emoji: '🌳',
          title: 'Bark Paper',
          detailAge8:
            'Maya paper was made from the inner bark of fig trees. It was pounded flat and coated with a thin white layer to paint on.',
          detailAge5: 'Maya paper was made from tree bark!',
        },
        {
          emoji: '🖋️',
          title: 'Royal Scribes',
          detailAge8:
            'Scribes were important people. Some were even princes. Their paint pots have been found in royal tombs.',
          detailAge5: 'Writers were very important to the Maya!',
        },
      ],
    },

    // ================= DAY 4: CALENDARS AND STARS =================
    {
      id: 'maya-day-4',
      dayNumber: 4,
      title: 'Calendars and Stars',
      subtitle: 'Sky watchers, Venus, and calendars that fit together like gears',
      estimatedMinutes: 9,
      badgeEmoji: '🔭',
      badgeName: 'Star Watcher',
      locationLabel: 'El Caracol, Chichén Itzá, Mexico',
      yearLabel: 'About 900 – 1000 CE',
      slides: [
        {
          id: 'my4-s1',
          title: 'Watching the Sky',
          illustrationId: 'maya-stars',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-tower',
              x: 50,
              y: 40,
              emoji: '🏛️',
              label: 'Round Tower',
              detailAge8:
                'This round building at Chichén Itzá is called El Caracol. It has windows that line up with Venus and the sun on special days.',
              detailAge5: 'A round tower for watching the sky!',
            },
            {
              id: 'hs-venus',
              x: 80,
              y: 18,
              emoji: '✨',
              label: 'Venus',
              detailAge8:
                'Venus is the brightest light in the night sky after the Moon. The Maya tracked it very closely.',
              detailAge5: 'Venus is a very bright light in the sky.',
            },
          ],
          textAge8:
            'The Maya watched the sky night after night. They had no telescopes, only their eyes. They carefully wrote down where the sun, Moon, and Venus moved. They used this to plan planting, festivals, and important events. At Chichén Itzá, a round tower helped them watch the sky.',
          textAge5:
            'The Maya watched the stars and planets every night. They used just their eyes!',
          funFact: 'Tap the tower and Venus above to explore!',
        },
        {
          id: 'my4-s2',
          title: 'Two Calendars at Once',
          illustrationId: 'maya-stars',
          cameraFocus: 'left',
          widgetId: 'maya-calendar-wheels',
          vocab: {
            term: 'Calendar',
            pronunciation: 'KAL-en-der',
            meaningAge8: 'A way to count and name the days of the year.',
            meaningAge5: 'A way to keep track of days.',
          },
          textAge8:
            'The Maya used two calendars at the same time. One had 260 days and was used for ceremonies. The other had 365 days, like ours. Picture them as two gears turning together. The same pair of dates came back only once every 52 years!',
          textAge5:
            'The Maya had two calendars that turned together like gears. One had 260 days. One had 365 days.',
        },
        {
          id: 'my4-s3',
          title: 'Planting by the Sky',
          illustrationId: 'maya-stars',
          cameraFocus: 'right',
          textAge8:
            'Farmers needed to know when the rainy season would come. The calendar told them when to clear fields and when to plant corn. Corn was the most important food. The Maya even had a corn god! Many Maya farmers still plant corn today.',
          textAge5:
            'The calendar told farmers when to plant corn. Corn was the most important food!',
          funFact: 'Some Maya towns still keep the 260-day calendar today.',
        },
        {
          id: 'my4-s4',
          title: 'The Long Count',
          illustrationId: 'maya-stars',
          cameraFocus: 'center-zoom',
          textAge8:
            'The Maya also had a Long Count. It counted every day since a starting day thousands of years before. One big cycle of the Long Count ended in December 2012. Some people thought that meant the world would end. It didn’t! It was just like a car’s odometer rolling over.',
          textAge5:
            'The Maya had a very long calendar. It rolled over in 2012, like a counter going back to zero. Nothing bad happened!',
        },
      ],
      questions: [
        {
          id: 'my4-q1',
          cardId: 'maya-eyes-only',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Maya watched the sky without telescopes.',
          promptAge5: 'Fact or Fib: The Maya watched the stars with just their eyes.',
          correctBool: true,
          explanationAge8: 'Fact! They used only their eyes and careful notes over many years.',
          explanationAge5: 'Fact! Just their eyes!',
        },
        {
          id: 'my4-q2',
          cardId: 'maya-two-calendars',
          type: 'multiple-choice',
          promptAge8: 'How many days were in the Maya calendar used for ceremonies?',
          promptAge5: 'How many days were in the special calendar?',
          hintAge8: 'It is less than 365.',
          hintAge5: 'It is less than a year.',
          options: [
            { id: 'a', labelAge8: '7', labelAge5: '7', emoji: '📅' },
            { id: 'b', labelAge8: '260', labelAge5: '260', emoji: '⚙️' },
            { id: 'c', labelAge8: '1,000', labelAge5: '1,000', emoji: '🔢' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! The ceremony calendar had 260 days. The other had 365.',
          explanationAge5: 'Yes! 260 days!',
        },
        {
          id: 'my4-q3',
          cardId: 'maya-2012',
          type: 'multiple-choice',
          promptAge8: 'What really happened when a Long Count cycle ended in 2012?',
          promptAge5: 'What happened in 2012?',
          options: [
            { id: 'a', labelAge8: 'The world ended', labelAge5: 'The world ended', emoji: '💥' },
            { id: 'b', labelAge8: 'Nothing bad. A new cycle simply began', labelAge5: 'Nothing bad happened', emoji: '😌' },
            { id: 'c', labelAge8: 'The Moon fell down', labelAge5: 'The Moon fell', emoji: '🌕' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! It was like a counter rolling over to start again. The world kept going!',
          explanationAge5: 'Yes! Nothing bad happened!',
        },
        {
          id: 'my4-q4',
          cardId: 'maya-day4-match',
          type: 'match',
          promptAge8: 'Match each sky clue to what it means!',
          promptAge5: 'Match each one!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '✨',
              leftAge8: 'Venus',
              leftAge5: 'Venus',
              rightAge8: 'A bright planet the Maya tracked closely',
              rightAge5: 'A bright planet',
            },
            {
              id: 'm2',
              leftEmoji: '🏛️',
              leftAge8: 'El Caracol',
              leftAge5: 'El Caracol',
              rightAge8: 'A round tower for watching the sky',
              rightAge5: 'A sky-watching tower',
            },
            {
              id: 'm3',
              leftEmoji: '🌽',
              leftAge8: 'Corn',
              leftAge5: 'Corn',
              rightAge8: 'The food planted by the calendar',
              rightAge5: 'The most important food',
            },
          ],
          explanationAge8: 'Star Watcher badge earned! Next, drink chocolate and play the Maya ball game.',
          explanationAge5: 'Twinkle twinkle! You earned your Star Watcher badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🐌',
          title: 'The Snail Tower',
          detailAge8:
            'El Caracol means “the snail” in Spanish. It got that name because of the winding staircase inside the tower.',
          detailAge5: 'El Caracol means “the snail” because its stairs twist around!',
        },
        {
          emoji: '📅',
          title: 'A Venus Table',
          detailAge8:
            'One old Maya book, the Dresden Codex, has pages that predict where Venus will appear. Their math was amazingly close.',
          detailAge5: 'An old Maya book shows when Venus would appear!',
        },
        {
          emoji: '🌑',
          title: 'Eclipse Warnings',
          detailAge8:
            'The Maya also kept tables that warned when an eclipse might happen, when the Moon blocks the sun or Earth’s shadow covers the Moon.',
          detailAge5: 'The Maya could tell when the sky would go dark!',
        },
      ],
    },

    // ================= DAY 5: CHOCOLATE, CORN, AND THE BALL GAME =================
    {
      id: 'maya-day-5',
      dayNumber: 5,
      title: 'Chocolate and the Ball Game',
      subtitle: 'Cacao beans as money, frothy chocolate, and a hip-bumping game',
      estimatedMinutes: 10,
      badgeEmoji: '🍫',
      badgeName: 'Maya Master',
      locationLabel: 'Maya cities and villages, then and now',
      yearLabel: 'Ancient times to today',
      slides: [
        {
          id: 'my5-s1',
          title: 'Chocolate Drinks',
          illustrationId: 'maya-ballgame',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-cacao',
              x: 10,
              y: 70,
              emoji: '🫘',
              label: 'Cacao Pods',
              detailAge8:
                'Cacao pods grow right on the trunk of the cacao tree. Inside are seeds we call cacao beans.',
              detailAge5: 'Chocolate comes from big pods on a tree!',
            },
            {
              id: 'hs-court',
              x: 62,
              y: 50,
              emoji: '🏟️',
              label: 'Ball Court',
              detailAge8:
                'Ball courts had long sloped walls on each side. Crowds watched from the top.',
              detailAge5: 'This is where they played the ball game!',
            },
          ],
          textAge8:
            'Chocolate comes from the seeds of the cacao tree. The Maya roasted and ground the seeds and mixed them with water. They poured it from cup to cup to make it frothy. Sometimes they added chili pepper or vanilla. It was bitter, not sweet like candy bars!',
          textAge5:
            'The Maya made chocolate drinks from cacao beans. They poured it back and forth to make it foamy. It was not sweet!',
          funFact: 'Tap the cacao pods and the ball court above to explore!',
        },
        {
          id: 'my5-s2',
          title: 'Money That Grew on Trees',
          illustrationId: 'maya-ballgame',
          cameraFocus: 'left',
          widgetId: 'maya-cacao-steps',
          textAge8:
            'Cacao beans were so valuable that people used them as money. In the 1500s, you could buy a turkey for about 100 cacao beans! Some sneaky people even made fake beans out of clay. Archaeologists have found some of these fakes.',
          textAge5:
            'People used cacao beans like money! 100 beans could buy a turkey. Some people made fake beans out of clay!',
        },
        {
          id: 'my5-s3',
          title: 'The Ball Game',
          illustrationId: 'maya-ballgame',
          cameraFocus: 'right',
          vocab: {
            term: 'Rubber',
            pronunciation: 'RUB-er',
            meaningAge8: 'A bouncy material made from the sap of a tree.',
            meaningAge5: 'Bouncy stuff that comes from trees.',
          },
          textAge8:
            'The Maya played a fast ball game. The heavy ball was made of rubber from tree sap. Players could not use their hands or feet. They bounced the ball off their hips! Some courts had stone rings high on the walls. Getting the ball through a ring was very rare.',
          textAge5:
            'The Maya played a game with a bouncy rubber ball. They had to hit it with their hips, not their hands!',
          funFact: 'People in this part of the world made bouncy rubber balls more than 3,000 years before rubber car tires were invented.',
        },
        {
          id: 'my5-s4',
          title: 'Maya Life Today',
          illustrationId: 'maya-ballgame',
          cameraFocus: 'center-zoom',
          textAge8:
            'Many Maya traditions are still alive. Maya families still grow corn, beans, and squash. Weavers make bright cloth with patterns that are hundreds of years old. Children learn Mayan languages at home. And some people even play a version of the old ball game!',
          textAge5:
            'Maya families today still grow corn and weave colorful cloth. Some kids speak Mayan languages at home!',
        },
      ],
      questions: [
        {
          id: 'my5-q1',
          cardId: 'maya-chocolate-taste',
          type: 'multiple-choice',
          promptAge8: 'How did the Maya chocolate drink taste?',
          promptAge5: 'How did Maya chocolate taste?',
          hintAge8: 'They sometimes added chili pepper.',
          hintAge5: 'It was not like candy.',
          options: [
            { id: 'a', labelAge8: 'Bitter and frothy, sometimes spicy', labelAge5: 'Bitter and foamy', emoji: '🌶️' },
            { id: 'b', labelAge8: 'Super sweet like a candy bar', labelAge5: 'Very sweet', emoji: '🍬' },
            { id: 'c', labelAge8: 'Salty like the ocean', labelAge5: 'Salty', emoji: '🧂' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! It was bitter and frothy, and sometimes flavored with chili or vanilla.',
          explanationAge5: 'Yes! Bitter and foamy!',
        },
        {
          id: 'my5-q2',
          cardId: 'maya-cacao-money',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Cacao beans were used as money.',
          promptAge5: 'Fact or Fib: People paid for things with cacao beans.',
          correctBool: true,
          explanationAge8: 'Fact! In the 1500s, about 100 beans could buy a turkey.',
          explanationAge5: 'Fact! Beans were money!',
        },
        {
          id: 'my5-q3',
          cardId: 'maya-ballgame-hips',
          type: 'multiple-choice',
          promptAge8: 'In the Maya ball game, players mostly hit the ball with their...',
          promptAge5: 'What did players hit the ball with?',
          options: [
            { id: 'a', labelAge8: 'Hands', labelAge5: 'Hands', emoji: '✋' },
            { id: 'b', labelAge8: 'Hips', labelAge5: 'Hips', emoji: '🕺' },
            { id: 'c', labelAge8: 'Heads only', labelAge5: 'Heads', emoji: '🙆' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! They bounced the heavy rubber ball off their hips.',
          explanationAge5: 'Yes! Bump it with your hips!',
        },
        {
          id: 'my5-q4',
          cardId: 'maya-chocolate-order',
          type: 'order',
          promptAge8: 'Put the steps for making a Maya chocolate drink in order!',
          promptAge5: 'Put the chocolate steps in order!',
          hintAge8: 'Start at the tree. End with foam.',
          hintAge5: 'Start with the tree!',
          orderItems: [
            { id: 'o1', labelAge8: 'Pick the pods from the cacao tree', labelAge5: 'Pick the pods', emoji: '🌳' },
            { id: 'o2', labelAge8: 'Dry and roast the beans', labelAge5: 'Roast the beans', emoji: '🔥' },
            { id: 'o3', labelAge8: 'Grind the beans and mix with water', labelAge5: 'Grind and mix', emoji: '🥣' },
            { id: 'o4', labelAge8: 'Pour from cup to cup to make foam', labelAge5: 'Make it foamy', emoji: '🫗' },
          ],
          explanationAge8: 'Maya Master badge earned! You finished the Ancient Maya world!',
          explanationAge5: 'Yum! You earned your Maya Master badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌽',
          title: 'People of Corn',
          detailAge8:
            'In the Popol Vuh, a famous Maya story from Guatemala, the gods made the first people out of corn dough.',
          detailAge5: 'A Maya story says the first people were made from corn!',
        },
        {
          emoji: '🔤',
          title: 'A Maya Word',
          detailAge8:
            'Our word “chocolate” probably comes from Nahuatl, an Aztec language. The Maya word for cacao was “kakaw.”',
          detailAge5: 'The Maya called cacao “kakaw”!',
        },
        {
          emoji: '🧵',
          title: 'Woven Stories',
          detailAge8:
            'Maya weavers use a backstrap loom tied around their waist. The patterns can show which town a weaver comes from.',
          detailAge5: 'Maya weavers make cloth with bright patterns!',
        },
      ],
    },
  ],
};
