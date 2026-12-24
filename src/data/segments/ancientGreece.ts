import type { HistorySegment } from '../../types/history';

export const ancientGreeceSegment: HistorySegment = {
  id: 'ancient-greece',
  title: 'Ancient Greece & the First Olympics',
  era: '776 BCE – 146 BCE',
  yearsAgoLabel: 'About 2,170 to 2,800 years ago',
  regionLabel: 'Athens • Olympia • The Mediterranean',
  subtitle: 'Temples, Olympic Races, Myths & Big Ideas',
  emoji: '🏛️',
  themeColor: '#1d4e89',
  accentColor: '#e9b949',
  gradient: 'linear-gradient(135deg, #0f3460 0%, #1d4e89 50%, #3a86c8 100%)',
  heroIllustrationId: 'greece-acropolis',
  descriptionAge8:
    'Travel to ancient Greece! Climb the Acropolis and see how Athens voted, race the stadion at the first Olympics, meet the gods of Greek myths, ask big questions with famous thinkers, and shop at a busy agora where our alphabet got its name.',
  descriptionAge5:
    'Hop over to sunny Greece! See a shiny white temple, run a race for an olive crown, hear stories about gods, and find out where the word alphabet comes from!',
  missions: [
    // ================= DAY 1: ATHENS & THE ACROPOLIS =================
    {
      id: 'greece-day-1',
      dayNumber: 1,
      title: 'Athens and the Acropolis',
      subtitle: 'City-states, a marble temple, and a new way to vote',
      estimatedMinutes: 9,
      badgeEmoji: '🏛️',
      badgeName: 'Acropolis Explorer',
      locationLabel: 'Athens, Greece',
      yearLabel: 'c. 508 – 432 BCE',
      slides: [
        {
          id: 'gr1-s1',
          title: 'A Temple on the Hill',
          illustrationId: 'greece-acropolis',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-parthenon',
              x: 50,
              y: 27,
              emoji: '🏛️',
              label: 'The Parthenon',
              detailAge8:
                'The Parthenon is a marble temple on top of the Acropolis. It has rows of tall columns all the way around. It is more than 2,400 years old!',
              detailAge5: 'This big white temple has lots of tall columns. It is super old!',
            },
            {
              id: 'hs-voters',
              x: 20,
              y: 74,
              emoji: '✋',
              label: 'Citizens Voting',
              detailAge8:
                'Athenian citizens met on a hill called the Pnyx to make choices together. They voted by raising their hands.',
              detailAge5: 'People raised their hands to vote, just like in class!',
            },
          ],
          vocab: {
            term: 'Acropolis',
            pronunciation: 'uh-KROP-uh-lis',
            meaningAge8: 'A high, rocky hill in a Greek city. The name means high city. The Acropolis of Athens has famous temples on top.',
            meaningAge5: 'A tall rocky hill with temples on top!',
          },
          textAge8:
            'Long ago, Greece was not one country. It was made of many city-states. A city-state was a city plus the farms around it. Athens and Sparta were two famous ones. Above Athens is a rocky hill called the Acropolis. A temple called the Parthenon stands on top.',
          textAge5:
            'Ancient Greece had lots of little cities. In Athens, a white temple sat on top of a big rocky hill!',
          funFact: 'Tap the temple on the hill and the people voting above to explore!',
        },
        {
          id: 'gr1-s2',
          title: 'Power to the People',
          illustrationId: 'greece-acropolis',
          cameraFocus: 'left',
          simId: 'greece-vote',
          widgetId: 'greece-democracy-vote',
          textAge8:
            'Around 508 BCE, Athens tried a new idea. It was called democracy. The word means rule by the people. Citizens met on a hill called the Pnyx. They talked about big choices for the city. Then they voted by raising their hands!',
          textAge5:
            'In Athens, people got to vote on big choices. They raised their hands to vote!',
        },
        {
          id: 'gr1-s3',
          title: 'Who Got to Vote?',
          illustrationId: 'greece-acropolis',
          cameraFocus: 'bottom',
          textAge8:
            'But not everyone in Athens could vote. Only citizens could, and citizens were free grown men born to Athenian families. Women could not vote. Enslaved people and people from other places could not vote either. Today, many more people get a say. That change took a very long time.',
          textAge5:
            'Back then, only grown men from Athens could vote. Moms, girls, and lots of others could not. Today many more people get to vote!',
        },
        {
          id: 'gr1-s4',
          title: 'A Temple for Athena',
          illustrationId: 'greece-acropolis',
          cameraFocus: 'center-zoom',
          textAge8:
            'The Parthenon was built from 447 to 432 BCE. It honored Athena, the goddess of wisdom. She was the goddess of the city. Workers cut white marble from a mountain nearby. Inside stood a huge statue of Athena. It was covered in gold and ivory.',
          textAge5:
            'The big temple was built for Athena. Inside was a giant statue of her, shining with gold!',
        },
      ],
      questions: [
        {
          id: 'gr1-q1',
          cardId: 'greece-democracy-meaning',
          type: 'multiple-choice',
          promptAge8: 'What does the word democracy mean?',
          promptAge5: 'What does democracy mean?',
          hintAge8: 'Think about who raised their hands to vote.',
          hintAge5: 'Who got to vote?',
          options: [
            { id: 'a', labelAge8: 'Rule by one king', labelAge5: 'One king is the boss', emoji: '👑' },
            { id: 'b', labelAge8: 'Rule by the gods', labelAge5: 'The gods are the boss', emoji: '⚡' },
            { id: 'c', labelAge8: 'Rule by the people', labelAge5: 'The people decide', emoji: '✋' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Democracy means rule by the people. Athens tried it around 508 BCE.',
          explanationAge5: 'Yes! The people decide together!',
        },
        {
          id: 'gr1-q2',
          cardId: 'greece-who-voted',
          type: 'true-false',
          promptAge8: 'Fact or Fib: In ancient Athens, everyone could vote, including women and girls.',
          promptAge5: 'Fact or Fib: In old Athens, everyone got to vote.',
          correctBool: false,
          explanationAge8: 'Fib! Only citizens could vote, and citizens were free grown men. Women, enslaved people, and people from other places could not.',
          explanationAge5: 'Fib! Only grown men from Athens got to vote back then.',
        },
        {
          id: 'gr1-q3',
          cardId: 'greece-parthenon-athena',
          type: 'multiple-choice',
          promptAge8: 'Which goddess was the Parthenon built to honor?',
          promptAge5: 'The big temple was built for which goddess?',
          options: [
            { id: 'a', labelAge8: 'Athena, goddess of wisdom', labelAge5: 'Athena', emoji: '🦉' },
            { id: 'b', labelAge8: 'Hera, queen of the gods', labelAge5: 'Hera', emoji: '🦚' },
            { id: 'c', labelAge8: 'Aphrodite, goddess of love', labelAge5: 'Aphrodite', emoji: '💗' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The Parthenon honored Athena, the special goddess of Athens.',
          explanationAge5: 'Yes! It was Athena’s temple!',
        },
        {
          id: 'gr1-q4',
          cardId: 'greece-day1-match',
          type: 'match',
          promptAge8: 'Match each word to what it means!',
          promptAge5: 'Match each word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '⛰️',
              leftAge8: 'Acropolis',
              leftAge5: 'Acropolis',
              rightAge8: 'A high rocky hill with temples on top',
              rightAge5: 'Tall hill with temples',
            },
            {
              id: 'm2',
              leftEmoji: '✋',
              leftAge8: 'Pnyx',
              leftAge5: 'Pnyx',
              rightAge8: 'The hill where citizens met to vote',
              rightAge5: 'The voting hill',
            },
            {
              id: 'm3',
              leftEmoji: '🏘️',
              leftAge8: 'City-state',
              leftAge5: 'City-state',
              rightAge8: 'A city plus the farms around it',
              rightAge5: 'A city and its farms',
            },
          ],
          explanationAge8: 'Acropolis Explorer badge earned! Next, race at the first Olympics.',
          explanationAge5: 'Hooray! You earned your Acropolis Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏺',
          title: 'Voting With Broken Pots',
          detailAge8:
            'Athenians could vote to send a person away from the city for ten years. Each voter scratched a name on a broken piece of pottery. Our word ostracize comes from this.',
          detailAge5: 'People scratched names on broken pots to vote!',
        },
        {
          emoji: '🎲',
          title: 'Picked by Lottery',
          detailAge8:
            'Many jobs in Athens were filled by lottery, not by votes. A stone machine with slots and colored tokens helped pick names fairly.',
          detailAge5: 'Some jobs were picked by a lucky draw, like pulling names from a hat!',
        },
        {
          emoji: '🏛️',
          title: 'Count the Columns',
          detailAge8:
            'The Parthenon has 8 columns across the front and back, and 17 along each side. That makes 46 outer columns in all.',
          detailAge5: 'The temple has 46 big columns around the outside!',
        },
      ],
    },
    // ================= DAY 2: THE FIRST OLYMPICS =================
    {
      id: 'greece-day-2',
      dayNumber: 2,
      title: 'The First Olympics',
      subtitle: 'A footrace, a truce, and a crown of olive leaves',
      estimatedMinutes: 9,
      badgeEmoji: '🫒',
      badgeName: 'Olive Wreath Winner',
      locationLabel: 'Olympia, Greece',
      yearLabel: '776 BCE (traditional date)',
      slides: [
        {
          id: 'gr2-s1',
          title: 'Welcome to Olympia',
          illustrationId: 'greece-olympia',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-runners',
              x: 50,
              y: 70,
              emoji: '🏃',
              label: 'The Stadion Race',
              detailAge8:
                'Runners raced straight down a long dirt track. The race was one stadium long, about 192 meters.',
              detailAge5: 'Zoom! Runners raced down a long dirt track!',
            },
            {
              id: 'hs-temple',
              x: 79,
              y: 29,
              emoji: '⚡',
              label: 'Temple of Zeus',
              detailAge8:
                'A big temple to Zeus stood at Olympia. Inside was a giant statue of Zeus made with gold and ivory.',
              detailAge5: 'This temple was for Zeus, the king of the gods in Greek stories!',
            },
          ],
          vocab: {
            term: 'Stadion',
            pronunciation: 'STAD-ee-on',
            meaningAge8: 'A footrace one stadium long, about 192 meters. It was the first event at the Olympics and gave us the word stadium.',
            meaningAge5: 'A running race down a long straight track!',
          },
          textAge8:
            'Olympia was not a city. It was a holy place in a green valley. Greeks came here to honor Zeus, the king of the gods. They held games here every four years. The traditional date of the first Olympics is 776 BCE.',
          textAge5:
            'Olympia was a special place in a green valley. Every four years, Greeks came to hold big games there!',
          funFact: 'Tap the runners and the temple above to explore!',
        },
        {
          id: 'gr2-s2',
          title: 'One Race Became Many',
          illustrationId: 'greece-olympia',
          cameraFocus: 'bottom',
          widgetId: 'greece-olympic-events',
          textAge8:
            'At first there was just one event. It was a footrace called the stadion. It was about 192 meters long. That is about two football fields! Later the games grew to five days. They added wrestling, jumping, and chariot races.',
          textAge5:
            'The first Olympics had just one race. Later they added jumping, wrestling, and horse races!',
        },
        {
          id: 'gr2-s3',
          title: 'A Promise Not to Fight',
          illustrationId: 'greece-olympia',
          cameraFocus: 'left',
          textAge8:
            'Greek city-states did not always get along. But the games were special. Messengers went out to announce a truce. A truce is a promise not to fight for a while. It helped athletes and fans travel to Olympia safely. Athletes came from many city-states.',
          textAge5:
            'Everyone made a promise: no fighting during the games! That way people could travel safely to watch.',
        },
        {
          id: 'gr2-s4',
          title: 'Olive Leaves, Not Medals',
          illustrationId: 'greece-olympia',
          cameraFocus: 'center-zoom',
          textAge8:
            'Winners did not get gold medals. They got a crown of olive leaves! The leaves came from a sacred olive tree at Olympia. Only free Greek men could compete. But girls had their own race at Olympia. It was called the Heraia, and it honored the goddess Hera.',
          textAge5:
            'Winners got a crown made of olive leaves! Girls had their very own race there too.',
        },
      ],
      questions: [
        {
          id: 'gr2-q1',
          cardId: 'greece-olive-wreath',
          type: 'multiple-choice',
          promptAge8: 'What prize did winners get at the ancient Olympics?',
          promptAge5: 'What did Olympic winners get?',
          options: [
            { id: 'a', labelAge8: 'A gold medal on a ribbon', labelAge5: 'A gold medal', emoji: '🥇' },
            { id: 'b', labelAge8: 'A crown of olive leaves', labelAge5: 'An olive leaf crown', emoji: '🫒' },
            { id: 'c', labelAge8: 'A shiny silver trophy cup', labelAge5: 'A trophy', emoji: '🏆' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Winners wore a crown of leaves from the sacred olive tree at Olympia.',
          explanationAge5: 'Yes! A crown made of olive leaves!',
        },
        {
          id: 'gr2-q2',
          cardId: 'greece-one-event',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The very first Olympics had only one event, a footrace.',
          promptAge5: 'Fact or Fib: The first Olympics had just one race.',
          correctBool: true,
          explanationAge8: 'Fact! The first event was the stadion, a footrace about 192 meters long. More events were added later.',
          explanationAge5: 'Fact! Just one running race at first!',
        },
        {
          id: 'gr2-q3',
          cardId: 'greece-games-for-zeus',
          type: 'multiple-choice',
          promptAge8: 'The games at Olympia were held to honor which god?',
          promptAge5: 'The Olympic games honored which god?',
          hintAge8: 'He was king of the gods in Greek stories.',
          hintAge5: 'The king of the gods!',
          options: [
            { id: 'a', labelAge8: 'Poseidon, god of the sea', labelAge5: 'Poseidon', emoji: '🔱' },
            { id: 'b', labelAge8: 'Hermes, the messenger god', labelAge5: 'Hermes', emoji: '🪽' },
            { id: 'c', labelAge8: 'Zeus, king of the gods', labelAge5: 'Zeus', emoji: '⚡' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! The games honored Zeus, and a big temple to Zeus stood at Olympia.',
          explanationAge5: 'Yes! The games were for Zeus!',
        },
        {
          id: 'gr2-q4',
          cardId: 'greece-day2-match',
          type: 'match',
          promptAge8: 'Match each Olympic word to what it means!',
          promptAge5: 'Match each Olympic word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🏃',
              leftAge8: 'Stadion',
              leftAge5: 'Stadion',
              rightAge8: 'A footrace about 192 meters long',
              rightAge5: 'A running race',
            },
            {
              id: 'm2',
              leftEmoji: '🤝',
              leftAge8: 'Truce',
              leftAge5: 'Truce',
              rightAge8: 'A promise not to fight during the games',
              rightAge5: 'No fighting',
            },
            {
              id: 'm3',
              leftEmoji: '🫒',
              leftAge8: 'Olive crown',
              leftAge5: 'Olive crown',
              rightAge8: 'The prize for a winner',
              rightAge5: 'The winner’s prize',
            },
          ],
          explanationAge8: 'Olive Wreath Winner badge earned! Next, meet the gods of Greek myths.',
          explanationAge5: 'You won! You earned your Olive Wreath Winner badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🗿',
          title: 'A Wonder of the World',
          detailAge8:
            'The giant statue of Zeus at Olympia was made by the sculptor Phidias. It was covered in gold and ivory. People called it one of the Seven Wonders of the Ancient World.',
          detailAge5: 'A giant statue of Zeus at Olympia was one of the Seven Wonders of the World!',
        },
        {
          emoji: '🔥',
          title: 'The Flame Starts at Olympia',
          detailAge8:
            'The Olympic torch for today’s games is still lit at Olympia in Greece. Then it travels to the city hosting the games.',
          detailAge5: 'The Olympic torch is still lit at Olympia today!',
        },
        {
          emoji: '🐎',
          title: 'A Woman Wins the Chariot Race',
          detailAge8:
            'In chariot races, the owner of the horses was named the winner. A Spartan woman named Kyniska owned winning horses. She became the first woman to win at Olympia.',
          detailAge5: 'A woman named Kyniska won because her horses were the fastest!',
        },
      ],
    },
    // ================= DAY 3: MYTHS & GODS =================
    {
      id: 'greece-day-3',
      dayNumber: 3,
      title: 'Myths, Gods & Heroes',
      subtitle: 'Mount Olympus, Homer’s poems, and a wooden horse',
      estimatedMinutes: 9,
      badgeEmoji: '📜',
      badgeName: 'Myth Keeper',
      locationLabel: 'Mount Olympus, Greece',
      yearLabel: 'Poems from c. 700s BCE',
      slides: [
        {
          id: 'gr3-s1',
          title: 'Stories of the Gods',
          illustrationId: 'greece-myths',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-olympus',
              x: 72,
              y: 24,
              emoji: '⛰️',
              label: 'Mount Olympus',
              detailAge8:
                'Mount Olympus is a real mountain. It is about 2,918 meters (9,573 feet) tall. In the myths, the gods lived at the top above the clouds.',
              detailAge5: 'In the stories, the gods lived way up on this cloudy mountain!',
            },
            {
              id: 'hs-vase',
              x: 22,
              y: 62,
              emoji: '🏺',
              label: 'A Painted Vase',
              detailAge8:
                'Greek artists painted scenes from myths on pots and vases. Many of these vases are in museums today.',
              detailAge5: 'Artists painted stories on pots like this one!',
            },
          ],
          vocab: {
            term: 'Myth',
            pronunciation: 'MITH',
            meaningAge8: 'An old story about gods and heroes. People told myths to explain the world. Myths are stories, not true history.',
            meaningAge5: 'An old make-believe story about gods and heroes!',
          },
          textAge8:
            'The ancient Greeks told many stories about gods and heroes. We call these stories myths. Myths are not true history. But they show us what people believed. In the myths, the main gods lived on Mount Olympus. It is the tallest mountain in Greece.',
          textAge5:
            'Greeks told amazing stories about gods and heroes. In the stories, the gods lived on a tall mountain!',
          funFact: 'Tap the cloudy mountain and the painted vase above to explore!',
        },
        {
          id: 'gr3-s2',
          title: 'Meet the Olympians',
          illustrationId: 'greece-myths',
          cameraFocus: 'top',
          widgetId: 'greece-gods-gallery',
          textAge8:
            'In the myths, each god had special jobs. Zeus was king of the gods. He ruled the sky and threw lightning bolts. Athena was the goddess of wisdom. Poseidon ruled the sea. Hermes carried messages with his winged sandals.',
          textAge5:
            'Zeus made thunder, Poseidon ruled the sea, and Hermes zipped around with wings on his shoes!',
        },
        {
          id: 'gr3-s3',
          title: 'Homer’s Great Poems',
          illustrationId: 'greece-myths',
          cameraFocus: 'left',
          textAge8:
            'Two famous poems are the Iliad and the Odyssey. People say a poet named Homer made them. They are about 2,700 years old. The Iliad tells of a war at a city called Troy. The Odyssey follows a hero named Odysseus. It takes him ten years to sail home!',
          textAge5:
            'A poet named Homer told about a hero who took ten whole years to sail home!',
        },
        {
          id: 'gr3-s4',
          title: 'The Wooden Horse Story',
          illustrationId: 'greece-myths',
          cameraFocus: 'right',
          textAge8:
            'In one famous story, the Greeks build a giant wooden horse. They leave it outside Troy like a gift. But it is a trick, with Greeks hiding inside! This is a story, not proven history. Troy was a real city in what is now Turkey. Experts still wonder how much of the story is true.',
          textAge5:
            'In one story, people hid inside a giant wooden horse as a sneaky trick! It is a story, not a true history.',
        },
      ],
      questions: [
        {
          id: 'gr3-q1',
          cardId: 'greece-mount-olympus',
          type: 'multiple-choice',
          promptAge8: 'In the Greek myths, where did the main gods live?',
          promptAge5: 'In the stories, where did the gods live?',
          options: [
            { id: 'a', labelAge8: 'On top of Mount Olympus', labelAge5: 'On a tall mountain', emoji: '⛰️' },
            { id: 'b', labelAge8: 'Under the sand in a desert', labelAge5: 'Under the sand', emoji: '🏜️' },
            { id: 'c', labelAge8: 'Inside a cave by the sea', labelAge5: 'In a sea cave', emoji: '🌊' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! In the myths, the gods lived on Mount Olympus, the tallest mountain in Greece.',
          explanationAge5: 'Yes! Way up on Mount Olympus!',
        },
        {
          id: 'gr3-q2',
          cardId: 'greece-myths-not-history',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Greek myths are true history that really happened.',
          promptAge5: 'Fact or Fib: Greek myths are true stories.',
          hintAge8: 'Think about what the word myth means.',
          hintAge5: 'Are they real or make-believe?',
          correctBool: false,
          explanationAge8: 'Fib! Myths are old stories. They show what people believed, but they are not true history.',
          explanationAge5: 'Fib! Myths are make-believe stories!',
        },
        {
          id: 'gr3-q3',
          cardId: 'greece-poseidon-sea',
          type: 'multiple-choice',
          promptAge8: 'In the myths, which god ruled the sea?',
          promptAge5: 'Which god ruled the sea?',
          options: [
            { id: 'a', labelAge8: 'Hermes, with winged sandals', labelAge5: 'Hermes', emoji: '🪽' },
            { id: 'b', labelAge8: 'Poseidon, with his three-pronged spear', labelAge5: 'Poseidon', emoji: '🔱' },
            { id: 'c', labelAge8: 'Athena, with her owl', labelAge5: 'Athena', emoji: '🦉' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Poseidon ruled the sea in the myths. He carried a trident, a spear with three points.',
          explanationAge5: 'Yes! Poseidon was the sea god!',
        },
        {
          id: 'gr3-q4',
          cardId: 'greece-day3-match',
          type: 'match',
          promptAge8: 'Match each god from the myths to their job!',
          promptAge5: 'Match each god!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '⚡',
              leftAge8: 'Zeus',
              leftAge5: 'Zeus',
              rightAge8: 'King of the gods and ruler of the sky',
              rightAge5: 'King of the sky',
            },
            {
              id: 'm2',
              leftEmoji: '🦉',
              leftAge8: 'Athena',
              leftAge5: 'Athena',
              rightAge8: 'Goddess of wisdom',
              rightAge5: 'Super smart goddess',
            },
            {
              id: 'm3',
              leftEmoji: '🪽',
              leftAge8: 'Hermes',
              leftAge5: 'Hermes',
              rightAge8: 'Messenger with winged sandals',
              rightAge5: 'Speedy messenger',
            },
          ],
          explanationAge8: 'Myth Keeper badge earned! Next, ask big questions with Greek thinkers.',
          explanationAge5: 'Yay! You earned your Myth Keeper badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '👁️',
          title: 'Odysseus Tricks a Giant',
          detailAge8:
            'In the Odyssey, Odysseus meets a one-eyed giant called a Cyclops. Odysseus says his name is Nobody. Later, the giant yells that Nobody tricked him, so no one comes to help!',
          detailAge5: 'In one story, a hero told a giant his name was Nobody. What a silly trick!',
        },
        {
          emoji: '👟',
          title: 'Nike Means Victory',
          detailAge8:
            'Nike was the goddess of victory in Greek myths. Artists often showed her with wings. A famous sneaker company is named after her.',
          detailAge5: 'Nike was the winged goddess of winning!',
        },
        {
          emoji: '📖',
          title: 'Stories Told Out Loud',
          detailAge8:
            'The Iliad and the Odyssey were probably told out loud for a long time before they were written down. Experts still debate who Homer really was.',
          detailAge5: 'People told these long stories out loud before they were written in books!',
        },
      ],
    },
    // ================= DAY 4: GREAT THINKERS =================
    {
      id: 'greece-day-4',
      dayNumber: 4,
      title: 'Great Thinkers and Big Ideas',
      subtitle: 'Questions, schools, doctors, and theater masks',
      estimatedMinutes: 10,
      badgeEmoji: '💡',
      badgeName: 'Big Thinker',
      locationLabel: 'Athens & Syracuse',
      yearLabel: 'c. 470 – 212 BCE',
      slides: [
        {
          id: 'gr4-s1',
          title: 'A City Full of Questions',
          illustrationId: 'greece-thinkers',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-thinkers',
              x: 34,
              y: 64,
              emoji: '💬',
              label: 'Thinkers Talking',
              detailAge8:
                'Thinkers met in open courtyards to talk and argue in a friendly way. Students listened and asked questions too.',
              detailAge5: 'These friends are talking about big ideas together!',
            },
            {
              id: 'hs-theater',
              x: 80,
              y: 40,
              emoji: '🎭',
              label: 'The Open-Air Theater',
              detailAge8:
                'Greek theaters were built into hillsides. Rows of stone seats curved around a round stage area. People in the back could still hear the actors.',
              detailAge5: 'People sat on stone steps on a hill to watch plays!',
            },
          ],
          vocab: {
            term: 'Philosopher',
            pronunciation: 'fih-LOSS-uh-fer',
            meaningAge8: 'A person who thinks hard about big questions, like what is fair or true. The Greek word means lover of wisdom.',
            meaningAge5: 'Someone who loves to ask big questions!',
          },
          textAge8:
            'Some Greeks loved to ask big questions. What is fair? What makes a good friend? How does the world work? People who study questions like these are called philosophers. The word means lovers of wisdom.',
          textAge5:
            'Some Greeks loved to ask big questions, like what makes a good friend!',
          funFact: 'Tap the thinkers and the theater above to explore!',
        },
        {
          id: 'gr4-s2',
          title: 'Socrates and His Questions',
          illustrationId: 'greece-thinkers',
          cameraFocus: 'left',
          widgetId: 'greece-big-ideas',
          textAge8:
            'Socrates lived in Athens. He did not write books. Instead he walked around asking people questions. Each answer led to a new question. His student Plato wrote down many of his talks. Later, Plato started a school called the Academy.',
          textAge5:
            'Socrates asked lots and lots of questions! His student Plato started a school.',
        },
        {
          id: 'gr4-s3',
          title: 'Teachers and Doctors',
          illustrationId: 'greece-thinkers',
          cameraFocus: 'center-zoom',
          textAge8:
            'Plato taught a student named Aristotle. Aristotle looked closely at plants and animals. He also taught a young prince named Alexander. Hippocrates was a Greek doctor. He looked for natural causes of sickness. Many new doctors still make a promise named after him.',
          textAge5:
            'Aristotle loved studying animals. A doctor named Hippocrates helped people get well!',
        },
        {
          id: 'gr4-s4',
          title: 'Eureka! And Theater Masks',
          illustrationId: 'greece-thinkers',
          cameraFocus: 'right',
          textAge8:
            'Archimedes was a math whiz from the Greek city of Syracuse. A legend says he jumped out of his bath and shouted Eureka! That means I found it! The bath story is just a legend. But his ideas about floating and levers are real. Greeks also loved plays. Actors wore big masks with happy or sad faces.',
          textAge5:
            'A story says a math whiz yelled Eureka in his bath! Greek actors wore big funny and sad masks.',
        },
      ],
      questions: [
        {
          id: 'gr4-q1',
          cardId: 'greece-socrates-questions',
          type: 'multiple-choice',
          promptAge8: 'How did Socrates like to teach?',
          promptAge5: 'What did Socrates love to do?',
          options: [
            { id: 'a', labelAge8: 'By writing many thick books', labelAge5: 'Write books', emoji: '📚' },
            { id: 'b', labelAge8: 'By giving tests with no talking', labelAge5: 'Give quiet tests', emoji: '🤫' },
            { id: 'c', labelAge8: 'By asking people question after question', labelAge5: 'Ask questions', emoji: '❓' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Socrates taught by asking questions. He did not write books. Plato wrote down his talks.',
          explanationAge5: 'Yes! He asked lots of questions!',
        },
        {
          id: 'gr4-q2',
          cardId: 'greece-eureka-legend',
          type: 'true-false',
          promptAge8: 'Fact or Fib: We know for sure that Archimedes jumped out of his bath and shouted Eureka!',
          promptAge5: 'Fact or Fib: We know for sure a math whiz yelled Eureka in his bath.',
          hintAge8: 'The story was written down about 200 years after Archimedes lived.',
          hintAge5: 'Is it a legend?',
          correctBool: false,
          explanationAge8: 'Fib! The bath story is a legend, written down long after he lived. His math about floating is real, though.',
          explanationAge5: 'Fib! It is just a fun legend!',
        },
        {
          id: 'gr4-q3',
          cardId: 'greece-aristotle-teacher',
          type: 'multiple-choice',
          promptAge8: 'Who was Aristotle’s teacher?',
          promptAge5: 'Who taught Aristotle?',
          options: [
            { id: 'a', labelAge8: 'Plato, who started the Academy', labelAge5: 'Plato', emoji: '🏫' },
            { id: 'b', labelAge8: 'Zeus, king of the gods', labelAge5: 'Zeus', emoji: '⚡' },
            { id: 'c', labelAge8: 'Alexander the Great', labelAge5: 'Alexander', emoji: '👑' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Aristotle studied at Plato’s Academy. Later, Aristotle taught young Alexander.',
          explanationAge5: 'Yes! Plato was his teacher!',
        },
        {
          id: 'gr4-q4',
          cardId: 'greece-day4-match',
          type: 'match',
          promptAge8: 'Match each Greek thinker to what they are known for!',
          promptAge5: 'Match each thinker!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '❓',
              leftAge8: 'Socrates',
              leftAge5: 'Socrates',
              rightAge8: 'Taught by asking questions',
              rightAge5: 'Asked questions',
            },
            {
              id: 'm2',
              leftEmoji: '🩺',
              leftAge8: 'Hippocrates',
              leftAge5: 'Hippocrates',
              rightAge8: 'A doctor who looked for natural causes of sickness',
              rightAge5: 'A doctor',
            },
            {
              id: 'm3',
              leftEmoji: '🛁',
              leftAge8: 'Archimedes',
              leftAge5: 'Archimedes',
              rightAge8: 'Math whiz who studied floating and levers',
              rightAge5: 'Math whiz',
            },
          ],
          explanationAge8: 'Big Thinker badge earned! Next, shop at a Greek market and find Greek words.',
          explanationAge5: 'Great thinking! You earned your Big Thinker badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🎭',
          title: 'A Theater for 14,000',
          detailAge8:
            'The ancient theater at Epidaurus could seat about 14,000 people. It is famous for sound. Visitors say a coin dropped on the stage can be heard high in the seats.',
          detailAge5: 'One Greek theater had room for about 14,000 people!',
        },
        {
          emoji: '🤫',
          title: 'The Doctor’s Promise',
          detailAge8:
            'In the Hippocratic Oath, doctors promised to help the sick and to keep their patients’ secrets private. Doctors today take newer versions of the promise.',
          detailAge5: 'Doctors promise to help sick people and keep their secrets!',
        },
        {
          emoji: '⚖️',
          title: 'Move the World With a Lever',
          detailAge8:
            'Archimedes explained how a lever works. A long bar resting on a point can help you lift something heavy. A seesaw is a kind of lever!',
          detailAge5: 'A seesaw is a lever. Archimedes figured out how levers work!',
        },
      ],
    },
    // ================= DAY 5: DAILY LIFE & GREEK GIFTS =================
    {
      id: 'greece-day-5',
      dayNumber: 5,
      title: 'Daily Life and Greek Gifts',
      subtitle: 'The agora, school, the alphabet, and Greek words we still use',
      estimatedMinutes: 10,
      badgeEmoji: '🔤',
      badgeName: 'Word Detective',
      locationLabel: 'The Agora of Athens',
      yearLabel: 'c. 500 – 146 BCE',
      slides: [
        {
          id: 'gr5-s1',
          title: 'Shopping at the Agora',
          illustrationId: 'greece-agora',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-pottery',
              x: 26,
              y: 66,
              emoji: '🏺',
              label: 'The Pottery Stall',
              detailAge8:
                'Athens was famous for painted pottery. Pots held water, wine, and olive oil. Many were painted in black and orange.',
              detailAge5: 'Look at all the painted pots! They held water and olive oil.',
            },
            {
              id: 'hs-stoa',
              x: 66,
              y: 38,
              emoji: '🏛️',
              label: 'The Shady Stoa',
              detailAge8:
                'A stoa was a long building with a row of columns in front. People met there to talk, shop, and stay out of the sun.',
              detailAge5: 'People rested in the shade under these columns!',
            },
          ],
          vocab: {
            term: 'Agora',
            pronunciation: 'AG-uh-ruh',
            meaningAge8: 'An open square in a Greek city where people shopped, met friends, and talked about news.',
            meaningAge5: 'A big outdoor market where people shopped and chatted!',
          },
          textAge8:
            'Every Greek city had an agora. It was a big open square. People shopped for olives, fish, cheese, and pots. Friends met to chat and share news. Long rows of columns gave shade from the hot sun.',
          textAge5:
            'The agora was a busy outdoor market. People bought olives and pots and chatted with friends!',
          funFact: 'Tap the pottery stall and the shady columns above to explore!',
        },
        {
          id: 'gr5-s2',
          title: 'Alpha, Beta, Alphabet!',
          illustrationId: 'greece-agora',
          cameraFocus: 'center-zoom',
          widgetId: 'greece-greek-words',
          textAge8:
            'The Greeks borrowed letters from a group of sea traders called Phoenicians. Then they added letters for vowel sounds. The first two Greek letters are alpha and beta. Put them together and you get alphabet! Many English words come from Greek too.',
          textAge5:
            'The first two Greek letters are alpha and beta. Put them together and you get alphabet!',
        },
        {
          id: 'gr5-s3',
          title: 'Growing Up in Greece',
          illustrationId: 'greece-agora',
          cameraFocus: 'left',
          textAge8:
            'In Athens, families who could pay sent boys to school at about age six or seven. Boys learned to read, play music, and stay fit. Most girls learned at home. They learned to spin wool, weave cloth, and run a home. In Sparta, girls ran races and stayed strong too.',
          textAge5:
            'Some boys went to school to read and sing. Most girls learned at home. In Sparta, girls ran races!',
        },
        {
          id: 'gr5-s4',
          title: 'Greek Ideas Travel Far',
          illustrationId: 'greece-agora',
          cameraFocus: 'right',
          textAge8:
            'A king named Alexander the Great was born in 356 BCE. His lands reached from Greece to Egypt and India. Greek ideas spread with him. Later, Rome grew strong. In 146 BCE, Rome took control of Greece. But the Romans loved Greek art and ideas, and they kept them going.',
          textAge5:
            'A king named Alexander spread Greek ideas far away. Later the Romans took over, but they loved Greek ideas too!',
        },
      ],
      questions: [
        {
          id: 'gr5-q1',
          cardId: 'greece-agora-market',
          type: 'multiple-choice',
          promptAge8: 'What was an agora in a Greek city?',
          promptAge5: 'What was an agora?',
          options: [
            { id: 'a', labelAge8: 'A deep well for water', labelAge5: 'A well', emoji: '🪣' },
            { id: 'b', labelAge8: 'An open square for shopping and meeting friends', labelAge5: 'A busy market', emoji: '🛒' },
            { id: 'c', labelAge8: 'A ship for sailing to Egypt', labelAge5: 'A ship', emoji: '⛵' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! The agora was an open square where people shopped, talked, and shared news.',
          explanationAge5: 'Yes! The agora was a busy market!',
        },
        {
          id: 'gr5-q2',
          cardId: 'greece-alpha-beta',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The word alphabet comes from alpha and beta, the first two Greek letters.',
          promptAge5: 'Fact or Fib: Alpha plus beta makes the word alphabet.',
          correctBool: true,
          explanationAge8: 'Fact! Alpha and beta are the first two letters of the Greek alphabet.',
          explanationAge5: 'Fact! Alpha, beta, alphabet!',
        },
        {
          id: 'gr5-q3',
          cardId: 'greece-word-roots-match',
          type: 'match',
          promptAge8: 'Match each English word to its Greek meaning!',
          promptAge5: 'Match each word to what it means!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🦛',
              leftAge8: 'Hippopotamus',
              leftAge5: 'Hippo',
              rightAge8: 'River horse',
              rightAge5: 'River horse',
            },
            {
              id: 'm2',
              leftEmoji: '🦖',
              leftAge8: 'Dinosaur',
              leftAge5: 'Dinosaur',
              rightAge8: 'Terrible lizard',
              rightAge5: 'Big scary lizard',
            },
            {
              id: 'm3',
              leftEmoji: '📞',
              leftAge8: 'Telephone',
              leftAge5: 'Telephone',
              rightAge8: 'Far-away sound',
              rightAge5: 'Far-away sound',
            },
          ],
          explanationAge8: 'Great word detective work! These English words are built from Greek parts.',
          explanationAge5: 'You did it! Those words come from Greek!',
        },
        {
          id: 'gr5-q4',
          cardId: 'greece-timeline-order',
          type: 'order',
          promptAge8: 'Put these events in ancient Greece in order, from earliest to latest!',
          promptAge5: 'Put these in order, first to last!',
          hintAge8: 'The first Olympics came first, and Rome came last.',
          hintAge5: 'The first race came first!',
          orderItems: [
            { id: 'o1', labelAge8: '776 BCE: The first Olympics (traditional date)', labelAge5: 'The first Olympic race', emoji: '🏃' },
            { id: 'o2', labelAge8: '432 BCE: The Parthenon is finished', labelAge5: 'The big temple is finished', emoji: '🏛️' },
            { id: 'o3', labelAge8: '356 BCE: Alexander the Great is born', labelAge5: 'Alexander is born', emoji: '👶' },
            { id: 'o4', labelAge8: '146 BCE: Rome takes control of Greece', labelAge5: 'Rome takes over', emoji: '🦅' },
          ],
          explanationAge8: 'Word Detective badge earned! You traveled through about 600 years of ancient Greek history.',
          explanationAge5: 'Amazing! You earned your Word Detective badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🥧',
          title: 'Pi Is a Greek Letter',
          detailAge8:
            'Math still uses Greek letters. The letter pi, written π, stands for how many times a circle’s width fits around its edge. It is a little more than 3.',
          detailAge5: 'Math uses a Greek letter called pi to talk about circles!',
        },
        {
          emoji: '🏙️',
          title: 'A City Named Alexandria',
          detailAge8:
            'Alexander started a city in Egypt in 331 BCE and named it Alexandria, after himself. It became a big center for learning, where people spoke Greek.',
          detailAge5: 'Alexander named a city in Egypt after himself: Alexandria!',
        },
        {
          emoji: '🏺',
          title: 'Black and Orange Pots',
          detailAge8:
            'Athenian potters made orange clay pots with shiny black paint. Some showed black figures on orange. Others showed orange figures on black. They show us scenes of daily life and myths.',
          detailAge5: 'Greek pots were orange and black, with pictures of people and stories!',
        },
      ],
    },
  ],
};
