import type { HistorySegment } from '../../types/history';

export const mesopotamiaSegment: HistorySegment = {
  id: 'mesopotamia',
  title: 'Mesopotamia: The First Cities',
  era: 'About 3500 – 539 BCE',
  yearsAgoLabel: 'About 2,500 to 5,500 years ago',
  regionLabel: 'Iraq today • Between the Tigris and Euphrates Rivers',
  subtitle: 'Two Great Rivers, the First Cities, Writing on Clay, King Hammurabi’s Laws, and Blue Babylon',
  emoji: '🧱',
  themeColor: '#b45309',
  accentColor: '#1d4ed8',
  gradient: 'linear-gradient(135deg, #7c2d12 0%, #d97706 55%, #1d4ed8 100%)',
  heroIllustrationId: 'meso-ziggurat',
  descriptionAge8:
    'Travel to the land between two rivers, where some of the first cities in the world grew up. Water a barley field, climb a stepped tower for the moon god, press wedges into clay at scribe school, read a king’s laws, and walk through a shiny blue gate guarded by dragons.',
  descriptionAge5:
    'Visit the land between two rivers! People built big cities out of mud, wrote on clay, and made a shiny blue gate with dragons on it.',
  missions: [
    // ================= DAY 1: THE LAND BETWEEN TWO RIVERS =================
    {
      id: 'meso-day-1',
      dayNumber: 1,
      title: 'The Land Between Two Rivers',
      subtitle: 'Where water, mud, and hard work turned dry land green',
      estimatedMinutes: 9,
      badgeEmoji: '🌾',
      badgeName: 'River Farmer',
      locationLabel: 'Southern Mesopotamia, in Iraq today',
      yearLabel: 'About 3500 BCE',
      slides: [
        {
          id: 'me1-s1',
          title: 'Two Great Rivers',
          illustrationId: 'meso-rivers',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-river',
              x: 27,
              y: 66,
              emoji: '🏞️',
              label: 'One River',
              detailAge8:
                'The two rivers are the Tigris and the Euphrates. Say them like this: TIE-gris and yoo-FRAY-teez.',
              detailAge5: 'Here is one big river. Can you find the other one?',
            },
            {
              id: 'hs-boat',
              x: 86,
              y: 73,
              emoji: '🛶',
              label: 'Reed Boat',
              detailAge8: 'Reeds are tall plants that grow by the water. People tied them together to make boats.',
              detailAge5: 'This boat is made of tall plants tied together!',
            },
          ],
          vocab: {
            term: 'Mesopotamia',
            pronunciation: 'mess-uh-puh-TAY-mee-uh',
            meaningAge8: 'A very old land between two rivers. Its name means “between the rivers.”',
            meaningAge5: 'The land between two rivers.',
          },
          textAge8:
            'Mesopotamia is a long name. It means the land between the rivers. The two rivers are the Tigris and the Euphrates. Most of this land is in Iraq today. More than 5,000 years ago, people here built some of the first cities in the world!',
          textAge5:
            'Long, long ago, people lived between two big rivers. The land is called Mesopotamia. They built some of the first cities ever!',
          funFact: 'Tap the river and the boat above to explore!',
        },
        {
          id: 'me1-s2',
          title: 'Water for the Fields',
          illustrationId: 'meso-fields',
          cameraFocus: 'center-zoom',
          simId: 'meso-water-the-barley',
          vocab: {
            term: 'Canal',
            pronunciation: 'kuh-NAL',
            meaningAge8: 'A long ditch that people dig to carry water.',
            meaningAge5: 'A long ditch full of water.',
          },
          textAge8:
            'It did not rain much here. So farmers dug long ditches called canals. The canals carried river water to the fields. Gates let the water in or kept it out. With too little water, the plants dried up. With too much, they drowned. Farmers had to watch the water every day.',
          textAge5:
            'It did not rain much. So farmers dug long ditches to bring water from the river. Now the plants could drink!',
        },
        {
          id: 'me1-s3',
          title: 'Barley, Dates, and Sheep',
          illustrationId: 'meso-fields',
          cameraFocus: 'wide',
          widgetId: 'meso-farm-life',
          textAge8:
            'The wet, muddy soil was great for farming. The main plant was barley. People ground it up to make flat bread. Tall palm trees gave sweet dates. Sheep gave wool for warm clothes. Farms grew so much food that some people could stop farming and do other jobs.',
          textAge5:
            'Farmers grew barley to make bread. They picked sweet dates from palm trees. They kept fluffy sheep for wool!',
        },
        {
          id: 'me1-s4',
          title: 'Houses of Mud and Reeds',
          illustrationId: 'meso-rivers',
          cameraFocus: 'left',
          textAge8:
            'There were not many big trees or stones here. But there was plenty of mud! Workers pressed mud into blocks. The hot sun dried the blocks into bricks. By the water, people tied tall reeds together to make houses. Some people in Iraq still build with reeds today!',
          textAge5:
            'How do you build a house with no wood and no stone? Use mud! The sun dried the mud into bricks. Some houses were made of tall reeds.',
          funFact: 'Dogs and people sometimes stepped on wet bricks. We can still see their footprints!',
        },
      ],
      questions: [
        {
          id: 'me1-q1',
          cardId: 'meso-two-rivers',
          type: 'multiple-choice',
          promptAge8: 'What does the name Mesopotamia mean?',
          promptAge5: 'Mesopotamia was the land between two...',
          hintAge8: 'Think of what was on each side of the land.',
          hintAge5: 'They are long and wet.',
          options: [
            { id: 'a', labelAge8: 'Between the rivers', labelAge5: 'Rivers', emoji: '🏞️' },
            { id: 'b', labelAge8: 'On top of the mountains', labelAge5: 'Mountains', emoji: '⛰️' },
            { id: 'c', labelAge8: 'Under the volcano', labelAge5: 'Volcanoes', emoji: '🌋' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Mesopotamia means the land between the rivers. They are the Tigris and the Euphrates.',
          explanationAge5: 'Mesopotamia was between two big rivers!',
        },
        {
          id: 'me1-q2',
          cardId: 'meso-canals',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Farmers dug canals to bring river water to their fields.',
          promptAge5: 'Fact or Fib: Farmers dug long ditches to bring water to the plants.',
          correctBool: true,
          explanationAge8: 'Fact! It did not rain much, so canals carried water from the rivers.',
          explanationAge5: 'Fact! The ditches brought water from the river.',
        },
        {
          id: 'me1-q3',
          cardId: 'meso-mud-brick',
          type: 'multiple-choice',
          promptAge8: 'What did people here use to make most of their bricks?',
          promptAge5: 'What were the bricks made of?',
          hintAge8: 'There was plenty of it near the rivers.',
          hintAge5: 'It is squishy and brown.',
          options: [
            { id: 'a', labelAge8: 'Ice from the mountains', labelAge5: 'Ice', emoji: '🧊' },
            { id: 'b', labelAge8: 'Mud dried in the sun', labelAge5: 'Mud', emoji: '🟫' },
            { id: 'c', labelAge8: 'Gold from the river', labelAge5: 'Gold', emoji: '🪙' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Workers pressed mud into blocks, and the hot sun dried them into bricks.',
          explanationAge5: 'Mud! The sun dried it into hard bricks.',
        },
        {
          id: 'me1-q4',
          cardId: 'meso-day1-match',
          type: 'match',
          promptAge8: 'Match each plant or animal to what it gave people!',
          promptAge5: 'Match each one!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🌾',
              leftAge8: 'Barley',
              leftAge5: 'Barley',
              rightAge8: 'Grain for flat bread',
              rightAge5: 'Bread',
            },
            {
              id: 'm2',
              leftEmoji: '🌴',
              leftAge8: 'Palm trees',
              leftAge5: 'Palm trees',
              rightAge8: 'Sweet dates to eat',
              rightAge5: 'Sweet dates',
            },
            {
              id: 'm3',
              leftEmoji: '🐑',
              leftAge8: 'Sheep',
              leftAge5: 'Sheep',
              rightAge8: 'Wool for clothes',
              rightAge5: 'Warm wool',
            },
          ],
          explanationAge8: 'Barley made bread, palm trees gave dates, and sheep gave wool. Next, visit a giant city!',
          explanationAge5: 'Bread, dates, and wool! Next, we visit a big city.',
        },
      ],
      deepFacts: [
        {
          emoji: '🐾',
          title: 'Paw Prints in the Bricks',
          detailAge8:
            'Mud bricks were left on the ground to dry. Sometimes a dog walked right over them! Archaeologists still find the paw prints today.',
          detailAge5: 'A dog walked on a wet brick long ago. We can still see its paw prints!',
        },
        {
          emoji: '🐂',
          title: 'A Plow That Planted Seeds',
          detailAge8:
            'Farmers added a funnel to their plow. As the oxen pulled it along, seeds dropped down the funnel and into the soil.',
          detailAge5: 'Oxen pulled a plow that dropped seeds into the ground!',
        },
        {
          emoji: '🐭',
          title: 'Mongoose on Guard',
          detailAge8:
            'Mice love to eat grain. So people kept mongooses to guard the food. A mongoose is a small, quick animal that is great at catching mice.',
          detailAge5: 'Quick little animals called mongooses chased the mice away from the food!',
        },
      ],
    },

    // ================= DAY 2: THE FIRST CITIES =================
    {
      id: 'meso-day-2',
      dayNumber: 2,
      title: 'The First Cities',
      subtitle: 'Busy Uruk, a tower for the moon god, and a very old board game',
      estimatedMinutes: 9,
      badgeEmoji: '🏙️',
      badgeName: 'City Explorer',
      locationLabel: 'The cities of Uruk and Ur',
      yearLabel: 'About 3200 – 2100 BCE',
      slides: [
        {
          id: 'me2-s1',
          title: 'Welcome to Uruk!',
          illustrationId: 'meso-city',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-temple',
              x: 65,
              y: 22,
              emoji: '🛕',
              label: 'White Temple',
              detailAge8: 'Temples stood high up, so everyone in the city could see them.',
              detailAge5: 'The temple is up high, so everyone can see it!',
            },
            {
              id: 'hs-potter',
              x: 84,
              y: 74,
              emoji: '🏺',
              label: 'Potter’s Wheel',
              detailAge8:
                'A potter spins wet clay on a wheel to shape it into a round pot. Potters here were some of the first people to use a wheel.',
              detailAge5: 'Spin, spin, spin! The wheel helps make a round pot.',
            },
          ],
          textAge8:
            'About 5,000 years ago, Uruk was the biggest city in the world. As many as 50,000 people may have lived there! A long wall went all around it. People had many jobs. Some made pots or cloth. Some built temples. Others traded for wood and stone from far away.',
          textAge5:
            'Uruk was a very big city. It had a long wall all around it. People made pots, wove cloth, and built temples!',
          funFact: 'You say Uruk like this: OO-rook. Tap the temple and the potter’s wheel to explore!',
        },
        {
          id: 'me2-s2',
          title: 'A Tower for the Moon God',
          illustrationId: 'meso-ziggurat',
          cameraFocus: 'wide',
          widgetId: 'meso-ziggurat-climb',
          vocab: {
            term: 'Ziggurat',
            pronunciation: 'ZIG-uh-rat',
            meaningAge8: 'A giant tower with big steps and a temple on top.',
            meaningAge5: 'A giant temple with big steps.',
          },
          textAge8:
            'In the city of Ur, a king built a giant tower with big steps. It is called a ziggurat. It was a temple for Nanna, the moon god. Three long stairways met at one gate. The king was named Ur-Nammu, and he built it about 4,100 years ago. You can still visit it in Iraq!',
          textAge5:
            'This giant tower is called a ziggurat. It has big steps and long stairs. People built it for the moon god!',
        },
        {
          id: 'me2-s3',
          title: 'Come Inside a House',
          illustrationId: 'meso-home',
          cameraFocus: 'left',
          vocab: {
            term: 'Courtyard',
            pronunciation: 'KORT-yard',
            meaningAge8: 'An open space with rooms around it and no roof.',
            meaningAge5: 'An open space in the middle of a house.',
          },
          textAge8:
            'Many houses had rooms built around a courtyard. That is an open space in the middle with no roof. Families worked, cooked, and played there. They ground barley and baked bread. Kids had toys too! They played with clay rattles, little boats, and tiny chariots.',
          textAge5:
            'Houses had an open space in the middle. Families baked bread there. Kids played with rattles and little toy boats!',
        },
        {
          id: 'me2-s4',
          title: 'A Very Old Board Game',
          illustrationId: 'meso-home',
          cameraFocus: 'right',
          textAge8:
            'Do you like board games? This one is about 4,500 years old! It was found in Ur. Two players raced their pieces along 20 squares. Squares with a flower were lucky. How do we know the rules? Someone wrote them on a clay tablet, and a museum expert worked them out!',
          textAge5:
            'People played a board game with flower squares. It is thousands of years old. Someone wrote the rules on clay, so we can still play it!',
          funFact: 'It is called the Royal Game of Ur.',
        },
      ],
      questions: [
        {
          id: 'me2-q1',
          cardId: 'meso-uruk-biggest',
          type: 'multiple-choice',
          promptAge8: 'Which city was the biggest in the world about 5,000 years ago?',
          promptAge5: 'Which very old city had a long wall all around it?',
          options: [
            { id: 'a', labelAge8: 'New York', labelAge5: 'New York', emoji: '🗽' },
            { id: 'b', labelAge8: 'Paris', labelAge5: 'Paris', emoji: '🗼' },
            { id: 'c', labelAge8: 'Uruk', labelAge5: 'Uruk', emoji: '🧱' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Uruk was the biggest. As many as 50,000 people may have lived there.',
          explanationAge5: 'It was Uruk! It was one of the first big cities.',
        },
        {
          id: 'me2-q2',
          cardId: 'meso-ziggurat-what',
          type: 'multiple-choice',
          promptAge8: 'What was a ziggurat?',
          promptAge5: 'What is a ziggurat?',
          hintAge8: 'It had long stairways.',
          hintAge5: 'You can climb up, up, up!',
          options: [
            { id: 'a', labelAge8: 'A giant stepped tower with a temple on top', labelAge5: 'A giant temple with steps', emoji: '🛕' },
            { id: 'b', labelAge8: 'A fast boat made of reeds', labelAge5: 'A little boat', emoji: '🛶' },
            { id: 'c', labelAge8: 'A wild cat with big teeth', labelAge5: 'A big cat', emoji: '🐆' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'A ziggurat was a giant tower with big steps. A temple stood on top.',
          explanationAge5: 'A ziggurat is a giant temple with big steps!',
        },
        {
          id: 'me2-q3',
          cardId: 'meso-moon-god',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The ziggurat of Ur was a tomb where a king was buried.',
          promptAge5: 'Fact or Fib: The big ziggurat was a grave for a king.',
          correctBool: false,
          explanationAge8: 'Fib! Egypt’s pyramids were tombs. The ziggurat of Ur was a temple for the moon god.',
          explanationAge5: 'Fib! It was a temple for the moon god.',
        },
        {
          id: 'me2-q4',
          cardId: 'meso-day2-match',
          type: 'match',
          promptAge8: 'Match each city word to its clue!',
          promptAge5: 'Match each one!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🛕',
              leftAge8: 'Ziggurat',
              leftAge5: 'Ziggurat',
              rightAge8: 'A stepped tower for a god',
              rightAge5: 'A giant temple with steps',
            },
            {
              id: 'm2',
              leftEmoji: '🏠',
              leftAge8: 'Courtyard',
              leftAge5: 'Courtyard',
              rightAge8: 'An open space inside a house',
              rightAge5: 'The open middle of a house',
            },
            {
              id: 'm3',
              leftEmoji: '🏺',
              leftAge8: 'Potter’s wheel',
              leftAge5: 'Potter’s wheel',
              rightAge8: 'Spins clay into round pots',
              rightAge5: 'Spins to make round pots',
            },
          ],
          explanationAge8: 'Towers, courtyards, and spinning wheels were all part of city life. Next, go to scribe school!',
          explanationAge5: 'A tower, a yard, and a spinning wheel! Next, we go to school.',
        },
      ],
      deepFacts: [
        {
          emoji: '🛞',
          title: 'Pots Before Carts',
          detailAge8:
            'Some of the first wheels were not for riding. Around 3500 BCE, potters spun them to make pots. Carts and chariots with wheels came later.',
          detailAge5: 'The first wheels made pots. Wheels for carts came later!',
        },
        {
          emoji: '🧱',
          title: 'A Mountain of Bricks',
          detailAge8:
            'The bottom part of Ur’s ziggurat used about 720,000 baked bricks. Each one could weigh up to 33 pounds! Sticky black tar held them together.',
          detailAge5: 'It took so many bricks! Black sticky tar held them together.',
        },
        {
          emoji: '🚿',
          title: 'Streets With Drains',
          detailAge8:
            'By about 4,000 years ago, cities like Ur had streets, alleys, and drains to carry dirty water away.',
          detailAge5: 'Old cities had drains to carry dirty water away!',
        },
      ],
    },

    // ================= DAY 3: WRITING ON CLAY =================
    {
      id: 'meso-day-3',
      dayNumber: 3,
      title: 'Writing on Clay',
      subtitle: 'Wedges, tablet school, counting by sixties, and rolling a seal',
      estimatedMinutes: 9,
      badgeEmoji: '✍️',
      badgeName: 'Clay Scribe',
      locationLabel: 'Uruk, Nippur, and other cities',
      yearLabel: 'About 3200 BCE and after',
      slides: [
        {
          id: 'me3-s1',
          title: 'Marks in the Mud',
          illustrationId: 'meso-writing',
          cameraFocus: 'wide',
          widgetId: 'meso-tablet-steps',
          vocab: {
            term: 'Cuneiform',
            pronunciation: 'kyoo-NEE-uh-form',
            meaningAge8: 'Writing made of little wedge shapes pressed into clay.',
            meaningAge5: 'Writing made of tiny pointy marks in clay.',
          },
          textAge8:
            'About 5,200 years ago, people in Uruk began to write. It is some of the oldest writing in the world! At first, they used it to keep track of grain and animals. A writer pressed a cut reed into soft clay. Each push made a little wedge. We call this writing cuneiform.',
          textAge5:
            'People had no paper. So they wrote on clay! They pushed a stick from a plant into soft clay to make little marks.',
        },
        {
          id: 'me3-s2',
          title: 'Off to Tablet School',
          illustrationId: 'meso-school',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-students',
              x: 72,
              y: 69,
              emoji: '✏️',
              label: 'Students',
              detailAge8: 'Most students were boys, but some girls learned to write too.',
              detailAge5: 'These kids are learning to write on clay!',
            },
            {
              id: 'hs-jar',
              x: 87,
              y: 70,
              emoji: '💧',
              label: 'Water Jar',
              detailAge8: 'Old tablets went in the water until they were soft. Then the clay could be used again.',
              detailAge5: 'Splash! Water makes the old clay soft again.',
            },
          ],
          vocab: {
            term: 'Scribe',
            pronunciation: 'SKRYB',
            meaningAge8: 'A person whose job is to read and write.',
            meaningAge5: 'A person whose job is writing.',
          },
          textAge8:
            'A person who could write was called a scribe. Some kids started scribe school when they were about eight. The school was called the tablet house. Kids had to learn hundreds of signs! Class went from morning until evening. They wrote on clay and practiced again and again.',
          textAge5:
            'Some kids went to school to learn to write. The school was called the tablet house. They were there all day long!',
          funFact: 'Tap the students and the water jar to explore!',
        },
        {
          id: 'me3-s3',
          title: 'Counting by Sixties',
          illustrationId: 'meso-writing',
          cameraFocus: 'left',
          textAge8:
            'We count in groups of ten. People here counted in groups of 60! They needed just two marks. One thin wedge meant 1. One corner wedge meant 10. So three corner wedges made 30. We still use their 60 every day. There are 60 seconds in a minute and 60 minutes in an hour!',
          textAge5:
            'They loved the number 60! We still use it. There are 60 minutes in every hour on the clock.',
          funFact: 'Nobody knows for sure why they picked 60. But it is easy to share: you can split it into 2, 3, 4, 5, or 6 equal parts.',
        },
        {
          id: 'me3-s4',
          title: 'Roll Your Name',
          illustrationId: 'meso-seal',
          cameraFocus: 'wide',
          vocab: {
            term: 'Seal',
            pronunciation: 'SEEL',
            meaningAge8: 'A small carved stone that leaves a picture in clay, like a stamp.',
            meaningAge5: 'A little stone that makes a picture in clay, like a stamp.',
          },
          textAge8:
            'How do you sign your name on clay? You roll it! People carved tiny pictures into a small stone roller. It was called a cylinder seal. When they rolled it on soft clay, the picture came out again and again. It worked like a signature on letters and deals.',
          textAge5:
            'Roll, roll, roll! A little stone roller made a picture in the clay. Each picture showed who it came from.',
          funFact: 'Some seals were smaller than your thumb. People wore them on a string.',
        },
      ],
      questions: [
        {
          id: 'me3-q1',
          cardId: 'meso-reed-writing',
          type: 'multiple-choice',
          promptAge8: 'How did people in Mesopotamia write?',
          promptAge5: 'What did people write on?',
          hintAge8: 'They had plenty of mud and reeds.',
          hintAge5: 'It starts out soft and squishy.',
          options: [
            { id: 'a', labelAge8: 'They typed on keys', labelAge5: 'A computer', emoji: '⌨️' },
            { id: 'b', labelAge8: 'They pressed a cut reed into soft clay', labelAge5: 'Soft clay', emoji: '🟫' },
            { id: 'c', labelAge8: 'They used crayons on paper', labelAge5: 'Paper', emoji: '🖍️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'They pressed a cut reed into soft clay. Each push made a little wedge.',
          explanationAge5: 'Soft clay! They pushed little marks into it.',
        },
        {
          id: 'me3-q2',
          cardId: 'meso-sixty',
          type: 'multiple-choice',
          promptAge8: 'People here counted in groups of a special number. We still use it on clocks. What is it?',
          promptAge5: 'How many minutes are in one hour?',
          hintAge8: 'How many minutes are in an hour?',
          hintAge5: 'It is a big number.',
          options: [
            { id: 'a', labelAge8: '60', labelAge5: '60', emoji: '🔢' },
            { id: 'b', labelAge8: '7', labelAge5: '7', emoji: '7️⃣' },
            { id: 'c', labelAge8: '4', labelAge5: '4', emoji: '4️⃣' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'They counted by 60. That is why an hour has 60 minutes and a minute has 60 seconds.',
          explanationAge5: 'There are 60! People in Mesopotamia loved to count by 60.',
        },
        {
          id: 'me3-q3',
          cardId: 'meso-tablet-house',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Scribe school was called the tablet house.',
          promptAge5: 'Fact or Fib: At the tablet house, kids learned to write.',
          correctBool: true,
          explanationAge8: 'Fact! Students there wrote on clay tablets from morning until evening.',
          explanationAge5: 'Fact! The tablet house was a school for writing.',
        },
        {
          id: 'me3-q4',
          cardId: 'meso-tablet-order',
          type: 'order',
          promptAge8: 'Put the steps for writing on a clay tablet in order!',
          promptAge5: 'Put the steps in order!',
          hintAge8: 'Start with a lump of clay. End in the sun.',
          hintAge5: 'Start with a lump of clay!',
          orderItems: [
            { id: 'o1', labelAge8: 'Scoop up some soft clay', labelAge5: 'Get soft clay', emoji: '🤲' },
            { id: 'o2', labelAge8: 'Pat it into a flat tablet', labelAge5: 'Pat it flat', emoji: '🟫' },
            { id: 'o3', labelAge8: 'Press wedges into it with a reed', labelAge5: 'Push in the marks', emoji: '✍️' },
            { id: 'o4', labelAge8: 'Let it dry until it is hard', labelAge5: 'Let it dry', emoji: '☀️' },
          ],
          explanationAge8: 'Scoop, pat, press, and dry. Once a tablet was hard, the words were there to stay!',
          explanationAge5: 'Get clay, pat it, mark it, and dry it. You could be a scribe!',
        },
      ],
      deepFacts: [
        {
          emoji: '😠',
          title: 'A Very Angry Letter',
          detailAge8:
            'About 3,750 years ago, a man named Nanni wrote a letter on clay. He was mad! A seller named Ea-nasir had sent him bad copper and was rude about it. The letter is owned by the British Museum.',
          detailAge5: 'A man got bad copper, so he wrote an angry letter on clay. We still have it!',
        },
        {
          emoji: '🔍',
          title: 'Four People, One Puzzle',
          detailAge8:
            'For a long time, no one could read cuneiform. In 1857, four men each worked out the same text on their own. Their answers were very close! That showed people could read it again.',
          detailAge5: 'No one could read the old marks. Then four smart people solved the puzzle!',
        },
        {
          emoji: '⏳',
          title: 'Three Thousand Years of Wedges',
          detailAge8:
            'People kept using cuneiform for about 3,000 years. The last tablet we can put a date on is from around the year 75. It is about the sky and stars.',
          detailAge5: 'People wrote with these marks for a very, very long time!',
        },
      ],
    },

    // ================= DAY 4: POETS, KINGS, AND HEROES =================
    {
      id: 'meso-day-4',
      dayNumber: 4,
      title: 'Poets, Kings, and Heroes',
      subtitle: 'The first poet we can name, a king’s laws, and two best friends',
      estimatedMinutes: 10,
      badgeEmoji: '⚖️',
      badgeName: 'Law Keeper',
      locationLabel: 'Ur, Babylon, and Uruk',
      yearLabel: 'About 2300 – 1750 BCE',
      slides: [
        {
          id: 'me4-s1',
          title: 'Enheduanna the Poet',
          illustrationId: 'meso-poet',
          cameraFocus: 'center-zoom',
          vocab: {
            term: 'Poet',
            pronunciation: 'POH-it',
            meaningAge8: 'A person who writes poems.',
            meaningAge5: 'A person who writes poems.',
          },
          textAge8:
            'About 4,300 years ago, a king’s daughter named Enheduanna had a big job. She led the temple of the moon god in Ur. She also wrote poems and songs, and she put her name on her work. She is the first poet in the world whose name we know!',
          textAge5:
            'Enheduanna was a princess. She wrote poems and songs. She is the very first poet whose name we know!',
          funFact: 'You say her name like this: en-HED-oo-AH-nuh. Experts still talk about which poems she wrote herself.',
        },
        {
          id: 'me4-s2',
          title: 'Laws Carved in Stone',
          illustrationId: 'meso-laws',
          cameraFocus: 'wide',
          widgetId: 'meso-law-stone',
          hotspots: [
            {
              id: 'hs-carving',
              x: 68,
              y: 24,
              emoji: '☀️',
              label: 'King and Sun God',
              detailAge8: 'At the top, King Hammurabi stands in front of Shamash. He was the god of the sun and of justice.',
              detailAge5: 'The king is standing in front of the sun god!',
            },
            {
              id: 'hs-words',
              x: 68,
              y: 62,
              emoji: '📜',
              label: 'The Laws',
              detailAge8: 'Rows and rows of cuneiform cover the stone. There are 282 laws in all.',
              detailAge5: 'All of these tiny marks are the rules!',
            },
          ],
          vocab: {
            term: 'Law',
            pronunciation: 'LAW',
            meaningAge8: 'A rule that everyone in a place has to follow.',
            meaningAge5: 'A rule for everyone.',
          },
          textAge8:
            'Hammurabi was a king of Babylon. About 3,750 years ago, his laws were carved into a tall black stone. It is more than 7 feet high! There are 282 laws. They tell about families, land, trade, and work. Each one says what happens if a person does something wrong.',
          textAge5:
            'King Hammurabi had lots of rules. He had them carved on a tall black stone. It was taller than a grown-up!',
          funFact: 'You say his name like this: ham-uh-RAH-bee.',
        },
        {
          id: 'me4-s3',
          title: 'Were the Laws Fair?',
          illustrationId: 'meso-laws',
          cameraFocus: 'right',
          textAge8:
            'Some of the laws helped people. If a new wall began to fall, the builder had to fix it for free. But the laws were not fair to everyone. Hurting a rich man could bring a much harder punishment than hurting a poor man. Some people were enslaved, and that was wrong.',
          textAge5:
            'Some rules were good. If a wall was about to fall, the builder had to fix it. But some rules were not fair. Rules should be fair for everyone!',
        },
        {
          id: 'me4-s4',
          title: 'Gilgamesh and His Best Friend',
          illustrationId: 'meso-gilgamesh',
          cameraFocus: 'wide',
          textAge8:
            'One of the oldest stories in the world is about Gilgamesh, a strong and bossy king of Uruk. He met Enkidu, a wild man who lived with animals. First they had a fight. Then they became best friends! Later, Gilgamesh found a plant that could make him young. But a snake stole it!',
          textAge5:
            'This is a very old story. King Gilgamesh met a wild man named Enkidu. They had a fight. Then they became best friends!',
          funFact: 'You say it like this: GIL-guh-mesh and EN-kee-doo.',
        },
      ],
      questions: [
        {
          id: 'me4-q1',
          cardId: 'meso-enheduanna',
          type: 'multiple-choice',
          promptAge8: 'Why is Enheduanna famous today?',
          promptAge5: 'What did Enheduanna do?',
          options: [
            { id: 'a', labelAge8: 'She was the first person to fly', labelAge5: 'She flew a plane', emoji: '✈️' },
            { id: 'b', labelAge8: 'She dug up a T. rex', labelAge5: 'She dug up a dinosaur', emoji: '🦖' },
            { id: 'c', labelAge8: 'She is the first poet whose name we know', labelAge5: 'She wrote poems', emoji: '✍️' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Enheduanna is the first poet in the world whose name we know. She lived about 4,300 years ago.',
          explanationAge5: 'She wrote poems! She is the first poet whose name we know.',
        },
        {
          id: 'me4-q2',
          cardId: 'meso-hammurabi',
          type: 'multiple-choice',
          promptAge8: 'What did King Hammurabi have carved into a tall black stone?',
          promptAge5: 'What did the king put on the tall stone?',
          hintAge8: 'There were 282 of them.',
          hintAge5: 'We have these at home and at school too.',
          options: [
            { id: 'a', labelAge8: 'His laws', labelAge5: 'His rules', emoji: '⚖️' },
            { id: 'b', labelAge8: 'A map of the Moon', labelAge5: 'The Moon', emoji: '🌙' },
            { id: 'c', labelAge8: 'A soup recipe', labelAge5: 'Soup', emoji: '🍲' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'The stone holds 282 laws. It is more than 7 feet high.',
          explanationAge5: 'His rules! They were carved in tiny marks.',
        },
        {
          id: 'me4-q3',
          cardId: 'meso-laws-not-equal',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Hammurabi’s laws treated rich people and poor people the same.',
          promptAge5: 'Fact or Fib: All of the king’s rules were fair.',
          correctBool: false,
          explanationAge8: 'Fib! Hurting a rich man could bring a much harder punishment than hurting a poor man.',
          explanationAge5: 'Fib! Some rules were not fair to everyone.',
        },
        {
          id: 'me4-q4',
          cardId: 'meso-day4-match',
          type: 'match',
          promptAge8: 'Match each person to a clue!',
          promptAge5: 'Match each person!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '✍️',
              leftAge8: 'Enheduanna',
              leftAge5: 'Enheduanna',
              rightAge8: 'A poet who led a temple',
              rightAge5: 'She wrote poems',
            },
            {
              id: 'm2',
              leftEmoji: '⚖️',
              leftAge8: 'Hammurabi',
              leftAge5: 'Hammurabi',
              rightAge8: 'A king with 282 laws',
              rightAge5: 'A king with lots of rules',
            },
            {
              id: 'm3',
              leftEmoji: '🐍',
              leftAge8: 'Gilgamesh',
              leftAge5: 'Gilgamesh',
              rightAge8: 'A hero whose plant was stolen by a snake',
              rightAge5: 'A king in a very old story',
            },
          ],
          explanationAge8: 'A poet, a king, and a story hero! Next, walk through the blue gate of Babylon.',
          explanationAge5: 'A poet, a king, and a hero! Next, we see a big blue gate.',
        },
      ],
      deepFacts: [
        {
          emoji: '👑',
          title: 'Laws Before Hammurabi',
          detailAge8:
            'Hammurabi’s laws are famous, but they were not the first. Laws with King Ur-Nammu’s name are about 300 years older. He is the king who built the ziggurat of Ur!',
          detailAge5: 'Other kings had rules before Hammurabi did!',
        },
        {
          emoji: '📚',
          title: 'A Library of Clay',
          detailAge8:
            'King Ashurbanipal kept a giant library in the city of Nineveh. More than 30,000 pieces of writing were found there. A fire burned the palace, but it baked the clay hard and helped save the words!',
          detailAge5: 'A king had a big library of clay. A fire made the clay hard, so the words were saved!',
        },
        {
          emoji: '🧩',
          title: 'A Lost Story Found',
          detailAge8:
            'The story of Gilgamesh was lost for a very long time. In 1872, George Smith was reading broken tablets at the British Museum when he found part of it.',
          detailAge5: 'The old story was lost. Then a man found it on broken clay in a museum!',
        },
      ],
    },

    // ================= DAY 5: BEAUTIFUL BABYLON =================
    {
      id: 'meso-day-5',
      dayNumber: 5,
      title: 'Beautiful Babylon',
      subtitle: 'A shiny blue gate, a dragon on the wall, and a garden mystery',
      estimatedMinutes: 10,
      badgeEmoji: '🐉',
      badgeName: 'Mesopotamia Master',
      locationLabel: 'Babylon, in Iraq today',
      yearLabel: 'About 570 BCE to today',
      slides: [
        {
          id: 'me5-s1',
          title: 'The Big Blue Gate',
          illustrationId: 'meso-ishtar-gate',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-arch',
              x: 50,
              y: 52,
              emoji: '🚪',
              label: 'The Way In',
              detailAge8: 'The gate was almost 50 feet tall. A wide road led right through it into the city.',
              detailAge5: 'Walk right through! This is the way into the city.',
            },
            {
              id: 'hs-lion',
              x: 84,
              y: 57,
              emoji: '🦁',
              label: 'Marching Lions',
              detailAge8: 'About 120 lions made of bricks lined the road to the gate.',
              detailAge5: 'Roar! So many lions are on the walls.',
            },
          ],
          textAge8:
            'About 2,600 years ago, Babylon was one of the grandest cities in the world. King Nebuchadnezzar built the Ishtar Gate as a giant way in. It was covered with shiny blue bricks. They were made to look like a blue stone that cost a lot. The gate was almost 50 feet tall!',
          textAge5:
            'Welcome to Babylon! The city had a giant gate. It was covered with shiny blue bricks and gold animals!',
          funFact: 'You say the king’s name like this: neb-uh-kud-NEZ-er. Tap the gate and a lion to explore!',
        },
        {
          id: 'me5-s2',
          title: 'Dragons on the Wall',
          illustrationId: 'meso-ishtar-gate',
          cameraFocus: 'left',
          widgetId: 'meso-gate-animals',
          textAge8:
            'Rows of animals march across the bricks. There are bulls and lions. And there is a very odd dragon! It has the head of a snake, the front feet of a lion, and the back feet of an eagle. Each animal stood for a god. In spring, a big New Year parade went through the gate.',
          textAge5:
            'Look at the walls! There are lions and bulls. There is even a dragon with a head like a snake!',
        },
        {
          id: 'me5-s3',
          title: 'The Mystery of the Hanging Gardens',
          illustrationId: 'meso-gardens',
          cameraFocus: 'wide',
          vocab: {
            term: 'Mystery',
            pronunciation: 'MISS-tuh-ree',
            meaningAge8: 'Something that nobody can explain yet.',
            meaningAge5: 'Something nobody knows yet.',
          },
          textAge8:
            'Old writers told of tall gardens in Babylon, green with trees. The story says a king made them for his queen, who missed the hills of her home. But no one has ever found them! Nothing written in Babylon tells about them. Were they real? Were they in some other city? It is still a mystery.',
          textAge5:
            'People told stories about tall green gardens in Babylon. But nobody can find them! Were they real? It is a mystery.',
        },
        {
          id: 'me5-s4',
          title: 'Still With Us Today',
          illustrationId: 'meso-today',
          cameraFocus: 'wide',
          textAge8:
            'The old cities slowly turned into dusty hills. For a long time, no one could read cuneiform. Now we can! Museums keep thousands of clay tablets, and people still study them. Families in Iraq live by the same two rivers. And you use an old idea from here each time you look at a clock!',
          textAge5:
            'Now we can read the old clay tablets in museums. And when you look at a clock, you use their number 60!',
        },
      ],
      questions: [
        {
          id: 'me5-q1',
          cardId: 'meso-blue-gate',
          type: 'multiple-choice',
          promptAge8: 'What covered the giant Ishtar Gate in Babylon?',
          promptAge5: 'What color was the big gate?',
          options: [
            { id: 'a', labelAge8: 'Red cloth', labelAge5: 'Red', emoji: '🟥' },
            { id: 'b', labelAge8: 'Shiny blue bricks', labelAge5: 'Blue', emoji: '🟦' },
            { id: 'c', labelAge8: 'Green grass', labelAge5: 'Green', emoji: '🟩' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Shiny blue bricks covered the gate, with rows of animals on them.',
          explanationAge5: 'It was blue! It had gold animals on it too.',
        },
        {
          id: 'me5-q2',
          cardId: 'meso-gate-dragon',
          type: 'multiple-choice',
          promptAge8: 'Which animal on the gate had a snake’s head and an eagle’s back feet?',
          promptAge5: 'Which make-believe animal is on the gate?',
          options: [
            { id: 'a', labelAge8: 'The dragon', labelAge5: 'A dragon', emoji: '🐉' },
            { id: 'b', labelAge8: 'The bull', labelAge5: 'A bull', emoji: '🐂' },
            { id: 'c', labelAge8: 'The lion', labelAge5: 'A lion', emoji: '🦁' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'The dragon was a mix of animals. It stood for Marduk, the main god of Babylon.',
          explanationAge5: 'The dragon! It has a head like a snake.',
        },
        {
          id: 'me5-q3',
          cardId: 'meso-gardens-mystery',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Archaeologists have found the Hanging Gardens of Babylon.',
          promptAge5: 'Fact or Fib: People have found the tall gardens of Babylon.',
          correctBool: false,
          explanationAge8: 'Fib! No one has ever found them. They may be only a story.',
          explanationAge5: 'Fib! Nobody has found them. It is a mystery.',
        },
        {
          id: 'me5-q4',
          cardId: 'meso-timeline',
          type: 'order',
          promptAge8: 'Put these moments in order, from oldest to newest!',
          promptAge5: 'What came first? Put these in order!',
          hintAge8: 'You saw them in this order in your chapters.',
          hintAge5: 'Writing on clay came first!',
          orderItems: [
            { id: 'o1', labelAge8: 'People in Uruk begin to write', labelAge5: 'Writing on clay', emoji: '✍️' },
            { id: 'o2', labelAge8: 'The ziggurat of Ur is built', labelAge5: 'The giant tower', emoji: '🛕' },
            { id: 'o3', labelAge8: 'Hammurabi’s laws are carved', labelAge5: 'The king’s rules', emoji: '⚖️' },
            { id: 'o4', labelAge8: 'The blue Ishtar Gate is built', labelAge5: 'The big blue gate', emoji: '🚪' },
          ],
          explanationAge8:
            'Writing came first, then the ziggurat, then the laws, then the gate. You finished the Mesopotamia world!',
          explanationAge5: 'Writing, tower, rules, gate! You finished the Mesopotamia world!',
        },
      ],
      deepFacts: [
        {
          emoji: '🧩',
          title: 'A Gate in Pieces',
          detailAge8:
            'Archaeologists found the gate broken into many pieces. They fit the blue bricks back together like a giant puzzle. Part of the gate now stands in a museum in Berlin, Germany.',
          detailAge5: 'The gate was in pieces. People put it back together like a puzzle!',
        },
        {
          emoji: '7️⃣',
          title: 'Seven Wonders',
          detailAge8:
            'Long ago, travelers made lists of seven amazing things to see. The Hanging Gardens were on the list, and so was the Great Pyramid in Egypt. Only the pyramid is still standing.',
          detailAge5: 'The gardens were on a list of seven amazing things to see!',
        },
        {
          emoji: '🛖',
          title: 'Reed Houses Today',
          detailAge8:
            'In the marshes of southern Iraq, people still build big guest houses out of reeds. They have made houses like this for at least 5,000 years.',
          detailAge5: 'People in Iraq still make big houses out of reeds!',
        },
      ],
    },
  ],
};
