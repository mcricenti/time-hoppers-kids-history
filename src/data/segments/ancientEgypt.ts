import type { HistorySegment } from '../../types/history';

export const ancientEgyptSegment: HistorySegment = {
  id: 'ancient-egypt',
  title: 'Ancient Egypt',
  era: '3100 BCE – 30 BCE',
  yearsAgoLabel: '2,000 to 5,000 years ago',
  regionLabel: 'Nile River • North Africa',
  subtitle: 'Pyramids, Pharaohs, Sacred Cats & Secret Writing',
  emoji: '🐪',
  themeColor: '#92400e',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 55%, #f59e0b 100%)',
  heroIllustrationId: 'egypt-pyramids',
  descriptionAge8:
    'Travel back 5,000 years to the Nile River valley! Sail woven papyrus boats, fuse the Pharaoh’s Double Crown, test how wet sand slid multi-ton pyramid stones, meet royal temple cats, and write your own name inside a golden hieroglyphic cartouche!',
  descriptionAge5:
    'Zoom back in time to sunny pyramids and golden kings! Sail down the Nile River, meet 9-year-old King Tut, say meow to royal Egyptian cats, and spell your name in secret picture writing!',
  missions: [
    {
      id: 'egypt-day-1',
      dayNumber: 1,
      title: 'The Gift of the Nile',
      subtitle: 'How one northbound river made a desert bloom',
      estimatedMinutes: 8,
      badgeEmoji: '🌊',
      badgeName: 'Nile Navigator',
      locationLabel: 'Nile River Valley, Africa',
      yearLabel: 'c. 3100 BCE',
      slides: [
        {
          id: 'e1-s1',
          title: 'A Green Ribbon Through the Sahara',
          illustrationId: 'egypt-nile',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-river',
              x: 45,
              y: 68,
              emoji: '🧭',
              label: 'Flows South to North!',
              detailAge8: 'Surprise! The 4,100-mile Nile flows UPWARD on a map — from high mountains in central Africa north to the Mediterranean Sea!',
              detailAge5: 'Fun surprise! The giant Nile River actually flows NORTH toward the big sea!',
            },
            {
              id: 'hs-reeds',
              x: 20,
              y: 62,
              emoji: '🌿',
              label: 'Wild Papyrus Reeds',
              detailAge8: 'Papyrus grew 15 feet tall along the muddy banks! Egyptians wove it into boats, sandals, baskets, mats, and the world’s first paper.',
              detailAge5: 'These tall green water plants were woven into boats, sandals, baskets, and paper!',
            },
            {
              id: 'hs-desert',
              x: 80,
              y: 38,
              emoji: '🏜️',
              label: 'Red Land vs. Black Land',
              detailAge8: 'Egyptians called the dry desert "Deshret" (Red Land) and the fertile river valley "Kemet" (Black Land) — you could stand with one foot in each!',
              detailAge5: 'Right past the green farms began the hot sandy desert!',
            },
          ],
          vocab: {
            term: 'Silt',
            pronunciation: 'SILT',
            meaningAge8: 'Fine, nutrient-rich dark soil carried by river water and left behind on farmland after a flood.',
            meaningAge5: 'Super rich, dark river mud that helps seeds grow into tall yummy plants!',
          },
          textAge8:
            'The Nile is the longest river in Africa. It runs over 4,100 miles. Without it, there could be no Ancient Egypt! Hot desert sand was all around. It was called the Sahara. So people lived on a thin green strip by the river.',
          textAge5:
            'Long ago, almost all of Egypt was hot, dry desert — except right beside the giant blue Nile River, where green palm trees and yummy food grew!',
          funFact: 'Tap the glowing pins on the river, reeds, and dunes above to explore!',
        },
        {
          id: 'e1-s2',
          title: 'Egypt’s Three River Seasons',
          illustrationId: 'egypt-nile',
          cameraFocus: 'left',
          widgetId: 'egypt-nile-seasons',
          textAge8:
            'Every summer, rain fell on mountains far to the south. This made the Nile rise gently over its banks. When the water went down, it left rich black mud called "Kemet." Then farmers grew wheat for bread and flax for cool linen clothes. They grew figs and melons too.',
          textAge5:
            'Every summer, the Nile gently flooded the fields and left behind soft dark mud — like plant vitamins — so farmers could grow wheat for warm puffy bread!',
        },
        {
          id: 'e1-s3',
          title: 'Sailing North, Blowing South!',
          illustrationId: 'egypt-nile',
          cameraFocus: 'center-zoom',
          textAge8:
            'The Nile flowed north. But the wind in Egypt mostly blew south. That made travel easy! Boats took their sails down to float north with the water. To go south, they raised big white sails and let the wind push them.',
          textAge5:
            'The Nile was Egypt’s boat highway! Boats floated north with the moving water, then raised a big white sail so the breeze blew them back south!',
        },
        {
          id: 'e1-s4',
          title: 'Clever Water Machines: The Shaduf',
          illustrationId: 'egypt-nile',
          cameraFocus: 'right',
          textAge8:
            'In dry months, farmers dug canals to carry water. They also built a tool called a shaduf. It was a long wooden pole that worked like a see-saw. A leather bucket hung on one end. A heavy lump of mud on the other end helped swing water up to high gardens!',
          textAge5:
            'Farmers built a clever see-saw pole with a bucket on one end and a heavy weight on the other to scoop river water up onto dry gardens!',
          funFact: 'Ancient Greek historian Herodotus famously called Egypt "the Gift of the Nile."',
        },
      ],
      questions: [
        {
          id: 'e1-q1',
          cardId: 'egypt-nile-river',
          type: 'multiple-choice',
          promptAge8: 'Which famous 4,100-mile river flowed north through the Sahara Desert to sustain Ancient Egypt?',
          promptAge5: 'What giant river brought water, boat travel, and rich mud to Ancient Egypt?',
          hintAge8: 'Herodotus called Egypt "the Gift of the ____"!',
          hintAge5: 'It starts with the letter N!',
          options: [
            { id: 'a', labelAge8: 'The Amazon River', labelAge5: 'The Frozen Ice River', emoji: '🧊' },
            { id: 'b', labelAge8: 'The Nile River', labelAge5: 'The Nile River!', emoji: '🌊' },
            { id: 'c', labelAge8: 'The Mississippi River', labelAge5: 'The Candy River', emoji: '🍫' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Spot on! Flowing north to the Mediterranean, the Nile gave Egypt water, fertile black silt, and a natural two-way boat highway.',
          explanationAge5:
            'Yes! The Nile River gave Egypt fresh water, rich mud, and a superhighway for boats!',
        },
        {
          id: 'e1-q2',
          cardId: 'egypt-papyrus-boats',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Ancient Egyptians wove tall papyrus river reeds together to build floating boats, sandals, baskets, and paper.',
          promptAge5: 'Fact or Fib: Egyptians tied tall green papyrus river plants together to build floating boats.',
          correctBool: true,
          explanationAge8:
            'Fact! Papyrus stalks contain airy spongy pith inside, making bound reed bundles remarkably buoyant and sturdy on the river.',
          explanationAge5:
            'Fact! Tall papyrus reeds floated great when tied tightly into curved boats!',
        },
        {
          id: 'e1-q3',
          cardId: 'egypt-mud-farming',
          type: 'multiple-choice',
          promptAge8: 'Why did Egyptian farmers celebrate the Nile’s yearly summer flood ("Akhet")?',
          promptAge5: 'Why did Egyptian farmers cheer when the Nile gently flooded every summer?',
          options: [
            { id: 'a', labelAge8: 'It left behind dark nutrient-rich silt ("Kemet") that fertilized crops', labelAge5: 'It left behind rich dark mud that helped crops grow!', emoji: '🌾' },
            { id: 'b', labelAge8: 'It froze solid so sleds could skate to the Mediterranean', labelAge5: 'It turned the desert into an ice-skating rink', emoji: '⛸️' },
            { id: 'c', labelAge8: 'It washed gold coins down from the pyramids', labelAge5: 'It brought shiny pirate treasure chests', emoji: '🪙' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Exactly right! That fresh layer of mineral-rich black silt acted as natural fertilizer for wheat, barley, flax, and figs.',
          explanationAge5:
            'You nailed it! That rich dark mud helped wheat, figs, and veggies grow super tall!',
        },
        {
          id: 'e1-q4',
          cardId: 'egypt-day1-match',
          type: 'match',
          promptAge8: 'Match each Ancient Egyptian river invention or season to what it did!',
          promptAge5: 'Match each Nile clue to its job!',
          matchPairs: [
            {
              id: 'n1',
              leftEmoji: '🌊',
              leftAge8: 'Akhet (Flood Season)',
              leftAge5: 'Summer Flood',
              rightAge8: 'Spread dark mineral-rich silt over fields',
              rightAge5: 'Brought rich dark mud for farms',
            },
            {
              id: 'n2',
              leftEmoji: '⛵',
              leftAge8: 'North Current + South Wind',
              leftAge5: 'River & Breeze',
              rightAge8: 'Let boats float north & sail back south',
              rightAge5: 'Helped sailboats travel both ways',
            },
            {
              id: 'n3',
              leftEmoji: '⚖️',
              leftAge8: 'Shaduf See-Saw',
              leftAge5: 'See-Saw Bucket',
              rightAge8: 'Lifted river water into dry garden canals',
              rightAge5: 'Scooped river water up onto gardens',
            },
          ],
          explanationAge8:
            'You’ve mastered how the Nile powered all of Ancient Egyptian civilization!',
          explanationAge5:
            'Awesome matching! You are a true Nile Navigator!',
        },
      ],
    },
    {
      id: 'egypt-day-2',
      dayNumber: 2,
      title: 'Pharaohs & Boy King Tut',
      subtitle: 'Double crowns, mighty queens & a 3,000-year-old tomb',
      estimatedMinutes: 8,
      badgeEmoji: '👑',
      badgeName: 'Royal Scribe',
      locationLabel: 'Thebes & Valley of the Kings',
      yearLabel: '1332 BCE & 1922 CE',
      slides: [
        {
          id: 'e2-s1',
          title: 'Pharaohs: Rulers of Two Lands',
          illustrationId: 'egypt-pharaoh',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-mask',
              x: 50,
              y: 44,
              emoji: '✨',
              label: '24-Pound Solid Gold Mask',
              detailAge8: 'King Tut’s burial mask was inlaid with real blue lapis lazuli gemstones and striped glass, weighing as much as a kid’s bicycle!',
              detailAge5: 'King Tut’s shiny mask is made of real solid gold and bright blue gemstones!',
            },
            {
              id: 'hs-chests',
              x: 22,
              y: 72,
              emoji: '🎲',
              label: 'Senet Board Games!',
              detailAge8: 'Four Senet board games — played with painted throwing sticks instead of dice — were packed inside Tut’s tomb!',
              detailAge5: 'King Tut loved board games! Explorers found four ancient board games inside his room!',
            },
          ],
          vocab: {
            term: 'Archaeologist',
            pronunciation: 'ar-kee-OL-uh-jist',
            meaningAge8: 'A scientist who studies human history by carefully uncovering and examining ancient buildings, tools, and artifacts.',
            meaningAge5: 'A history detective who carefully digs up ancient treasures and clues!',
          },
          textAge8:
            'Around 3100 BCE, Upper and Lower Egypt joined. One ruler, called a Pharaoh, led them all. The name means "Great House." Strong women ruled as pharaohs too. Queen Hatshepsut sent trade ships to East Africa in peace. Smart Cleopatra could speak up to nine languages!',
          textAge5:
            'Egypt’s kings and queens were called Pharaohs! Powerful queens like Hatshepsut and Cleopatra ruled Egypt too!',
          funFact: 'Tap King Tut’s golden mask and treasure chest above to inspect his royal artifacts!',
        },
        {
          id: 'e2-s2',
          title: 'Fuse the Pharaoh’s Double Crown!',
          illustrationId: 'egypt-pharaoh',
          cameraFocus: 'top',
          widgetId: 'egypt-double-crown',
          textAge8:
            'Northern and southern Egypt were one kingdom. Pharaohs wanted to show that. So they set the White Crown of the south inside the Red Crown of the north. Together they made the famous Double Crown, called the "Pschent."',
          textAge5:
            'Pharaohs combined a tall White Crown and a bright Red Crown together into one super Double Crown! Try fusing them below!',
        },
        {
          id: 'e2-s3',
          title: 'The Nine-Year-Old Boy King',
          illustrationId: 'egypt-pharaoh',
          cameraFocus: 'center-zoom',
          textAge8:
            'Around 1332 BCE, young Tutankhamun became pharaoh at just 9 years old! People call him "King Tut." Royal advisors helped him rule. He fixed up old temples that people loved. He died young, at age 19. Priests hid his tomb underground in the Valley of the Kings.',
          textAge5:
            'Tutankhamun — "King Tut" — became Pharaoh when he was only NINE years old! That’s the age of a 3rd or 4th grader!',
        },
        {
          id: 'e2-s4',
          title: '"Can You See Anything?" — "Yes, Wonderful Things!"',
          illustrationId: 'egypt-pharaoh',
          cameraFocus: 'right',
          textAge8:
            'Howard Carter was a British archaeologist. For years, he and Egyptian crews dug in the hot desert valley. On November 26, 1922, Carter chipped a small hole in a sealed door. He held up a candle and gasped. Inside were 5,398 gold treasures! No one had touched them for 3,200 years.',
          textAge5:
            'In 1922, history detective Howard Carter uncovered hidden stone steps under the sand! When he held up a candle, over 5,000 golden treasures sparkled back at him!',
          funFact: 'It took Carter’s team 10 full years just to photograph, draw, and safely pack every item in Tut’s four-room tomb!',
        },
      ],
      questions: [
        {
          id: 'e2-q1',
          cardId: 'egypt-pharaoh-title',
          type: 'multiple-choice',
          promptAge8: 'What title — originally meaning "Great House" — belonged to the supreme kings and queens of Ancient Egypt?',
          promptAge5: 'What special title did the kings and queens of Ancient Egypt have?',
          options: [
            { id: 'a', labelAge8: 'Pharaoh', labelAge5: 'Pharaoh!', emoji: '👑' },
            { id: 'b', labelAge8: 'Emperor-Senator', labelAge5: 'Space Ranger', emoji: '👨‍🚀' },
            { id: 'c', labelAge8: 'High Admiral', labelAge5: 'Train Conductor', emoji: '🚂' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Correct! Pharaohs wore the red-and-white Double Crown to show they united both Upper and Lower Egypt.',
          explanationAge5:
            'Yes! Egypt’s kings and queens were called Pharaohs!',
        },
        {
          id: 'e2-q2',
          cardId: 'egypt-king-tut-age',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Tutankhamun ("King Tut") became Pharaoh of Egypt when he was only about 9 years old.',
          promptAge5: 'Fact or Fib: King Tut became Pharaoh of Egypt when he was only 9 years old!',
          correctBool: true,
          explanationAge8:
            'Fact! Crowned around age 9 in 1332 BCE, young Tutankhamun ruled for roughly ten years with help from royal advisors.',
          explanationAge5:
            'Fact! Imagine ruling an entire kingdom when you were just 9 years old!',
        },
        {
          id: 'e2-q3',
          cardId: 'egypt-carter-tomb',
          type: 'multiple-choice',
          promptAge8: 'Why was Howard Carter’s 1922 discovery of King Tut’s tomb in the Valley of the Kings so extraordinary?',
          promptAge5: 'What did explorer Howard Carter find inside King Tut’s hidden desert room in 1922?',
          options: [
            { id: 'a', labelAge8: 'It held steam engines and wireless telegraph radios', labelAge5: 'A shiny red fire truck', emoji: '🚒' },
            { id: 'b', labelAge8: 'It was completely empty except for one papyrus sandal', labelAge5: 'Only one old shoe', emoji: '🩴' },
            { id: 'c', labelAge8: 'It was nearly untouched, holding 5,398 treasures & Tut’s solid gold mask', labelAge5: 'Over 5,000 golden treasures and King Tut’s gold mask!', emoji: '✨' },
          ],
          correctOptionId: 'c',
          explanationAge8:
            'Unbelievable! Most royal tombs had been looted in ancient times, so finding Tut’s intact gilded chariots, Senet games, and 24-pound gold mask stunned the world.',
          explanationAge5:
            'Sparkly gold everywhere! More than 5,000 treasures waited inside for over 3,000 years!',
        },
        {
          id: 'e2-q4',
          cardId: 'egypt-day2-match',
          type: 'match',
          promptAge8: 'Match each royal symbol or ruler to their story!',
          promptAge5: 'Match each royal clue!',
          matchPairs: [
            {
              id: 'r1',
              leftEmoji: '👑',
              leftAge8: 'Double Crown (Pschent)',
              leftAge5: 'Red + White Crown',
              rightAge8: 'United Upper & Lower Egypt as one kingdom',
              rightAge5: 'Showed one ruler led all of Egypt',
            },
            {
              id: 'r2',
              leftEmoji: '🚢',
              leftAge8: 'Queen Hatshepsut & Cleopatra',
              leftAge5: 'Queens of Egypt',
              rightAge8: 'Powerful female Pharaohs who led trade & diplomacy',
              rightAge5: 'Famous women who ruled as Pharaohs!',
            },
            {
              id: 'r3',
              leftEmoji: '🕯️',
              leftAge8: 'Howard Carter (1922)',
              leftAge5: 'Explorer Howard Carter',
              rightAge8: 'Uncovered King Tut’s sealed tomb by candlelight',
              rightAge5: 'Found King Tut’s secret treasure room',
            },
          ],
          explanationAge8:
            'Royal historian level unlocked! You know Egypt’s crowns, queens, and boy king!',
          explanationAge5:
            'Hooray! You matched all three royal clues!',
        },
      ],
    },
    {
      id: 'egypt-day-3',
      dayNumber: 3,
      title: 'Building the Great Pyramids',
      subtitle: '2.3 million stone blocks, wet-sand sleds & the Sphinx',
      estimatedMinutes: 9,
      badgeEmoji: '🔺',
      badgeName: 'Pyramid Architect',
      locationLabel: 'Giza Plateau, Egypt',
      yearLabel: 'c. 2560 BCE',
      slides: [
        {
          id: 'e3-s1',
          title: 'Tallest on Earth for 3,800 Years!',
          illustrationId: 'egypt-pyramids',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-cap',
              x: 52,
              y: 18,
              emoji: '☀️',
              label: 'Mirror-White Casing & Gold Tip',
              detailAge8: 'When brand new, the pyramids wore polished white Tura limestone outer blocks and a gleaming capstone ("pyramidion") that reflected sunlight for miles!',
              detailAge5: 'Brand-new pyramids were covered in smooth white stone with a shiny golden tip on top!',
            },
            {
              id: 'hs-sphinx',
              x: 24,
              y: 66,
              emoji: '🦁',
              label: 'The Great Sphinx',
              detailAge8: 'Stretching 240 feet long with paws as tall as a house, the Sphinx was sculpted straight out of one giant ridge of limestone bedrock!',
              detailAge5: 'Carved from one giant rock, the Sphinx has a lion’s strong paws and a pharaoh’s face!',
            },
            {
              id: 'hs-ramp',
              x: 78,
              y: 64,
              emoji: '🛷',
              label: 'Wooden Sleds & Ramps',
              detailAge8: 'Each limestone block weighed ~2.5 tons (as heavy as an SUV!). Teams hauled them on wooden sleds up long earthen ramps.',
              detailAge5: 'Teams pulled giant rocks as heavy as cars on wooden sleds up big ramps!',
            },
          ],
          textAge8:
            'Around 2560 BCE, Pharaoh Khufu had the Great Pyramid built at Giza. It was to be his tomb forever. It took about 20 years to build. Workers used 2.3 million blocks of stone. It stood 481 feet tall. For 3,800 years, nothing on Earth was taller!',
          textAge5:
            'Over 4,500 years ago, builders stacked more than TWO MILLION giant stone blocks to build the Great Pyramid! Nothing taller was built for almost 4,000 years!',
          funFact: 'Tap the glowing pins on the pyramid peak, Sphinx, and ramp to zoom in!',
        },
        {
          id: 'e3-s2',
          title: 'How Tall Is the Great Pyramid?',
          illustrationId: 'egypt-pyramids',
          cameraFocus: 'top',
          widgetId: 'egypt-pyramid-scale',
          textAge8:
            'Egyptians had no compasses or lasers. Still, their sky watchers used the night stars to line up the Great Pyramid. Its four sides face almost exactly north, south, east, and west. They are off by only a tiny part of one degree!',
          textAge5:
            'Egyptian builders used the night stars to line up all four sides of the Great Pyramid super straight with North, South, East, and West!',
        },
        {
          id: 'e3-s3',
          title: 'Test the Wet-Sand Sled Trick!',
          illustrationId: 'egypt-pyramids',
          cameraFocus: 'right',
          widgetId: 'egypt-wet-sand-lab',
          vocab: {
            term: 'Friction',
            pronunciation: 'FRIK-shun',
            meaningAge8: 'The rubbing force that slows down or resists one surface sliding across another.',
            meaningAge5: 'The rubbing grip that makes heavy things hard to slide across dry ground!',
          },
          textAge8:
            'An old tomb painting shows a worker on the front of a sled. The sled holds a heavy statue, and the worker pours water on the sand. Scientists tested it. Wet sand packs firm and cuts the drag in half! Archaeologists also found a well-fed builders’ village at Giza, with bakeries and doctors.',
          textAge5:
            'How did workers slide rocks as heavy as cars without trucks? A helper poured water on the sand in front of the wooden sled so it glided twice as easily!',
        },
        {
          id: 'e3-s4',
          title: 'Guardian of Giza: The Great Sphinx',
          illustrationId: 'egypt-pyramids',
          cameraFocus: 'left',
          textAge8:
            'The Great Sphinx guards the road to the pyramid. It has the body of a crouching lion. Its face is likely Pharaoh Khafre, the son of Khufu. Over thousands of years, desert winds buried it up to its chin in sand. People long ago and today dug its giant paws free!',
          textAge5:
            'Guarding the pyramids sits the giant Great Sphinx — part strong lion, part wise king! Desert winds once buried its giant paws deep under the sand!',
          funFact: 'The Great Pyramid of Giza is the ONLY one of the Seven Wonders of the Ancient World still standing today!',
        },
      ],
      questions: [
        {
          id: 'e3-q1',
          cardId: 'egypt-pyramid-purpose',
          type: 'multiple-choice',
          promptAge8: 'Why did Old Kingdom pharaohs like Khufu construct colossal stone pyramids at Giza?',
          promptAge5: 'Why did Ancient Egyptians build the giant stone pyramids?',
          options: [
            { id: 'a', labelAge8: 'As monumental royal tombs protecting the pharaoh for the afterlife', labelAge5: 'As grand royal tombs for pharaohs!', emoji: '🔺' },
            { id: 'b', labelAge8: 'As hollow stone silos for storing all of Egypt’s wheat', labelAge5: 'As giant barns full of hay', emoji: '🌾' },
            { id: 'c', labelAge8: 'As lighthouses guiding ships across the Atlantic Ocean', labelAge5: 'As ocean lighthouses', emoji: '🚨' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Right! Inside deep granite chambers, pyramids safeguarded the pharaoh’s mummy and funerary treasures.',
          explanationAge5:
            'Yes! Pyramids were giant stone royal tombs built for pharaohs!',
        },
        {
          id: 'e3-q2',
          cardId: 'egypt-wet-sand',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Pouring the right amount of water onto desert sand cut friction in half so teams could haul multi-ton stone sleds much more easily.',
          promptAge5: 'Fact or Fib: Pouring water on the desert sand helped workers slide heavy pyramid rocks on wooden sleds!',
          correctBool: true,
          explanationAge8:
            'Fact! Physicists at the University of Amsterdam confirmed what an Egyptian wall painting showed 4,000 years ago: damp sand cuts pulling force by 50%!',
          explanationAge5:
            'Fact! Wet sand packed smooth and firm so the heavy wooden sled glided right along!',
        },
        {
          id: 'e3-q3',
          cardId: 'egypt-sphinx',
          type: 'multiple-choice',
          promptAge8: 'How was the 240-foot-long Great Sphinx of Giza created?',
          promptAge5: 'The Great Sphinx has the face of a pharaoh and the body of which strong animal?',
          options: [
            { id: 'a', labelAge8: 'Welded together from bronze armor plates', labelAge5: 'A flying eagle', emoji: '🦅' },
            { id: 'b', labelAge8: 'Carved directly from one massive ridge of limestone with a lion’s body & pharaoh’s head', labelAge5: 'A strong resting lion!', emoji: '🦁' },
            { id: 'c', labelAge8: 'Woven out of thousands of bundles of papyrus reeds', labelAge5: 'A river crocodile', emoji: '🐊' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Correct! Sculptors carved the Great Sphinx straight out of living limestone bedrock on the Giza Plateau.',
          explanationAge5:
            'ROAR! It has the strong body and paws of a lion and the face of a pharaoh!',
        },
        {
          id: 'e3-q4',
          cardId: 'egypt-day3-match',
          type: 'match',
          promptAge8: 'Match each Giza marvel to its amazing engineering fact!',
          promptAge5: 'Match each pyramid clue!',
          matchPairs: [
            {
              id: 'g1',
              leftEmoji: '🧱',
              leftAge8: '2.3 Million Limestone Blocks',
              leftAge5: '2.3 Million Stones',
              rightAge8: 'Stacked 481 ft high to build Khufu’s Great Pyramid',
              rightAge5: 'Stacked way up high to build the Great Pyramid',
            },
            {
              id: 'g2',
              leftEmoji: '💧',
              leftAge8: 'Water Poured Ahead of Sleds',
              leftAge5: 'Wet Sand Trick',
              rightAge8: 'Cut sliding friction in half for hauling 2.5-ton blocks',
              rightAge5: 'Helped heavy stone sleds glide smoothly',
            },
            {
              id: 'g3',
              leftEmoji: '⭐',
              leftAge8: 'Night-Star Alignment',
              leftAge5: 'Starry Compass',
              rightAge8: 'Lined the pyramid sides up with True North, South, East & West',
              rightAge5: 'Helped line the pyramid up super straight',
            },
          ],
          explanationAge8:
            'Master Pyramid Architect! Ancient Egyptian math, astronomy, and physics still amaze engineers today.',
          explanationAge5:
            'Awesome job! You know the secrets of the pyramid builders!',
        },
      ],
    },
    {
      id: 'egypt-day-4',
      dayNumber: 4,
      title: 'Mummies & Sacred Cats',
      subtitle: 'Natron salt, painted coffins & why cats ruled Egyptian homes',
      estimatedMinutes: 8,
      badgeEmoji: '🐈',
      badgeName: 'Temple Guardian',
      locationLabel: 'Temples of Memphis & Bubastis',
      yearLabel: '2600 BCE – 30 BCE',
      slides: [
        {
          id: 'e4-s1',
          title: 'Preparing for the Field of Reeds',
          illustrationId: 'egypt-mummies',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-sarc',
              x: 34,
              y: 44,
              emoji: '🎨',
              label: 'Painted Sarcophagus',
              detailAge8: 'Artists painted bright eyes, protective wings, and hieroglyphic prayers on nesting coffins so the person’s spirit ("Ba" and "Ka") could always find home!',
              detailAge5: 'Artists painted bright colors, protective wings, and shiny gold patterns on royal mummy cases!',
            },
            {
              id: 'hs-cat',
              x: 68,
              y: 58,
              emoji: '🐈‍⬛',
              label: 'Royal Cat ("Miu")',
              detailAge8: 'Wealthy Egyptian families dressed pet cats in real gold collars and earrings — and shaved off their own eyebrows in mourning when a family cat passed away!',
              detailAge5: 'Families loved their pet kitties so much they sometimes gave them shiny gold collars!',
            },
          ],
          vocab: {
            term: 'Natron',
            pronunciation: 'NAY-tron',
            meaningAge8: 'A natural baking-soda-and-salt mineral harvested from dry desert lake beds, used to absorb moisture and preserve mummies.',
            meaningAge5: 'Special dry desert salt that soaked up moisture to keep mummies preserved for thousands of years!',
          },
          textAge8:
            'Ancient Egyptians loved life. They believed it went on forever in a sunny land called the "Field of Reeds." But the spirit needed its body kept safe so it could know it. So embalmers dried royal bodies in a natural salt called natron for 40 days. Then they wrapped them in hundreds of yards of clean linen strips!',
          textAge5:
            'Egyptians believed life kept going in a sunny forever-land! Special helpers dried a royal body with desert salt called natron and wrapped it neatly in long linen cloth strips to make a mummy.',
          funFact: 'Tap the painted mummy case and the collared black cat above to learn more!',
        },
        {
          id: 'e4-s2',
          title: 'Peek Inside the Temple Treasure Chest!',
          illustrationId: 'egypt-mummies',
          cameraFocus: 'left',
          widgetId: 'egypt-canopic-cats',
          textAge8:
            'Embalmers took out the organs inside the body. They put them in four carved stone jars called Canopic Jars. But they left the heart in the chest. Egyptians believed the heart held a person’s wisdom and kindness. It was weighed against Ma’at’s Feather of Truth!',
          textAge5:
            'Priests tucked shiny good-luck beetle charms called scarabs into the cloth wraps and believed a kind, helpful heart was as light as a feather!',
        },
        {
          id: 'e4-s3',
          title: 'Protectors of the Grain: Sacred Cats!',
          illustrationId: 'egypt-mummies',
          cameraFocus: 'right',
          textAge8:
            'Why did Egyptians treat cats like VIPs? The whole kingdom lived on stored wheat and barley. So they needed brave hunters to stop mice, rats, and deadly cobras! Wildcats moved into Egyptian villages over 4,000 years ago. They became loved family pets.',
          textAge5:
            'Why did everyone in Egypt adore cats so much? Brave, speedy kitties chased hungry mice out of the bread barns and kept dangerous snakes out of gardens!',
        },
        {
          id: 'e4-s4',
          title: 'Bastet & Saying "Miu!"',
          illustrationId: 'egypt-mummies',
          cameraFocus: 'center-zoom',
          textAge8:
            'Egyptians honored Bastet, the happy cat-headed goddess. She was the goddess of home, music, and keeping safe. Egyptians named cats with a word that sounds like their noise. That kind of word is called onomatopoeia. The word was "Miu," spelled with hieroglyphs for M-I-W!',
          textAge5:
            'The Ancient Egyptian word for cat was "Miu" — pronounced just like "MEOW!" Even 4,000 years ago, cats talked the exact same way!',
          funFact: 'Archaeologists have found huge ancient cat cemeteries in Egypt holding thousands of mummified cats!',
        },
      ],
      questions: [
        {
          id: 'e4-q1',
          cardId: 'egypt-mummy-salt',
          type: 'multiple-choice',
          promptAge8: 'Why did Egyptian embalmers pack a body in natural natron salt for 40 days before wrapping it in linen?',
          promptAge5: 'What natural desert ingredient did Egyptians use to dry out a mummy before wrapping it?',
          options: [
            { id: 'a', labelAge8: 'To freeze the body in solid glacier ice', labelAge5: 'Cold snowballs', emoji: '❄️' },
            { id: 'b', labelAge8: 'To absorb moisture so the body wouldn’t decay over thousands of years', labelAge5: 'Special desert salt (natron)!', emoji: '🧂' },
            { id: 'c', labelAge8: 'To make the linen bandages glow in the dark', labelAge5: 'Sweet honey syrup', emoji: '🍯' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Correct! Removing moisture with natron salt stopped bacteria from causing decay, preserving mummies for over 3,000 years.',
          explanationAge5:
            'Yes! Special desert salt soaked up all the water so mummies lasted for thousands of years!',
        },
        {
          id: 'e4-q2',
          cardId: 'egypt-cats',
          type: 'multiple-choice',
          promptAge8: 'What practical everyday superpower made cats indispensable heroes in Ancient Egyptian towns?',
          promptAge5: 'How did pet cats help Egyptian families every single day?',
          options: [
            { id: 'a', labelAge8: 'They towed papyrus boats upstream against the Nile current', labelAge5: 'They pulled river boats', emoji: '⛵' },
            { id: 'b', labelAge8: 'They carried mail scrolls between Memphis and Giza', labelAge5: 'They delivered letters', emoji: '✉️' },
            { id: 'c', labelAge8: 'They guarded vital grain stores from mice, rats, and venomous snakes', labelAge5: 'They caught sneaky mice & protected the food!', emoji: '🐈' },
          ],
          correctOptionId: 'c',
          explanationAge8:
            'Meow-velous! By protecting grain silos from rodents and homes from cobras, cats safeguarded Egypt’s food and families.',
          explanationAge5:
            'Purr-fect! Helpful kitties protected the wheat and bread from hungry mice!',
        },
        {
          id: 'e4-q3',
          cardId: 'egypt-mummy-word',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Embalmers left the heart inside an Egyptian mummy because they believed it held a person’s goodness, weighed against the Feather of Truth.',
          promptAge5: 'Fact or Fib: In Ancient Egypt, the word for cat was "Miu" — sounding almost just like "Meow!"',
          correctBool: true,
          explanationAge8:
            'Fact! Egyptians believed a kind, honest heart would weigh lighter than Ma’at’s ostrich feather of truth.',
          explanationAge5:
            'Fact! "Miu!" Egyptians named cats right after the cute sound they make!',
        },
        {
          id: 'e4-q4',
          cardId: 'egypt-day4-match',
          type: 'match',
          promptAge8: 'Match each sacred Egyptian item to its role!',
          promptAge5: 'Match each temple treasure!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🪲',
              leftAge8: 'Scarab Beetle Amulet',
              leftAge5: 'Scarab Charm',
              rightAge8: 'Good-luck symbol of rebirth tucked into linen wraps',
              rightAge5: 'Good-luck beetle charm inside wraps',
            },
            {
              id: 'm2',
              leftEmoji: '🏺',
              leftAge8: 'Four Canopic Jars',
              leftAge5: 'Carved Stone Jars',
              rightAge8: 'Safely stored organs beside the sarcophagus',
              rightAge5: 'Special jars guarding mummy treasures',
            },
            {
              id: 'm3',
              leftEmoji: '🐈‍⬛',
              leftAge8: 'Goddess Bastet & "Miu"',
              leftAge5: 'Royal Temple Cats',
              rightAge8: 'Symbol of home joy & protector of Egypt’s grain',
              rightAge5: 'Beloved kitties guarding grain barns',
            },
          ],
          explanationAge8:
            'Temple Guardian badge earned in style!',
          explanationAge5:
            'Purr-fect matching! The royal temple cats approve!',
        },
      ],
    },
    {
      id: 'egypt-day-5',
      dayNumber: 5,
      title: 'Secret Picture Writing',
      subtitle: 'Hieroglyphics, papyrus paper & cracking the Rosetta Stone',
      estimatedMinutes: 9,
      badgeEmoji: '🪶',
      badgeName: 'Code Breaker',
      locationLabel: 'Alexandria & Rosetta, Egypt',
      yearLabel: '3100 BCE – 1822 CE',
      slides: [
        {
          id: 'e5-s1',
          title: '700+ Sacred Picture Carvings',
          illustrationId: 'egypt-hieroglyphs',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-scroll',
              x: 34,
              y: 62,
              emoji: '📜',
              label: 'Papyrus -> "Paper"!',
              detailAge8: 'Scribes sliced papyrus stems into thin strips, crisscrossed them wet, and hammered them flat — drying into crisp sheets that lasted 4,000 years!',
              detailAge5: 'Criss-crossing and pressing wet river plant strips made smooth sheets — that’s where our word "PAPER" comes from!',
            },
            {
              id: 'hs-rosetta',
              x: 72,
              y: 45,
              emoji: '🪨',
              label: 'The 1,680-Pound Rosetta Stone',
              detailAge8: 'Carved in 196 BCE, this dark granodiorite stone repeated one royal decree in Hieroglyphics, everyday Demotic Egyptian, and Ancient Greek!',
              detailAge5: 'This heavy dark stone had the exact same message carved in two languages side-by-side!',
            },
          ],
          vocab: {
            term: 'Cartouche',
            pronunciation: 'kar-TOOSH',
            meaningAge8: 'An oval hieroglyphic rope ring with a knotted bar at one end, drawn around the sacred name of a Pharaoh or Queen.',
            meaningAge5: 'A special golden oval loop drawn around a king or queen’s royal name!',
          },
          textAge8:
            'Over 5,000 years ago, Ancient Egyptians made one of the first writing systems in the world. It is called hieroglyphics, which means "sacred carvings." Some pictures stood for whole words. Others stood for sounds. An owl meant "M," water ripples meant "N," and a lion meant "L"!',
          textAge5:
            'Instead of regular ABC letters, Ancient Egyptians wrote with over 700 cool pictures called hieroglyphics! An owl stood for "M" and a lion stood for "L"!',
          funFact: 'Tap the golden scroll and dark Rosetta slab above to inspect a scribe’s tools!',
        },
        {
          id: 'e5-s2',
          title: 'Write Your Name in a Golden Royal Cartouche!',
          illustrationId: 'egypt-hieroglyphs',
          cameraFocus: 'center-zoom',
          widgetId: 'egypt-cartouche-maker',
          textAge8:
            'Should you read hieroglyphics left to right, or right to left? Easy, just look at the animals! Always read toward the way their faces point. Royal names were circled inside an oval called a cartouche.',
          textAge5:
            'Kings and queens put their names inside a magic golden oval called a cartouche! Type your name or a sibling’s name below to see it in Egyptian symbols!',
        },
        {
          id: 'e5-s3',
          title: 'Scribe School & Inventing Paper',
          illustrationId: 'egypt-hieroglyphs',
          cameraFocus: 'left',
          textAge8:
            'Becoming a royal scribe took years of practice. Students first practiced on broken bits of pottery, called "ostraca." Later they got to use real papyrus scrolls. They dipped chewed reed brushes into black ink made from carbon. For titles, they used red ink made from iron ochre.',
          textAge5:
            'Kids learning to be scribes practiced painting symbols on broken clay pieces first, then graduated to real papyrus scrolls with black and red ink!',
        },
        {
          id: 'e5-s4',
          title: '1822: Champollion Cracks the Rosetta Stone!',
          illustrationId: 'egypt-hieroglyphs',
          cameraFocus: 'right',
          textAge8:
            'After the old temples closed, people forgot how to read hieroglyphics. No one could read them for 1,400 years! In 1799, the Rosetta Stone was found. It had the same message in hieroglyphics, Demotic, and Ancient Greek. Then a French word expert, Jean-François Champollion, went to work. He matched the Greek royal name "Ptolemy" on the stone to its oval cartouche. He also used the name "Cleopatra" from a second stone, the Philae Obelisk. In 1822, he cracked the code.',
          textAge5:
            'For 1,400 years nobody could read hieroglyphics! Then explorers found the Rosetta Stone with Greek letters AND Egyptian pictures of the same royal names — unlocking the secret code!',
          funFact: 'When Champollion solved the final clue in Paris in 1822, he ran to his brother’s office shouting "Je tiens mon affaire!" ("I’ve got it!")!',
        },
      ],
      questions: [
        {
          id: 'e5-q1',
          cardId: 'egypt-hieroglyphics',
          type: 'multiple-choice',
          promptAge8: 'How can you tell whether to read a row of Egyptian hieroglyphics from left-to-right or right-to-left?',
          promptAge5: 'What was Ancient Egypt’s famous picture-writing system called?',
          options: [
            { id: 'a', labelAge8: 'You read toward the direction the animal & bird faces are looking', labelAge5: 'Hieroglyphics!', emoji: '🪶' },
            { id: 'b', labelAge8: 'Every odd line is upside-down and every even line is backwards', labelAge5: 'Morse Beep Code', emoji: '📡' },
            { id: 'c', labelAge8: 'Only lines painted in bright blue ink can be read left-to-right', labelAge5: 'Crayon Scribbles', emoji: '🖍️' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Clever scribe trick! If the owls, vultures, and lions face left, you start at the left and read toward their faces!',
          explanationAge5:
            'You got it! Hieroglyphics — ancient picture writing!',
        },
        {
          id: 'e5-q2',
          cardId: 'egypt-rosetta-stone',
          type: 'multiple-choice',
          promptAge8: 'How did the Rosetta Stone allow Jean-François Champollion to decipher hieroglyphics in 1822?',
          promptAge5: 'Why was the Rosetta Stone the key to unlocking lost Egyptian picture writing?',
          options: [
            { id: 'a', labelAge8: 'It listed an A-to-Z English dictionary carved by King Tut', labelAge5: 'It had glowing computer buttons', emoji: '💻' },
            { id: 'b', labelAge8: 'It repeated the same royal decree in Hieroglyphics, Demotic & readable Ancient Greek', labelAge5: 'It had the same message in a known language AND hieroglyphs!', emoji: '🪨' },
            { id: 'c', labelAge8: 'It melted in Nile water to reveal invisible ink underneath', labelAge5: 'It talked out loud when tapped', emoji: '🔊' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Brilliant code-breaking! Matching the name Ptolemy on the Rosetta Stone (and Cleopatra on the Philae Obelisk) between Greek and the oval cartouches proved hieroglyphs stood for sounds as well as ideas!',
          explanationAge5:
            'Smart detective work! Matching a language scholars already knew with the royal ovals unlocked every picture!',
        },
        {
          id: 'e5-q3',
          cardId: 'egypt-timeline',
          type: 'order',
          promptAge8: 'Put these four milestones of Ancient Egyptian history in order from OLDEST to NEWEST!',
          promptAge5: 'Put Egypt’s big story in order from 1st to 3rd!',
          orderItems: [
            { id: 'eo1', labelAge8: 'Pharaoh Khufu builds the Great Pyramid of Giza (~2560 BCE)', labelAge5: 'Builders stack the Great Pyramid', emoji: '🔺' },
            { id: 'eo2', labelAge8: 'Nine-year-old King Tutankhamun rules Egypt (~1332 BCE)', labelAge5: 'Nine-year-old King Tut rules Egypt', emoji: '👑' },
            { id: 'eo3', labelAge8: 'Champollion deciphers the Rosetta Stone & Carter finds Tut’s tomb (1822 & 1922)', labelAge5: 'Explorers crack Rosetta Stone & find Tut’s tomb', emoji: '🪨' },
          ],
          explanationAge8:
            'Whoa — fun historical perspective: Khufu’s Great Pyramid was already 1,200+ years old when young King Tut was born, and 4,400+ years old when Carter found Tut’s tomb!',
          explanationAge5:
            'Awesome timeline! First the giant pyramids, later boy King Tut, and thousands of years later modern explorers uncovered their secrets!',
        },
        {
          id: 'e5-q4',
          cardId: 'egypt-day5-match',
          type: 'match',
          promptAge8: 'Match each Egyptian writing discovery to its meaning!',
          promptAge5: 'Match each secret-writing clue!',
          matchPairs: [
            {
              id: 's1',
              leftEmoji: '📜',
              leftAge8: 'Pressed Papyrus Sheets',
              leftAge5: 'Papyrus Plant Sheets',
              rightAge8: 'World’s earliest paper scrolls (origin of the word "paper")',
              rightAge5: 'Ancient scrolls where our word "paper" comes from',
            },
            {
              id: 's2',
              leftEmoji: '⭕',
              leftAge8: 'Royal Cartouche Oval',
              leftAge5: 'Golden Oval Ring',
              rightAge8: 'Protective rope loop circling a Pharaoh or Queen’s name',
              rightAge5: 'Circled a king or queen’s special name',
            },
            {
              id: 's3',
              leftEmoji: '🪨',
              leftAge8: 'Rosetta Stone (1799 / 1822)',
              leftAge5: 'Rosetta Clue Stone',
              rightAge8: 'Three-script stone that unlocked hieroglyphics after 1,400 years',
              rightAge5: 'Clue rock that cracked the hieroglyphic code!',
            },
          ],
          explanationAge8:
            'Congratulations! You have completed all 5 days of Ancient Egypt!',
          explanationAge5:
            'Hooray! You cracked the secret code of Ancient Egypt!',
        },
      ],
    },
  ],
};
