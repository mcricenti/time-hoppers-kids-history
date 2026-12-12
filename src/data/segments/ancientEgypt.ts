import type { HistorySegment } from '../../types/history';

export const ancientEgyptSegment: HistorySegment = {
  id: 'ancient-egypt',
  title: 'Ancient Egypt',
  era: '3100 BCE – 30 BCE',
  subtitle: 'Pyramids, Pharaohs, Mummies & Secret Writing',
  emoji: '🐪',
  themeColor: '#92400e',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 55%, #f59e0b 100%)',
  heroIllustrationId: 'egypt-pyramids',
  descriptionAge8:
    'Journey back 5,000 years to the sunny Nile River! Meet boy king Tutankhamun, uncover how workers raised the Great Pyramids, discover why cats were treated like royalty, and crack the code of hieroglyphics.',
  descriptionAge5:
    'Zoom back in time to sunny pyramids and golden kings! Sail down the Nile River, meet King Tut, say hi to sacred Egyptian cats, and read secret picture writing!',
  missions: [
    {
      id: 'egypt-day-1',
      dayNumber: 1,
      title: 'The Gift of the Nile',
      subtitle: 'How one giant river made a desert bloom',
      estimatedMinutes: 8,
      badgeEmoji: '🌊',
      badgeName: 'Nile Navigator',
      slides: [
        {
          id: 'e1-s1',
          title: 'A Green Ribbon in the Desert',
          illustrationId: 'egypt-nile',
          textAge8:
            'Five thousand years ago, almost all of Egypt was hot, sandy desert — except along the Nile River, the longest river in Africa! Every summer, the Nile gently overflowed its banks and left behind dark, rich mud perfect for growing wheat, figs, and vegetables.',
          textAge5:
            'Long, long ago in sunny Egypt, a giant river called the Nile brought water right through the desert so farmers could grow yummy food!',
          funFact: 'Ancient Egyptians called the rich dark river mud "Kemet" — the Black Land!',
        },
        {
          id: 'e1-s2',
          title: 'Boats Made of Reeds',
          illustrationId: 'egypt-nile',
          textAge8:
            'The Nile was Egypt’s superhighway! People tied tall river plants called papyrus reeds together to build curved boats for fishing, carrying heavy rocks, and traveling between villages.',
          textAge5:
            'Instead of cars, Egyptians rode on boats down the Nile! They tied tall water plants together to make speedy river boats.',
        },
        {
          id: 'e1-s3',
          title: 'Three Seasons of the River',
          illustrationId: 'egypt-nile',
          textAge8:
            'Instead of four seasons, Ancient Egyptians tracked three: Flooding (Akhet), Planting (Peret), and Harvest (Shemu). They even dug canals and used a see-saw bucket tool called a shaduf to lift water onto dry fields!',
          textAge5:
            'Egyptians had three special seasons: River Flood Time, Seed Planting Time, and Harvest Pick-Your-Food Time!',
          funFact: 'Egyptian farmers were among the first people in history to bake raised puffy bread!',
        },
      ],
      questions: [
        {
          id: 'e1-q1',
          cardId: 'egypt-nile-river',
          type: 'multiple-choice',
          promptAge8: 'Which famous river allowed Ancient Egyptian farms and cities to thrive in the desert?',
          promptAge5: 'What was the giant river that helped food grow in Egypt?',
          options: [
            { id: 'a', labelAge8: 'The Nile River', labelAge5: 'The Nile River', emoji: '🌊' },
            { id: 'b', labelAge8: 'The Frozen Ice River', labelAge5: 'The Ice River', emoji: '🧊' },
            { id: 'c', labelAge8: 'The Chocolate River', labelAge5: 'The Candy River', emoji: '🍫' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Spot on! Without the Nile River’s yearly floods and fresh water, Ancient Egypt would have been mostly dry Sahara desert.',
          explanationAge5:
            'Yes! The Nile River gave Egypt water, rich mud, and a highway for boats!',
        },
        {
          id: 'e1-q2',
          cardId: 'egypt-papyrus-boats',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Ancient Egyptians built river boats by tying tall papyrus reeds together.',
          promptAge5: 'Fact or Fib: Egyptians tied tall river plants together to build boats.',
          correctBool: true,
          explanationAge8:
            'Fact! Papyrus reeds grew thick along the riverbanks and were woven into light, buoyant boats — as well as baskets, sandals, and paper!',
          explanationAge5:
            'Fact! Papyrus reeds floated great, so they made awesome boats!',
        },
        {
          id: 'e1-q3',
          cardId: 'egypt-mud-farming',
          type: 'multiple-choice',
          promptAge8: 'Why did Egyptian farmers look forward to the Nile’s yearly flood?',
          promptAge5: 'Why was the Nile flood actually helpful for farmers?',
          options: [
            { id: 'a', labelAge8: 'It left behind rich dark mud that helped crops grow', labelAge5: 'It left rich mud that helped yummy plants grow', emoji: '🌾' },
            { id: 'b', labelAge8: 'It washed away their houses on purpose', labelAge5: 'It turned farms into snow', emoji: '❄️' },
            { id: 'c', labelAge8: 'It filled the desert with dinosaurs', labelAge5: 'It brought dinosaurs', emoji: '🦕' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Exactly right! The floodwaters spread fresh mineral-rich silt across the fields like natural fertilizer.',
          explanationAge5:
            'You nailed it! That rich river mud helped wheat and veggies grow super tall!',
        },
      ],
    },
    {
      id: 'egypt-day-2',
      dayNumber: 2,
      title: 'Pharaohs & Boy King Tut',
      subtitle: 'Golden crowns, queens & a sparkling hidden tomb',
      estimatedMinutes: 8,
      badgeEmoji: '👑',
      badgeName: 'Royal Scribe',
      slides: [
        {
          id: 'e2-s1',
          title: 'Rulers of Two Lands',
          illustrationId: 'egypt-pharaoh',
          textAge8:
            'Ancient Egypt’s kings and queens were called Pharaohs. They wore a famous double crown — red and white combined — showing they ruled both Upper and Lower Egypt. Powerful women like Queen Hatshepsut and Cleopatra ruled Egypt too!',
          textAge5:
            'Egypt’s kings and queens were called Pharaohs! They wore a special red-and-white crown and kept Egypt’s rules and temples running.',
          funFact: 'Even Queen Hatshepsut sometimes wore a fake royal beard in statues to look like a traditional pharaoh!',
        },
        {
          id: 'e2-s2',
          title: 'A Nine-Year-Old King!',
          illustrationId: 'egypt-pharaoh',
          textAge8:
            'One of the most famous pharaohs was Tutankhamun — "King Tut" — who became ruler when he was only about 9 years old! That is almost the same age as an elementary school kid today.',
          textAge5:
            'King Tut became the king of Egypt when he was only NINE years old — just a little kid!',
        },
        {
          id: 'e2-s3',
          title: '"Wonderful Things!" (1922)',
          illustrationId: 'egypt-pharaoh',
          textAge8:
            'In 1922, archaeologist Howard Carter peeked through a tiny candlelit hole into King Tut’s hidden desert tomb. Inside shone over 5,000 golden treasures — chariots, board games, jewelry, and Tut’s glittering 24-pound solid gold mask!',
          textAge5:
            'Over 100 years ago, explorer Howard Carter found King Tut’s secret underground room filled with golden toys, games, and a shiny gold mask!',
          funFact: 'King Tut’s tomb even held board games called Senet for playing in the afterlife!',
        },
      ],
      questions: [
        {
          id: 'e2-q1',
          cardId: 'egypt-pharaoh-title',
          type: 'multiple-choice',
          promptAge8: 'What special title did the kings and queens of Ancient Egypt have?',
          promptAge5: 'What were the kings and queens of Ancient Egypt called?',
          options: [
            { id: 'a', labelAge8: 'Pharaoh', labelAge5: 'Pharaoh', emoji: '👑' },
            { id: 'b', labelAge8: 'Astronaut', labelAge5: 'Astronaut', emoji: '👨‍🚀' },
            { id: 'c', labelAge8: 'Viking Jarl', labelAge5: 'Pirate Captain', emoji: '🏴‍☠️' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Correct! "Pharaoh" originally meant "Great House" and became the royal title for Egypt’s supreme rulers.',
          explanationAge5:
            'Yes! They were called Pharaohs!',
        },
        {
          id: 'e2-q2',
          cardId: 'egypt-king-tut-age',
          type: 'true-false',
          promptAge8: 'Fact or Fib: King Tutankhamun became Pharaoh of Egypt when he was only about 9 years old.',
          promptAge5: 'Fact or Fib: King Tut became king when he was just 9 years old!',
          correctBool: true,
          explanationAge8:
            'Fact! Tutankhamun took the throne around age 9 and ruled for about ten years with help from royal advisors.',
          explanationAge5:
            'Fact! Imagine being king of a whole country at age 9!',
        },
        {
          id: 'e2-q3',
          cardId: 'egypt-carter-tomb',
          type: 'multiple-choice',
          promptAge8: 'What did Howard Carter find inside King Tut’s sealed tomb in 1922?',
          promptAge5: 'What was hiding inside King Tut’s secret room?',
          options: [
            { id: 'a', labelAge8: 'Over 5,000 golden treasures and his gold mask', labelAge5: 'Shiny gold treasures and a golden mask', emoji: '✨' },
            { id: 'b', labelAge8: 'A parked steam train', labelAge5: 'A choo-choo train', emoji: '🚂' },
            { id: 'c', labelAge8: 'Nothing except one empty cup', labelAge5: 'Only one empty cup', emoji: '🥤' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Amazing, right? Unlike most tombs that had been robbed long ago, King Tut’s tomb was nearly untouched and packed with gilded furniture, chariots, and his solid gold mask.',
          explanationAge5:
            'Sparkly gold everywhere! More than 5,000 treasures waited inside for 3,000 years!',
        },
      ],
    },
    {
      id: 'egypt-day-3',
      dayNumber: 3,
      title: 'Building the Great Pyramids',
      subtitle: '2.3 million stone blocks & the mysterious Sphinx',
      estimatedMinutes: 9,
      badgeEmoji: '🔺',
      badgeName: 'Pyramid Architect',
      slides: [
        {
          id: 'e3-s1',
          title: 'The Tallest Building for 3,800 Years!',
          illustrationId: 'egypt-pyramids',
          textAge8:
            'Around 2560 BCE, Pharaoh Khufu ordered the Great Pyramid of Giza built as his royal tomb. Made of roughly 2.3 MILLION giant limestone blocks, it was the tallest human-made structure on Earth for nearly 3,800 years!',
          textAge5:
            'The Great Pyramid is made of over TWO MILLION giant stone blocks stacked way up high! For thousands of years, nothing taller was ever built!',
          funFact: 'Originally, the pyramids were covered in bright white limestone that gleamed like a mirror in the sun!',
        },
        {
          id: 'e3-s2',
          title: 'Skilled Builders, Not Magic!',
          illustrationId: 'egypt-pyramids',
          textAge8:
            'Archaeologists discovered a whole town near Giza where skilled builders, bakers, and doctors lived. Workers wet the desert sand with water to slide heavy stone sleds smoothly and hauled blocks up huge mud-brick ramps!',
          textAge5:
            'How did people lift those giant rocks without cranes? Clever teams slid rocks on wooden sleds over wet sand and pushed them up big dirt ramps!',
        },
        {
          id: 'e3-s3',
          title: 'Guard of the Pyramids: The Great Sphinx',
          illustrationId: 'egypt-pyramids',
          textAge8:
            'Sitting right near the pyramids is the Great Sphinx — a colossal statue carved out of one giant ridge of bedrock with the body of a resting lion and the face of a pharaoh!',
          textAge5:
            'Right beside the pyramids sits the giant Great Sphinx! It has the strong body of a lion and the face of a pharaoh!',
          funFact: 'The Great Pyramid is the only one of the Seven Wonders of the Ancient World still standing today!',
        },
      ],
      questions: [
        {
          id: 'e3-q1',
          cardId: 'egypt-pyramid-purpose',
          type: 'multiple-choice',
          promptAge8: 'Why did Ancient Egyptians build huge stone pyramids?',
          promptAge5: 'What were the giant pyramids built to be?',
          options: [
            { id: 'a', labelAge8: 'Grand royal tombs for pharaohs', labelAge5: 'Special royal tombs for pharaohs', emoji: '🔺' },
            { id: 'b', labelAge8: 'Giant snow-cone stands', labelAge5: 'Ice cream shops', emoji: '🍧' },
            { id: 'c', labelAge8: 'Rocket launch pads', labelAge5: 'Spaceship pads', emoji: '🚀' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Right! Pyramids were built to protect the pharaoh’s mummy and treasures on their journey to the afterlife.',
          explanationAge5:
            'Yes! Pyramids were safe stone palaces built as royal tombs for pharaohs!',
        },
        {
          id: 'e3-q2',
          cardId: 'egypt-wet-sand',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Pouring water onto desert sand in front of heavy sleds actually made sliding pyramid stones MUCH easier.',
          promptAge5: 'Fact or Fib: Wetting the sand helped Egyptian workers slide heavy stone blocks on sleds.',
          correctBool: true,
          explanationAge8:
            'Fact! Scientists tested this and proved that wet sand cuts friction in half so teams could pull multi-ton limestone blocks smoothly.',
          explanationAge5:
            'Fact! A little water on the sand made the sled glide way smoother!',
        },
        {
          id: 'e3-q3',
          cardId: 'egypt-sphinx',
          type: 'multiple-choice',
          promptAge8: 'What two things combine to form the Great Sphinx statue at Giza?',
          promptAge5: 'The Great Sphinx has the face of a pharaoh and the body of what animal?',
          options: [
            { id: 'a', labelAge8: 'A lion’s body and a pharaoh’s head', labelAge5: 'A strong lion', emoji: '🦁' },
            { id: 'b', labelAge8: 'A dolphin’s body and an eagle’s head', labelAge5: 'A dolphin', emoji: '🐬' },
            { id: 'c', labelAge8: 'A crocodile’s body and a robot’s head', labelAge5: 'A crocodile', emoji: '🐊' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Correct! The Great Sphinx combines a lion’s fierce strength with a pharaoh’s royal wisdom.',
          explanationAge5:
            'ROAR! A lion’s body and a king’s face!',
        },
      ],
    },
    {
      id: 'egypt-day-4',
      dayNumber: 4,
      title: 'Mummies & Sacred Cats',
      subtitle: 'Preparing for the afterlife & Egypt’s favorite pets',
      estimatedMinutes: 8,
      badgeEmoji: '🐈',
      badgeName: 'Temple Guardian',
      slides: [
        {
          id: 'e4-s1',
          title: 'Getting Ready for a Forever Adventure',
          illustrationId: 'egypt-mummies',
          textAge8:
            'Ancient Egyptians believed life continued in a peaceful "Field of Reeds" after death. To keep a body preserved for that journey, special priests dried it with natural salt called natron for 40 days, then wrapped it tightly in hundreds of yards of linen cloth — creating a mummy!',
          textAge5:
            'Egyptians believed people kept living in a happy forever-land! Priests dried a royal body with special salt and wrapped it neatly in long white cloth strips to make a mummy.',
          funFact: 'The salt used to make mummies, called natron, came from dry desert lake beds!',
        },
        {
          id: 'e4-s2',
          title: 'Painted Coffins & Magic Amulets',
          illustrationId: 'egypt-mummies',
          textAge8:
            'Priests tucked tiny good-luck charms called scarab beetles inside the linen wraps, and painted colorful eyes and spells onto wooden coffins called sarcophagi so the spirit could recognize its home.',
          textAge5:
            'Mummies were tucked inside bright painted wooden boxes with tiny beetle charms for good luck!',
        },
        {
          id: 'e4-s3',
          title: 'Why Cats Were Treated Like Royalty!',
          illustrationId: 'egypt-mummies',
          textAge8:
            'Egyptians adored cats! Cats protected grain barns by catching mice and even chased away venomous snakes. The cat-headed goddess Bastet stood for joy and protection, and beloved family cats were sometimes given tiny mummies of their own!',
          textAge5:
            'Ancient Egyptians LOVED cats! Cats kept mice out of the food barns and chased snakes away. People treated kitties like tiny royalty!',
          funFact: 'The Egyptian word for cat was "miu" — pronounced just like "meow!"',
        },
      ],
      questions: [
        {
          id: 'e4-q1',
          cardId: 'egypt-mummy-salt',
          type: 'multiple-choice',
          promptAge8: 'What natural ingredient did priests pack around a body to dry it out before wrapping a mummy?',
          promptAge5: 'What did Egyptians use to dry out a mummy before wrapping it in cloth?',
          options: [
            { id: 'a', labelAge8: 'Natron (a natural desert salt)', labelAge5: 'Special desert salt', emoji: '🧂' },
            { id: 'b', labelAge8: 'Warm maple syrup', labelAge5: 'Sticky syrup', emoji: '🥞' },
            { id: 'c', labelAge8: 'Ocean seaweed', labelAge5: 'Green seaweed', emoji: '🌿' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Correct! Natron salt soaked up moisture, stopping decay so mummies stayed preserved for thousands of years.',
          explanationAge5:
            'Yes! Special desert salt dried everything out so it lasted for thousands of years!',
        },
        {
          id: 'e4-q2',
          cardId: 'egypt-cats',
          type: 'multiple-choice',
          promptAge8: 'Why were cats so prized and protected in Ancient Egypt?',
          promptAge5: 'Why did Ancient Egyptians love having cats around?',
          options: [
            { id: 'a', labelAge8: 'They guarded grain from mice and chased away snakes', labelAge5: 'They caught mice and protected the food', emoji: '🐈' },
            { id: 'b', labelAge8: 'They built the stone pyramids by themselves', labelAge5: 'They stacked pyramid rocks', emoji: '🧱' },
            { id: 'c', labelAge8: 'They sailed cargo ships across the sea', labelAge5: 'They drove river boats', emoji: '⛵' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Meow-velous! Cats kept mice, rats, and snakes away from homes and grain silos — protecting the food supply of Egypt!',
          explanationAge5:
            'Purr-fect! Helpful kitties kept sneaky mice away from the yummy bread and grain!',
        },
        {
          id: 'e4-q3',
          cardId: 'egypt-mummy-word',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Ancient Egyptian word for cat sounded like "miu" (almost like "meow").',
          promptAge5: 'Fact or Fib: In Ancient Egypt, the word for cat sounded just like "meow!"',
          correctBool: true,
          explanationAge8:
            'Fact! Historians know from hieroglyphics that Egyptians literally named the animal after the sound it makes: miu!',
          explanationAge5:
            'Fact! Miu! Even 4,000 years ago, kitties said meow!',
        },
      ],
    },
    {
      id: 'egypt-day-5',
      dayNumber: 5,
      title: 'Secret Picture Writing',
      subtitle: 'Hieroglyphics, papyrus scrolls & the Rosetta Stone',
      estimatedMinutes: 9,
      badgeEmoji: '🪶',
      badgeName: 'Code Breaker',
      slides: [
        {
          id: 'e5-s1',
          title: 'Birds, Eyes & Sun Disks',
          illustrationId: 'egypt-hieroglyphs',
          textAge8:
            'Instead of our 26-letter alphabet, Ancient Egyptians wrote with over 700 picture signs called hieroglyphics! An owl stood for the "M" sound, a mouth stood for "R", and a royal name was circled inside an oval frame called a cartouche.',
          textAge5:
            'Egyptians wrote using tiny pictures called hieroglyphics! An owl picture, a wavy water line, and a sun could spell out real words and royal names!',
          funFact: 'Hieroglyphics could be read left-to-right, right-to-left, OR top-to-bottom — you knew which way to read by seeing which direction the animal faces looked!',
        },
        {
          id: 'e5-s2',
          title: 'Paper From River Plants',
          illustrationId: 'egypt-hieroglyphs',
          textAge8:
            'Young scribes went to special schools for years to memorize hundreds of signs. They dipped reed brushes in black soot ink and wrote on smooth sheets pressed from papyrus plants — which is where our English word "paper" comes from!',
          textAge5:
            'Kids who trained to be writers used reed paintbrushes on flat sheets made from river plants called papyrus — that’s where the word "paper" comes from!',
        },
        {
          id: 'e5-s3',
          title: 'Cracking the Code: The Rosetta Stone',
          illustrationId: 'egypt-hieroglyphs',
          textAge8:
            'For 1,400 years, nobody left alive could read hieroglyphics! Then in 1799, soldiers found the Rosetta Stone — a carved rock slab with the SAME royal message written in three scripts, including Ancient Greek! Using it, scholar Jean-François Champollion unlocked the code in 1822.',
          textAge5:
            'For a super long time, nobody could read the lost picture writing! Then people found a magic clue rock called the Rosetta Stone with two languages side by side, and finally cracked the secret code!',
        },
      ],
      questions: [
        {
          id: 'e5-q1',
          cardId: 'egypt-hieroglyphics',
          type: 'multiple-choice',
          promptAge8: 'What do we call Ancient Egypt’s picture-based writing system?',
          promptAge5: 'What was Egypt’s cool picture writing called?',
          options: [
            { id: 'a', labelAge8: 'Hieroglyphics', labelAge5: 'Hieroglyphics', emoji: '🪶' },
            { id: 'b', labelAge8: 'Morse Code', labelAge5: 'Beep-Boop Code', emoji: '📡' },
            { id: 'c', labelAge8: 'Emoji Texting', labelAge5: 'Phone Emojis', emoji: '😜' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! "Hieroglyph" comes from Greek words meaning "sacred carvings" because Egyptians carved them onto temple walls and tombs.',
          explanationAge5:
            'You got it! Hieroglyphics — ancient picture writing!',
        },
        {
          id: 'e5-q2',
          cardId: 'egypt-rosetta-stone',
          type: 'multiple-choice',
          promptAge8: 'How did the Rosetta Stone help scholars finally read hieroglyphics?',
          promptAge5: 'Why was the Rosetta Stone such an awesome clue?',
          options: [
            { id: 'a', labelAge8: 'It had the same message written in hieroglyphics and Greek', labelAge5: 'It had the same message in two languages so people could match words', emoji: '🪨' },
            { id: 'b', labelAge8: 'It was a glowing smartphone screen', labelAge5: 'It had a screen inside', emoji: '💡' },
            { id: 'c', labelAge8: 'It played recorded voice messages', labelAge5: 'It talked out loud', emoji: '🔊' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Brilliant detective work! Because scholars could already read Ancient Greek, matching the royal names inside cartouches unlocked the entire hieroglyphic code.',
          explanationAge5:
            'Smart! Matching a language people knew with the secret pictures cracked the code!',
        },
        {
          id: 'e5-q3',
          cardId: 'egypt-timeline',
          type: 'order',
          promptAge8: 'Put these Ancient Egypt events in order from OLDEST to NEWEST!',
          promptAge5: 'Put Egypt’s story in order from 1st to 3rd!',
          orderItems: [
            { id: 'eo1', labelAge8: 'Farmers settle along the Nile River', labelAge5: 'Farmers grow food by the Nile', emoji: '🌊' },
            { id: 'eo2', labelAge8: 'Pharaohs build the Great Pyramids', labelAge5: 'Pharaohs build giant pyramids', emoji: '🔺' },
            { id: 'eo3', labelAge8: 'Howard Carter finds King Tut’s tomb (1922)', labelAge5: 'Explorers find King Tut’s tomb', emoji: '👑' },
          ],
          explanationAge8:
            'Master historian! First came early Nile villages, then the Great Pyramids around 2560 BCE, and thousands of years later Howard Carter uncovered Tut’s tomb in 1922.',
          explanationAge5:
            'Awesome job! First farms by the river, then giant pyramids, and much later explorers found King Tut!',
        },
      ],
    },
  ],
};
