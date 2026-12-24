import type { HistorySegment } from '../../types/history';

export const romePompeiiSegment: HistorySegment = {
  id: 'rome-pompeii',
  title: 'Ancient Rome & Pompeii',
  era: '753 BCE (legend) – 476 CE',
  yearsAgoLabel: 'About 1,550 to 2,780 years ago',
  regionLabel: 'Rome • Pompeii • Italy',
  subtitle: 'Forums, Aqueducts, a Busy Town, and a Volcano That Woke Up',
  emoji: '🌋',
  themeColor: '#7c2d12',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #451a03 0%, #9a3412 50%, #d97706 100%)',
  heroIllustrationId: 'rome-forum',
  descriptionAge8:
    'Travel back to ancient Rome! Stroll through the busy Forum, follow water across a giant bridge of arches, shop for bread in the town of Pompeii, watch Mount Vesuvius wake up through the eyes of a young letter writer, and dig with the archaeologists who uncovered a buried town.',
  descriptionAge5:
    'Visit Rome, where people built giant stone arches and roads! Then peek into a busy little town called Pompeii, see a sleepy volcano wake up, and help dig for hidden treasures!',
  missions: [
    // ================= DAY 1: THE CITY OF ROME =================
    {
      id: 'rome-day-1',
      dayNumber: 1,
      title: 'The City of Rome',
      subtitle: 'A wolf legend, the Senate, an emperor, and the Colosseum',
      estimatedMinutes: 9,
      badgeEmoji: '🏛️',
      badgeName: 'Forum Explorer',
      locationLabel: 'Rome, Italy',
      yearLabel: '753 BCE (legend) – 80 CE',
      slides: [
        {
          id: 'rm1-s1',
          title: 'Welcome to the Forum',
          illustrationId: 'rome-forum',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-colosseum',
              x: 77,
              y: 42,
              emoji: '🏟️',
              label: 'The Colosseum',
              detailAge8:
                'The Colosseum is a giant oval arena made of stone and concrete. It opened in 80 CE. Its real name was the Flavian Amphitheater.',
              detailAge5: 'This giant round building is the Colosseum! Lots of people came here to watch big shows.',
            },
            {
              id: 'hs-temple',
              x: 33,
              y: 46,
              emoji: '🏛️',
              label: 'Temples and the Senate House',
              detailAge8:
                'The Forum was full of temples with tall columns. The Senate met in a building called the Curia to talk about laws and plans.',
              detailAge5: 'Tall stone posts called columns held up the roofs of these big buildings!',
            },
          ],
          vocab: {
            term: 'Forum',
            pronunciation: 'FOR-um',
            meaningAge8: 'The big open square in the middle of ancient Rome, with temples, shops, and government buildings all around it.',
            meaningAge5: 'A big town square where Romans met, shopped, and talked!',
          },
          textAge8:
            'Rome is a city in Italy. Long ago, it grew into a huge empire. The heart of the city was the Forum. It was a big open square. People came to shop, visit temples, and hear speeches. Romans spoke a language called Latin.',
          textAge5:
            'Rome is a city in Italy with lots of old stone buildings! People met and shopped in a big square called the Forum.',
          funFact: 'Tap the giant round Colosseum and the tall columns above to explore!',
        },
        {
          id: 'rm1-s2',
          title: 'A Wolf Legend and the First Votes',
          illustrationId: 'rome-forum',
          cameraFocus: 'left',
          widgetId: 'rome-republic-empire',
          textAge8:
            'An old legend says twin boys named Romulus and Remus started Rome. In the story, a mother wolf took care of them. Romans said Rome began in 753 BCE. At first, kings ruled. Later, Romans sent the last king away. Men who were citizens voted for leaders. A group called the Senate gave advice.',
          textAge5:
            'An old story says a kind mother wolf cared for twin baby boys who started Rome! Later, Romans voted to pick their leaders.',
        },
        {
          id: 'rm1-s3',
          title: 'Augustus, the First Emperor',
          illustrationId: 'rome-forum',
          cameraFocus: 'right',
          textAge8:
            'In 27 BCE, a man named Augustus became the first emperor. An emperor is a ruler with lots of power. Rome ruled lands all around the Mediterranean Sea. Roads, ships, and soldiers tied the lands together. People in many places used the same Roman coins.',
          textAge5:
            'Then Rome got its first emperor, named Augustus. Rome ruled lands all around a big blue sea!',
        },
        {
          id: 'rm1-s4',
          title: 'Big Shows at the Colosseum',
          illustrationId: 'rome-forum',
          cameraFocus: 'center-zoom',
          textAge8:
            'The Colosseum opened in 80 CE. It held about 50,000 people! Crowds came to see big shows, like animal parades, hunts, and gladiator contests. A huge cloth cover could stretch over the seats for shade. Sailors helped pull the ropes.',
          textAge5:
            'The Colosseum was a giant round stadium. Thousands of people cheered at big shows there!',
        },
      ],
      questions: [
        {
          id: 'rm1-q1',
          cardId: 'rome-wolf-legend',
          type: 'multiple-choice',
          promptAge8: 'In the old legend, who took care of the twins Romulus and Remus?',
          promptAge5: 'In the old story, who took care of the twin babies?',
          hintAge8: 'Think of the furry animal in the story.',
          hintAge5: 'It was a furry animal mom!',
          options: [
            { id: 'a', labelAge8: 'A giant eagle', labelAge5: 'A big bird', emoji: '🦅' },
            { id: 'b', labelAge8: 'A mother wolf', labelAge5: 'A mother wolf', emoji: '🐺' },
            { id: 'c', labelAge8: 'A friendly dolphin', labelAge5: 'A dolphin', emoji: '🐬' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! In the legend, a mother wolf cared for the twins. It is a story, not proven history.',
          explanationAge5: 'Yes! In the story, a kind mother wolf took care of them!',
        },
        {
          id: 'rm1-q2',
          cardId: 'rome-colosseum-crowd',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Colosseum could hold about 50,000 people.',
          promptAge5: 'Fact or Fib: Thousands and thousands of people fit inside the Colosseum.',
          correctBool: true,
          explanationAge8: 'Fact! About 50,000 people could watch the shows. That is like a big sports stadium today.',
          explanationAge5: 'Fact! It was as big as a sports stadium!',
        },
        {
          id: 'rm1-q3',
          cardId: 'rome-first-emperor',
          type: 'multiple-choice',
          promptAge8: 'Who became the first Roman emperor in 27 BCE?',
          promptAge5: 'Who was the first emperor of Rome?',
          options: [
            { id: 'a', labelAge8: 'Remus', labelAge5: 'Remus', emoji: '🐺' },
            { id: 'b', labelAge8: 'King Tut', labelAge5: 'King Tut', emoji: '👑' },
            { id: 'c', labelAge8: 'Augustus', labelAge5: 'Augustus', emoji: '🏛️' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Augustus became the first emperor in 27 BCE. The month of August is named after him.',
          explanationAge5: 'Yes! His name was Augustus!',
        },
        {
          id: 'rm1-q4',
          cardId: 'rome-day1-match',
          type: 'match',
          promptAge8: 'Match each Roman word to what it means!',
          promptAge5: 'Match each Roman thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🏛️',
              leftAge8: 'Forum',
              leftAge5: 'Forum',
              rightAge8: 'Big open square for shopping, temples, and speeches',
              rightAge5: 'Big town square',
            },
            {
              id: 'm2',
              leftEmoji: '🗳️',
              leftAge8: 'Senate',
              leftAge5: 'Senate',
              rightAge8: 'A group that gave advice to Rome’s leaders',
              rightAge5: 'Helpers who gave advice',
            },
            {
              id: 'm3',
              leftEmoji: '🗣️',
              leftAge8: 'Latin',
              leftAge5: 'Latin',
              rightAge8: 'The language the Romans spoke and wrote',
              rightAge5: 'The Roman language',
            },
          ],
          explanationAge8: 'Forum Explorer badge earned! Next, meet the master builders of Rome.',
          explanationAge5: 'Hooray! You earned your Forum Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🔤',
          title: 'SPQR Is Everywhere',
          detailAge8:
            'Romans carved the letters SPQR on buildings. They stand for the Senate and People of Rome in Latin. You can still see SPQR on things in Rome today, even on covers in the street!',
          detailAge5: 'Romans wrote four letters, S P Q R, on their buildings. You can still find them in Rome!',
        },
        {
          emoji: '📅',
          title: 'Months With Roman Names',
          detailAge8:
            'July is named after Julius Caesar. August is named after Augustus. Our calendar comes from one that Julius Caesar set up.',
          detailAge5: 'The months July and August are named after two famous Romans!',
        },
        {
          emoji: '🗣️',
          title: 'Latin Lives On',
          detailAge8:
            'Italian, Spanish, French, Portuguese, and Romanian all grew out of Latin. Many English words come from Latin too, like animal and school.',
          detailAge5: 'Lots of languages grew from the Roman language, Latin!',
        },
      ],
    },
    // ================= DAY 2: ROMAN BUILDERS =================
    {
      id: 'rome-day-2',
      dayNumber: 2,
      title: 'Roman Builders',
      subtitle: 'Roads, aqueducts, arches, and a giant concrete dome',
      estimatedMinutes: 9,
      badgeEmoji: '🧱',
      badgeName: 'Master Builder',
      locationLabel: 'Roads and Aqueducts of the Empire',
      yearLabel: '312 BCE – c. 125 CE',
      slides: [
        {
          id: 'rm2-s1',
          title: 'Water on a Bridge of Arches',
          illustrationId: 'rome-aqueduct',
          cameraFocus: 'wide',
          simId: 'rome-arch',
          hotspots: [
            {
              id: 'hs-aqueduct',
              x: 52,
              y: 30,
              emoji: '💧',
              label: 'The Water Channel',
              detailAge8:
                'Water flowed in a covered channel along the very top of the arches. The bridge only carried the channel across the valley.',
              detailAge5: 'The water ran along the very top of the bridge, like a stone slide!',
            },
            {
              id: 'hs-road',
              x: 13,
              y: 92,
              emoji: '🛣️',
              label: 'A Stone Road',
              detailAge8:
                'Roman roads were made of layers of stones and gravel, with big flat stones on top. Curbs and a curved top helped rain run off.',
              detailAge5: 'Romans made roads out of big flat stones that fit together like a puzzle!',
            },
          ],
          vocab: {
            term: 'Aqueduct',
            pronunciation: 'AK-wuh-dukt',
            meaningAge8: 'A long channel that carries water from far away to a city. Some parts cross valleys on bridges of arches.',
            meaningAge5: 'A long stone water slide that brings water to a town!',
          },
          textAge8:
            'Romans were great builders. Cities needed lots of fresh water for baths, fountains, and homes. So Romans built aqueducts. An aqueduct is a long channel that carries water. Some parts crossed valleys on tall bridges of arches.',
          textAge5:
            'Romans built long stone water slides called aqueducts. They carried fresh water all the way to the city!',
          funFact: 'Tap the top of the arches and the stone road above to explore!',
        },
        {
          id: 'rm2-s2',
          title: 'Gravity Does the Work',
          illustrationId: 'rome-aqueduct',
          cameraFocus: 'center-zoom',
          widgetId: 'rome-engineering',
          textAge8:
            'Romans had no electric pumps. So builders made each channel slope down a tiny bit the whole way. Gravity pulled the water along. Rome had 11 aqueducts. Most of their channels ran under the ground. Only some parts rode high on arches.',
          textAge5:
            'The water channel tilted down just a tiny bit, so the water slid along all by itself!',
        },
        {
          id: 'rm2-s3',
          title: 'Roads That Last',
          illustrationId: 'rome-aqueduct',
          cameraFocus: 'bottom',
          textAge8:
            'Romans built thousands of miles of roads. Work on the Appian Way began in 312 BCE. Workers dug a trench. They filled it with layers of stones and gravel. Big flat stones went on top. You can still walk on parts of it today! People say, All roads lead to Rome. That is an old saying.',
          textAge5:
            'Roman roads were made of big flat stones. Some are so strong that you can still walk on them today!',
        },
        {
          id: 'rm2-s4',
          title: 'A Dome That Still Stands',
          illustrationId: 'rome-aqueduct',
          cameraFocus: 'right',
          textAge8:
            'Romans also made strong concrete. They mixed lime with volcanic ash. The Pantheon in Rome has a huge concrete dome. It is about 1,900 years old. It is still the biggest concrete dome without steel rods inside. A round hole at the top lets in sunlight.',
          textAge5:
            'Romans made a giant round roof called a dome. It has a big hole at the top that lets the sunshine in!',
        },
      ],
      questions: [
        {
          id: 'rm2-q1',
          cardId: 'rome-aqueduct-gravity',
          type: 'multiple-choice',
          promptAge8: 'What made water flow along a Roman aqueduct?',
          promptAge5: 'How did the water move along the aqueduct?',
          hintAge8: 'Think about a slide at the park.',
          hintAge5: 'Like going down a slide!',
          options: [
            { id: 'a', labelAge8: 'A gentle downhill slope, so gravity pulled it', labelAge5: 'It slid gently downhill', emoji: '⬇️' },
            { id: 'b', labelAge8: 'Electric pumps', labelAge5: 'Electric pumps', emoji: '🔌' },
            { id: 'c', labelAge8: 'Workers carrying buckets the whole way', labelAge5: 'People with buckets', emoji: '🪣' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! The channel tilted down a tiny bit the whole way, and gravity did the work.',
          explanationAge5: 'Yes! The water slid gently downhill!',
        },
        {
          id: 'rm2-q2',
          cardId: 'rome-pantheon-no-steel',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Pantheon’s concrete dome has steel rods inside to hold it up.',
          promptAge5: 'Fact or Fib: The Pantheon’s giant dome has metal bars hidden inside.',
          correctBool: false,
          explanationAge8: 'Fib! The dome has no steel rods. It is still the biggest concrete dome built without them.',
          explanationAge5: 'Fib! No metal bars at all, and it still stands!',
        },
        {
          id: 'rm2-q3',
          cardId: 'rome-appian-way',
          type: 'multiple-choice',
          promptAge8: 'Which famous Roman road was begun in 312 BCE?',
          promptAge5: 'What was the name of a famous Roman road?',
          options: [
            { id: 'a', labelAge8: 'The Yellow Brick Road', labelAge5: 'The Yellow Brick Road', emoji: '🟨' },
            { id: 'b', labelAge8: 'The Appian Way', labelAge5: 'The Appian Way', emoji: '🛣️' },
            { id: 'c', labelAge8: 'Route 66', labelAge5: 'Route 66', emoji: '🚗' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Work on the Appian Way began in 312 BCE. Parts of it are still there.',
          explanationAge5: 'Yes! The Appian Way!',
        },
        {
          id: 'rm2-q4',
          cardId: 'rome-day2-match',
          type: 'match',
          promptAge8: 'Match each Roman building idea to what it did!',
          promptAge5: 'Match each Roman building thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🌉',
              leftAge8: 'Arch',
              leftAge5: 'Arch',
              rightAge8: 'A curved shape that holds up heavy weight',
              rightAge5: 'A strong curved shape',
            },
            {
              id: 'm2',
              leftEmoji: '💧',
              leftAge8: 'Aqueduct',
              leftAge5: 'Aqueduct',
              rightAge8: 'Carried fresh water to towns and cities',
              rightAge5: 'Brings water',
            },
            {
              id: 'm3',
              leftEmoji: '🧱',
              leftAge8: 'Roman concrete',
              leftAge5: 'Concrete',
              rightAge8: 'Lime and volcanic ash mixed to harden like rock',
              rightAge5: 'Goop that turns hard as rock',
            },
          ],
          explanationAge8: 'Master Builder badge earned! Next, take a walk through the town of Pompeii.',
          explanationAge5: 'Great building! You earned your Master Builder badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌉',
          title: 'The Pont du Gard',
          detailAge8:
            'In France, a Roman aqueduct bridge called the Pont du Gard is almost 50 meters (160 feet) tall. It has three rows of arches. It carried water about 50 kilometers to the city of Nîmes.',
          detailAge5: 'A Roman water bridge in France has three rows of arches stacked up high!',
        },
        {
          emoji: '🔑',
          title: 'The Keystone',
          detailAge8:
            'An arch is built from wedge-shaped stones. The last stone goes in the middle at the top. It is called the keystone. It locks the whole arch together.',
          detailAge5: 'The stone at the very top of an arch locks all the others in place!',
        },
        {
          emoji: '🩹',
          title: 'Concrete That Fixes Itself',
          detailAge8:
            'In 2023, scientists at MIT studied Roman concrete. Tiny white lumps of lime in it can help fill small cracks when water seeps in.',
          detailAge5: 'Some Roman concrete can patch its own tiny cracks!',
        },
      ],
    },
    // ================= DAY 3: A DAY IN POMPEII =================
    {
      id: 'rome-day-3',
      dayNumber: 3,
      title: 'A Day in Pompeii',
      subtitle: 'Stepping stones, bakeries, snack bars, and a guard dog mosaic',
      estimatedMinutes: 9,
      badgeEmoji: '🍞',
      badgeName: 'Town Visitor',
      locationLabel: 'Pompeii, near Naples',
      yearLabel: 'c. 70s CE',
      slides: [
        {
          id: 'rm3-s1',
          title: 'A Busy Roman Town',
          illustrationId: 'rome-pompeii-street',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-stepping-stones',
              x: 50,
              y: 82,
              emoji: '🪨',
              label: 'Stepping Stones',
              detailAge8:
                'Big stones stood across the street like a crosswalk. People could cross without stepping in mud or mess. Cart wheels rolled through the gaps.',
              detailAge5: 'Hop, hop, hop! People crossed the street on big stepping stones!',
            },
            {
              id: 'hs-bakery',
              x: 17,
              y: 56,
              emoji: '🍞',
              label: 'The Bakery',
              detailAge8:
                'Bakers ground grain into flour with big stone mills. Then they baked round loaves in a brick oven.',
              detailAge5: 'Yum! The bakery sold round loaves of bread every day!',
            },
          ],
          vocab: {
            term: 'Thermopolium',
            pronunciation: 'ther-MOP-oh-lee-um',
            meaningAge8: 'A Roman snack bar with a stone counter where people bought hot food and drinks.',
            meaningAge5: 'A Roman snack shop that sold hot food!',
          },
          textAge8:
            'Pompeii was a busy Roman town. It sat near the Bay of Naples in Italy. About 11,000 people may have lived there. A big mountain called Vesuvius stood about 8 kilometers (5 miles) away. Most people did not know it was a volcano that could wake up.',
          textAge5:
            'Pompeii was a busy little town by the sea. A big green mountain stood close by!',
          funFact: 'Tap the stepping stones and the bakery above to explore!',
        },
        {
          id: 'rm3-s2',
          title: 'Hop Across the Street',
          illustrationId: 'rome-pompeii-street',
          cameraFocus: 'bottom',
          widgetId: 'rome-pompeii-tour',
          textAge8:
            'The streets were paved with big stones. Rain and mess ran down the street. So people crossed on tall stepping stones. Cart wheels rolled through the gaps between them. You can still see grooves that wheels wore into the street!',
          textAge5:
            'People crossed the street on big stepping stones, so their feet stayed clean and dry!',
        },
        {
          id: 'rm3-s3',
          title: 'Bread and Hot Snacks',
          illustrationId: 'rome-pompeii-street',
          cameraFocus: 'left',
          textAge8:
            'Pompeii had lots of bakeries. In one bakery oven, diggers found round loaves of bread! The bread had turned black like charcoal. Many people bought hot food at snack counters. Big jars set into the counter held food. These shops are called thermopolia.',
          textAge5:
            'Diggers found real bread that was almost 2,000 years old! It was black and hard as a rock.',
        },
        {
          id: 'rm3-s4',
          title: 'Beware of the Dog!',
          illustrationId: 'rome-pompeii-street',
          cameraFocus: 'right',
          textAge8:
            'Some homes had a garden in the middle, with columns around it. One house has a floor picture of a dog at the door. It says Cave canem. That is Latin for Beware of the dog! People also wrote on walls. Some notes are about friends. Some ask people to vote for someone.',
          textAge5:
            'One house has a picture of a dog on the floor. It says Beware of the dog! Woof!',
        },
      ],
      questions: [
        {
          id: 'rm3-q1',
          cardId: 'rome-cave-canem',
          type: 'multiple-choice',
          promptAge8: 'What does the Latin floor message Cave canem mean?',
          promptAge5: 'What does the dog floor picture say?',
          hintAge8: 'Look at the picture of the dog!',
          hintAge5: 'Woof woof!',
          options: [
            { id: 'a', labelAge8: 'Welcome home', labelAge5: 'Welcome home', emoji: '🏠' },
            { id: 'b', labelAge8: 'Fresh bread here', labelAge5: 'Fresh bread', emoji: '🍞' },
            { id: 'c', labelAge8: 'Beware of the dog', labelAge5: 'Beware of the dog', emoji: '🐕' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Cave canem means Beware of the dog. It is a floor mosaic made of tiny tiles.',
          explanationAge5: 'Yes! Watch out for the dog!',
        },
        {
          id: 'rm3-q2',
          cardId: 'rome-stepping-stones',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Pompeii’s streets had stepping stones so people could cross without stepping in mud and mess.',
          promptAge5: 'Fact or Fib: People in Pompeii crossed the street on big stepping stones.',
          correctBool: true,
          explanationAge8: 'Fact! Cart wheels rolled through the gaps, and walkers stayed clean.',
          explanationAge5: 'Fact! Hop, hop, hop across!',
        },
        {
          id: 'rm3-q3',
          cardId: 'rome-thermopolium',
          type: 'multiple-choice',
          promptAge8: 'What was a thermopolium in Pompeii?',
          promptAge5: 'What could you get at a Roman snack shop?',
          options: [
            { id: 'a', labelAge8: 'A snack bar that sold hot food at a counter', labelAge5: 'Hot food', emoji: '🍲' },
            { id: 'b', labelAge8: 'A swimming pool', labelAge5: 'A swim', emoji: '🏊' },
            { id: 'c', labelAge8: 'A school for kids', labelAge5: 'A school lesson', emoji: '📚' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Many people in Pompeii bought hot food at these snack counters.',
          explanationAge5: 'Yes! Yummy hot food!',
        },
        {
          id: 'rm3-q4',
          cardId: 'rome-day3-match',
          type: 'match',
          promptAge8: 'Match each Pompeii find to what it tells us!',
          promptAge5: 'Match each Pompeii thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🍞',
              leftAge8: 'Loaves in an oven',
              leftAge5: 'Black bread',
              rightAge8: 'Bakers made round bread every day',
              rightAge5: 'Bakers made bread',
            },
            {
              id: 'm2',
              leftEmoji: '✍️',
              leftAge8: 'Writing on walls',
              leftAge5: 'Wall writing',
              rightAge8: 'People left notes about friends and voting',
              rightAge5: 'Notes for friends',
            },
            {
              id: 'm3',
              leftEmoji: '🌿',
              leftAge8: 'Garden with columns',
              leftAge5: 'Garden',
              rightAge8: 'The middle of a fancy home',
              rightAge5: 'Inside a fancy house',
            },
          ],
          explanationAge8: 'Town Visitor badge earned! Next, see what happened when Vesuvius woke up.',
          explanationAge5: 'Yay! You earned your Town Visitor badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🍕',
          title: 'Bread in Wedges',
          detailAge8:
            'Many Pompeii loaves were round and marked into wedges, a bit like a pizza. That made the bread easy to break and share.',
          detailAge5: 'The round bread had lines on top, so you could break it into pieces like pizza!',
        },
        {
          emoji: '🦆',
          title: 'A Snack Bar Found in 2020',
          detailAge8:
            'In 2020, archaeologists finished uncovering a snack bar in Pompeii. Its counter has bright paintings of a duck, a rooster, and a dog. Jars in the counter still had bits of old food.',
          detailAge5: 'Diggers found a snack shop with a duck and a rooster painted on the counter!',
        },
        {
          emoji: '🛞',
          title: 'Wheel Grooves',
          detailAge8:
            'Carts rolled over the same street stones for many years. The wheels wore deep grooves into the stone. You can still see them in Pompeii.',
          detailAge5: 'Cart wheels rolled so many times that they made lines in the stone road!',
        },
      ],
    },
    // ================= DAY 4: VESUVIUS ERUPTS =================
    {
      id: 'rome-day-4',
      dayNumber: 4,
      title: 'Mount Vesuvius Wakes Up',
      subtitle: 'A pine-tree cloud, falling pumice, and Pliny’s letters',
      estimatedMinutes: 8,
      badgeEmoji: '🌋',
      badgeName: 'Volcano Watcher',
      locationLabel: 'Bay of Naples, Italy',
      yearLabel: '79 CE',
      slides: [
        {
          id: 'rm4-s1',
          title: 'The Mountain Wakes Up',
          illustrationId: 'rome-vesuvius',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-cloud',
              x: 58,
              y: 16,
              emoji: '☁️',
              label: 'The Tall Cloud',
              detailAge8:
                'Hot gas pushed ash and bits of rock high into the sky. The cloud rose very tall and then spread out at the top.',
              detailAge5: 'A giant cloud of ash puffed way, way up into the sky!',
            },
            {
              id: 'hs-pliny',
              x: 16,
              y: 80,
              emoji: '✍️',
              label: 'Pliny Watches',
              detailAge8:
                'Pliny the Younger watched from Misenum, across the bay. Many years later, he wrote down what he saw.',
              detailAge5: 'A young man named Pliny watched from far away across the water!',
            },
          ],
          vocab: {
            term: 'Volcano',
            pronunciation: 'vol-KAY-noh',
            meaningAge8: 'An opening in the Earth where hot melted rock, ash, and gas can come out.',
            meaningAge5: 'A mountain that can puff out ash and hot melted rock!',
          },
          textAge8:
            'In 79 CE, Mount Vesuvius woke up. A volcano is a mountain with hot melted rock deep inside. Gas pushed up hard. A tall cloud of ash and rock shot into the sky. A young man named Pliny saw it from across the bay.',
          textAge5:
            'Whoosh! The big mountain was a volcano. It puffed a giant cloud way up into the sky!',
          funFact: 'Tap the tall cloud and the young man watching above to explore!',
        },
        {
          id: 'rm4-s2',
          title: 'Pliny’s Letters',
          illustrationId: 'rome-vesuvius',
          cameraFocus: 'left',
          widgetId: 'rome-eruption-steps',
          textAge8:
            'Pliny was about 17 years old. He watched from a town called Misenum. Years later, he wrote two letters about it. He said the cloud looked like a pine tree. It had a tall trunk and spread out at the top. His letters help us know what happened.',
          textAge5:
            'Pliny wrote letters about the volcano. He said the cloud looked like a tall tree!',
        },
        {
          id: 'rm4-s3',
          title: 'Pumice and Ash Fall Down',
          illustrationId: 'rome-vesuvius',
          cameraFocus: 'top',
          textAge8:
            'Soon, small light rocks called pumice fell on Pompeii. Then came lots of gray ash. Many people packed up and left. Pliny wrote that some people tied pillows on their heads to block falling stones. Sadly, not everyone got away.',
          textAge5:
            'Little bubbly rocks and gray ash fell like snow. Many people hurried away to stay safe.',
        },
        {
          id: 'rm4-s4',
          title: 'Buried Deep, but When?',
          illustrationId: 'rome-vesuvius',
          cameraFocus: 'right',
          textAge8:
            'Pompeii was buried under ash and stones, about 4 to 6 meters deep. That is taller than a house! Pliny’s letter gives the date as August 24. But some clues, like a charcoal note on a wall, point to autumn. Experts still debate the day.',
          textAge5:
            'Ash covered the whole town like a big gray blanket. Experts are still working out which day it happened!',
        },
      ],
      questions: [
        {
          id: 'rm4-q1',
          cardId: 'rome-pliny-letters',
          type: 'multiple-choice',
          promptAge8: 'How do we know what the eruption looked like?',
          promptAge5: 'Who told us what the volcano looked like?',
          options: [
            { id: 'a', labelAge8: 'A TV news crew filmed it', labelAge5: 'A TV crew', emoji: '📺' },
            { id: 'b', labelAge8: 'Pliny the Younger wrote letters about what he saw', labelAge5: 'Pliny, who wrote letters', emoji: '✉️' },
            { id: 'c', labelAge8: 'A robot took photos', labelAge5: 'A robot', emoji: '🤖' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Pliny watched from across the bay and later wrote two letters about it.',
          explanationAge5: 'Yes! Pliny wrote letters about it!',
        },
        {
          id: 'rm4-q2',
          cardId: 'rome-eruption-date-debate',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Experts are completely sure Vesuvius erupted on August 24.',
          promptAge5: 'Fact or Fib: Everyone knows the exact day the volcano woke up.',
          hintAge8: 'Remember the charcoal note on the wall.',
          hintAge5: 'Experts are still checking!',
          correctBool: false,
          explanationAge8: 'Fib! Pliny’s letter says August 24, but other clues point to autumn. Experts still debate it.',
          explanationAge5: 'Fib! Experts are still working it out!',
        },
        {
          id: 'rm4-q3',
          cardId: 'rome-pine-cloud',
          type: 'multiple-choice',
          promptAge8: 'What did Pliny say the eruption cloud looked like?',
          promptAge5: 'What shape was the big volcano cloud?',
          options: [
            { id: 'a', labelAge8: 'A rainbow', labelAge5: 'A rainbow', emoji: '🌈' },
            { id: 'b', labelAge8: 'A giant snowman', labelAge5: 'A snowman', emoji: '⛄' },
            { id: 'c', labelAge8: 'A pine tree with a tall trunk, spread out at the top', labelAge5: 'A tall tree', emoji: '🌲' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! He said it was like a pine tree. Today, big eruptions like this are called Plinian eruptions.',
          explanationAge5: 'Yes! It looked like a tall tree!',
        },
        {
          id: 'rm4-q4',
          cardId: 'rome-day4-match',
          type: 'match',
          promptAge8: 'Match each volcano word to its meaning!',
          promptAge5: 'Match each volcano word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🪨',
              leftAge8: 'Pumice',
              leftAge5: 'Pumice',
              rightAge8: 'Light, bubbly rock that fell from the sky',
              rightAge5: 'Light bubbly rock',
            },
            {
              id: 'm2',
              leftEmoji: '🌫️',
              leftAge8: 'Ash',
              leftAge5: 'Ash',
              rightAge8: 'Fine gray dust that buried the town',
              rightAge5: 'Gray dust',
            },
            {
              id: 'm3',
              leftEmoji: '🌋',
              leftAge8: 'Volcano',
              leftAge5: 'Volcano',
              rightAge8: 'Where melted rock, ash, and gas come out of the Earth',
              rightAge5: 'A puffing mountain',
            },
          ],
          explanationAge8: 'Volcano Watcher badge earned! Next, dig up the buried town.',
          explanationAge5: 'Wow! You earned your Volcano Watcher badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌲',
          title: 'Named After Pliny',
          detailAge8:
            'Scientists call very tall, explosive eruptions like this one Plinian eruptions. The name honors Pliny, who described it so well.',
          detailAge5: 'Big tall volcano clouds are named after Pliny!',
        },
        {
          emoji: '🛟',
          title: 'Rock That Floats',
          detailAge8:
            'Pumice is full of tiny air bubbles, so it is very light. Many pieces of pumice can even float on water!',
          detailAge5: 'Pumice is so full of bubbles that it can float!',
        },
        {
          emoji: '🔭',
          title: 'Vesuvius Today',
          detailAge8:
            'Vesuvius last erupted in 1944. It is still an active volcano. Scientists watch it every day with special tools.',
          detailAge5: 'Scientists watch Vesuvius every day to keep people safe!',
        },
      ],
    },
    // ================= DAY 5: DIGGING UP POMPEII =================
    {
      id: 'rome-day-5',
      dayNumber: 5,
      title: 'Digging Up Pompeii',
      subtitle: 'A town like a time capsule, and the end of Rome in the West',
      estimatedMinutes: 10,
      badgeEmoji: '🖌️',
      badgeName: 'Junior Archaeologist',
      locationLabel: 'Pompeii & Herculaneum',
      yearLabel: '1748 – today',
      slides: [
        {
          id: 'rm5-s1',
          title: 'A Town Like a Time Capsule',
          illustrationId: 'rome-dig',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-archaeologist',
              x: 47,
              y: 70,
              emoji: '🖌️',
              label: 'Careful Digging',
              detailAge8:
                'Archaeologists use small tools like brushes and trowels. They dig slowly so they do not break anything.',
              detailAge5: 'Diggers use little brushes to sweep away the dirt very gently!',
            },
            {
              id: 'hs-painted-wall',
              x: 74,
              y: 44,
              emoji: '🎨',
              label: 'Painted Walls',
              detailAge8:
                'Many walls in Pompeii were painted in bright colors, like deep red and yellow. Some show gardens, birds, and stories.',
              detailAge5: 'The walls had bright red paintings that are still there today!',
            },
          ],
          vocab: {
            term: 'Archaeologist',
            pronunciation: 'ar-kee-OL-uh-jist',
            meaningAge8: 'A scientist who digs up and studies things that people left behind long ago.',
            meaningAge5: 'A scientist who digs up old, old things!',
          },
          textAge8:
            'For about 1,700 years, Pompeii lay hidden under the ground. In 1748, diggers began to uncover it. The ash had kept the town like a time capsule. Streets, homes, paintings, and even bread were still there!',
          textAge5:
            'The ash kept Pompeii safe like a giant treasure box. Diggers found houses, paintings, and even bread!',
          funFact: 'Tap the digger with the brush and the painted wall above to explore!',
        },
        {
          id: 'rm5-s2',
          title: 'Slow and Careful',
          illustrationId: 'rome-dig',
          cameraFocus: 'left',
          widgetId: 'rome-timeline',
          textAge8:
            'Today, archaeologists dig slowly and with care. They use small tools like trowels and brushes. They map and photograph every find. About two-thirds of Pompeii has been dug up. The rest is left for people in the future to explore.',
          textAge5:
            'Diggers work very slowly with little brushes. They take a picture of everything they find!',
        },
        {
          id: 'rm5-s3',
          title: 'New Finds and a Nearby Town',
          illustrationId: 'rome-dig',
          cameraFocus: 'right',
          textAge8:
            'New finds still turn up! In 2020, a snack bar with bright paintings was dug up. In 2024, diggers found a room with blue walls. Long ago, diggers also made plaster casts that show how people were when the ash fell. The nearby town of Herculaneum was buried too. Both are part of one World Heritage Site.',
          textAge5:
            'Diggers are still finding new things, like a room with pretty blue walls!',
        },
        {
          id: 'rm5-s4',
          title: 'What Happened to Rome?',
          illustrationId: 'rome-dig',
          cameraFocus: 'center-zoom',
          textAge8:
            'The Roman Empire lasted for hundreds of years. In the West, it ended in 476 CE. That year, the last emperor in the West lost his throne. The eastern half went on for about 1,000 more years. Roman roads, words, and ideas are still all around us!',
          textAge5:
            'The Roman Empire ended long ago. But we still use Roman roads, words, and ideas today!',
        },
      ],
      questions: [
        {
          id: 'rm5-q1',
          cardId: 'rome-dig-1748',
          type: 'multiple-choice',
          promptAge8: 'When did diggers begin to uncover Pompeii?',
          promptAge5: 'When did people start digging up Pompeii?',
          options: [
            { id: 'a', labelAge8: 'The very next day after the eruption', labelAge5: 'The very next day', emoji: '📆' },
            { id: 'b', labelAge8: 'In 1748, about 1,700 years later', labelAge5: 'Many, many years later', emoji: '⛏️' },
            { id: 'c', labelAge8: 'Just last week', labelAge5: 'Just last week', emoji: '🗓️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Digging began in 1748, about 1,700 years after Vesuvius buried the town.',
          explanationAge5: 'Yes! It stayed hidden for a very, very long time!',
        },
        {
          id: 'rm5-q2',
          cardId: 'rome-time-capsule',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The ash kept Pompeii like a time capsule, so streets, homes, and paintings were still there.',
          promptAge5: 'Fact or Fib: Diggers found old houses and paintings under the ash.',
          correctBool: true,
          explanationAge8: 'Fact! The ash covered everything and kept it safe for about 1,700 years.',
          explanationAge5: 'Fact! The ash kept them safe like a treasure box!',
        },
        {
          id: 'rm5-q3',
          cardId: 'rome-day5-match',
          type: 'match',
          promptAge8: 'Match each archaeologist tool to its job!',
          promptAge5: 'Match each digging tool!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🖌️',
              leftAge8: 'Soft brush',
              leftAge5: 'Brush',
              rightAge8: 'Gently sweeps dirt off a find',
              rightAge5: 'Sweeps dirt away',
            },
            {
              id: 'm2',
              leftEmoji: '🔺',
              leftAge8: 'Trowel',
              leftAge5: 'Trowel',
              rightAge8: 'Scrapes away thin layers of dirt',
              rightAge5: 'Scrapes the dirt',
            },
            {
              id: 'm3',
              leftEmoji: '📷',
              leftAge8: 'Camera',
              leftAge5: 'Camera',
              rightAge8: 'Records each find just where it was found',
              rightAge5: 'Takes a picture',
            },
          ],
          explanationAge8: 'Great job! Archaeologists record everything so we can learn from it.',
          explanationAge5: 'Great digging!',
        },
        {
          id: 'rm5-q4',
          cardId: 'rome-timeline-order',
          type: 'order',
          promptAge8: 'Put these Roman events in order, from earliest to latest!',
          promptAge5: 'Put these in order, first to last!',
          hintAge8: 'BCE years count down toward year 1. CE years count up.',
          hintAge5: 'The first emperor came first!',
          orderItems: [
            { id: 'o1', labelAge8: '27 BCE: Augustus becomes the first emperor', labelAge5: 'Rome gets its first emperor', emoji: '👑' },
            { id: 'o2', labelAge8: '79 CE: Vesuvius buries Pompeii', labelAge5: 'The volcano covers Pompeii', emoji: '🌋' },
            { id: 'o3', labelAge8: '476 CE: The Western Roman Empire ends', labelAge5: 'The Roman Empire ends', emoji: '🏁' },
            { id: 'o4', labelAge8: '1748 CE: Digging at Pompeii begins', labelAge5: 'Diggers find Pompeii', emoji: '⛏️' },
          ],
          explanationAge8: 'Junior Archaeologist badge earned! You traveled through about 1,800 years of history.',
          explanationAge5: 'You did it! You earned your Junior Archaeologist badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📜',
          title: 'Reading Burned Scrolls',
          detailAge8:
            'Rolled-up scrolls from Herculaneum were turned to charcoal by the eruption. In 2023, scientists used computer scans to read a word inside one. The word was purple!',
          detailAge5: 'Scientists used computers to read a word inside a burned scroll. It said purple!',
        },
        {
          emoji: '🔍',
          title: 'The Name on the Stone',
          detailAge8:
            'At first, diggers were not sure which town they had found. In 1763, they found a stone with writing that named Pompeii.',
          detailAge5: 'Diggers found a stone with the town’s name on it!',
        },
        {
          emoji: '🎟️',
          title: 'Millions of Visitors',
          detailAge8:
            'Millions of people visit Pompeii every year. They walk the same streets and cross the same stepping stones as the Romans did.',
          detailAge5: 'Lots and lots of people visit Pompeii and hop on the stepping stones!',
        },
      ],
    },
  ],
};
