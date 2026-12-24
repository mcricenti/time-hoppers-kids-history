import type { HistorySegment } from '../../types/history';

export const lewisClarkSegment: HistorySegment = {
  id: 'lewis-clark',
  title: 'Lewis, Clark & Sacagawea',
  era: '1803 – 1806',
  yearsAgoLabel: 'About 220 years ago',
  regionLabel: 'Missouri River • Rocky Mountains • Pacific Coast',
  subtitle: 'A Giant Land Deal, a Keelboat Journey, Prairie Dogs, Sacagawea, and the Pacific Ocean',
  emoji: '🧭',
  themeColor: '#047857',
  accentColor: '#fbbf24',
  gradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #34d399 100%)',
  heroIllustrationId: 'lc-keelboat',
  descriptionAge8:
    'Join the Corps of Discovery! See why President Jefferson sent explorers west, paddle up the Missouri River in a big keelboat, meet prairie dogs and grizzly bears, spend a frozen winter with the Mandan people and Sacagawea, cross the Rocky Mountains, and finally see the Pacific Ocean.',
  descriptionAge5:
    'Hop in a boat and explore with Lewis and Clark! Meet funny prairie dogs, a big dog named Seaman, and a brave young mom named Sacagawea. Climb huge mountains and see the giant Pacific Ocean!',
  missions: [
    // ================= DAY 1: A GIANT LAND DEAL =================
    {
      id: 'lc-day-1',
      dayNumber: 1,
      title: 'A Giant Land Deal',
      subtitle: 'The Louisiana Purchase and President Jefferson’s big plan',
      estimatedMinutes: 9,
      badgeEmoji: '🗺️',
      badgeName: 'Map Maker',
      locationLabel: 'Washington, D.C., and St. Louis',
      yearLabel: '1803 – 1804',
      slides: [
        {
          id: 'lc1-s1',
          title: 'Ready to Explore',
          illustrationId: 'lc-keelboat',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-keelboat',
              x: 48,
              y: 68,
              emoji: '🛶',
              label: 'The Keelboat',
              detailAge8:
                'The keelboat was about 55 feet long. Men rowed it, pushed it with poles, used a sail, or pulled it with ropes from the shore.',
              detailAge5: 'The big boat was pushed, rowed, and pulled up the river!',
            },
            {
              id: 'hs-flag',
              x: 55,
              y: 20,
              emoji: '🇺🇸',
              label: 'The Flag',
              detailAge8:
                'The United States flag in 1804 had 15 stars and 15 stripes.',
              detailAge5: 'Count the stars on the flag! It had 15.',
            },
          ],
          vocab: {
            term: 'Expedition',
            pronunciation: 'ek-spuh-DISH-un',
            meaningAge8: 'A long trip taken by a group of people for a special reason, like exploring or learning.',
            meaningAge5: 'A big exploring trip!',
          },
          textAge8:
            'In 1803, the United States bought a huge piece of land from France. It was called the Louisiana Purchase. It cost about 15 million dollars. It doubled the size of the country! But people in the East knew very little about this land.',
          textAge5:
            'America bought a giant piece of land. It made the country twice as big! Who would go explore it?',
          funFact: 'Tap the keelboat and the flag above to explore!',
        },
        {
          id: 'lc1-s2',
          title: 'Jefferson’s Questions',
          illustrationId: 'lc-keelboat',
          cameraFocus: 'left',
          widgetId: 'lc-louisiana-purchase',
          textAge8:
            'President Thomas Jefferson wanted to learn about the West. Was there a river path to the Pacific Ocean? What plants and animals lived there? Who were the Native nations living there? He picked Meriwether Lewis to lead a trip to find out.',
          textAge5:
            'President Jefferson had lots of questions about the West. He asked his helper, Meriwether Lewis, to go explore!',
        },
        {
          id: 'lc1-s3',
          title: 'Two Captains',
          illustrationId: 'lc-keelboat',
          cameraFocus: 'right',
          textAge8:
            'Lewis asked his friend William Clark to lead with him. Lewis loved to study plants and animals. Clark was great at making maps and leading men. Their group was called the Corps of Discovery. Corps sounds like core.',
          textAge5:
            'Lewis asked his friend Clark to help. Lewis loved animals and plants. Clark loved making maps!',
        },
        {
          id: 'lc1-s4',
          title: 'Packing for a Long Trip',
          illustrationId: 'lc-keelboat',
          cameraFocus: 'center-zoom',
          textAge8:
            'They packed food, tools, guns, medicine, and gifts. They brought notebooks to write in every day. On May 14, 1804, they set off from near St. Louis. They started up the Missouri River in a keelboat and two smaller boats.',
          textAge5:
            'They packed food, tools, and notebooks. Then off they went up a big river!',
        },
      ],
      questions: [
        {
          id: 'lc1-q1',
          cardId: 'lc-louisiana-purchase',
          type: 'multiple-choice',
          promptAge8: 'What was the Louisiana Purchase?',
          promptAge5: 'What did America buy in 1803?',
          hintAge8: 'It made the country about twice as big.',
          hintAge5: 'It was very, very big!',
          options: [
            { id: 'a', labelAge8: 'A huge piece of land bought from France', labelAge5: 'A giant piece of land', emoji: '🗺️' },
            { id: 'b', labelAge8: 'A new kind of boat', labelAge5: 'A boat', emoji: '⛵' },
            { id: 'c', labelAge8: 'A store in St. Louis', labelAge5: 'A store', emoji: '🏪' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! The United States bought it from France in 1803 for about 15 million dollars.',
          explanationAge5: 'Yes! A giant piece of land!',
        },
        {
          id: 'lc1-q2',
          cardId: 'lc-jefferson',
          type: 'true-false',
          promptAge8: 'Fact or Fib: President Thomas Jefferson sent Lewis and Clark to explore the West.',
          promptAge5: 'Fact or Fib: President Jefferson sent Lewis and Clark exploring.',
          correctBool: true,
          explanationAge8: 'Fact! Jefferson wanted to know about the land, rivers, plants, animals, and people of the West.',
          explanationAge5: 'Fact! The president sent them!',
        },
        {
          id: 'lc1-q3',
          cardId: 'lc-corps-name',
          type: 'multiple-choice',
          promptAge8: 'What was the name of Lewis and Clark’s group?',
          promptAge5: 'What was the exploring team called?',
          options: [
            { id: 'a', labelAge8: 'The Pony Express', labelAge5: 'The Pony Express', emoji: '🐎' },
            { id: 'b', labelAge8: 'The Space Team', labelAge5: 'The Space Team', emoji: '🚀' },
            { id: 'c', labelAge8: 'The Corps of Discovery', labelAge5: 'The Corps of Discovery', emoji: '🧭' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! The Corps of Discovery. Corps is said like core.',
          explanationAge5: 'Yes! The Corps of Discovery!',
        },
        {
          id: 'lc1-q4',
          cardId: 'lc-day1-match',
          type: 'match',
          promptAge8: 'Match each person to their job!',
          promptAge5: 'Match each person!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🎩',
              leftAge8: 'Thomas Jefferson',
              leftAge5: 'Jefferson',
              rightAge8: 'The president who planned the trip',
              rightAge5: 'The president',
            },
            {
              id: 'm2',
              leftEmoji: '🌿',
              leftAge8: 'Meriwether Lewis',
              leftAge5: 'Lewis',
              rightAge8: 'Captain who studied plants and animals',
              rightAge5: 'Loved plants and animals',
            },
            {
              id: 'm3',
              leftEmoji: '🗺️',
              leftAge8: 'William Clark',
              leftAge5: 'Clark',
              rightAge8: 'Captain who drew the maps',
              rightAge5: 'Made maps',
            },
          ],
          explanationAge8: 'Map Maker badge earned! Next, paddle up the Missouri River and meet some amazing animals.',
          explanationAge5: 'Hooray! You earned your Map Maker badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📓',
          title: 'Millions of Words',
          detailAge8:
            'The captains and some of the men kept journals. Together they wrote about a million words about what they saw!',
          detailAge5: 'The explorers wrote in their notebooks every day!',
        },
        {
          emoji: '🏅',
          title: 'Peace Medals',
          detailAge8:
            'The explorers carried silver peace medals with Jefferson’s face on one side. They gave them to Native leaders they met.',
          detailAge5: 'They carried shiny medals to give as gifts!',
        },
        {
          emoji: '🍲',
          title: 'Portable Soup',
          detailAge8:
            'Lewis bought about 193 pounds of portable soup. It was dried soup paste. Later, when food ran out in the mountains, they ate it, though the men did not like the taste!',
          detailAge5: 'They packed dried soup. Nobody liked it much!',
        },
      ],
    },
    // ================= DAY 2: UP THE MISSOURI =================
    {
      id: 'lc-day-2',
      dayNumber: 2,
      title: 'Up the Missouri',
      subtitle: 'Prairie dogs, bison herds, and a big black dog',
      estimatedMinutes: 9,
      badgeEmoji: '🦫',
      badgeName: 'Nature Notebook',
      locationLabel: 'The Great Plains',
      yearLabel: '1804',
      slides: [
        {
          id: 'lc2-s1',
          title: 'Animals Never Seen Before',
          illustrationId: 'lc-prairie',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-prairie-dog',
              x: 22,
              y: 78,
              emoji: '🐿️',
              label: 'Prairie Dog Town',
              detailAge8:
                'The explorers had never seen prairie dogs. They poured barrels of water into a burrow to get one to come out!',
              detailAge5: 'Prairie dogs pop up out of holes in the ground. Peekaboo!',
            },
            {
              id: 'hs-bison',
              x: 76,
              y: 47,
              emoji: '🦬',
              label: 'Bison Herds',
              detailAge8:
                'The captains wrote about seeing huge herds of bison, sometimes thousands at once, covering the plains.',
              detailAge5: 'Big, shaggy bison walked across the grass. So many!',
            },
          ],
          vocab: {
            term: 'Journal',
            pronunciation: 'JUR-nul',
            meaningAge8: 'A notebook where you write down what happens each day. Explorers’ journals are like diaries full of discoveries.',
            meaningAge5: 'A notebook where you write about your day!',
          },
          textAge8:
            'The explorers rowed and pulled their boats up the Missouri River. On the Great Plains, they saw animals that people in the East had never seen. Lewis wrote about each one in his journal. He drew pictures and measured them.',
          textAge5:
            'On the grassy plains, the explorers saw new animals. Lewis wrote about each one in his notebook!',
          funFact: 'Tap the prairie dogs and the bison above to explore!',
        },
        {
          id: 'lc2-s2',
          title: 'New Animals for Science',
          illustrationId: 'lc-prairie',
          cameraFocus: 'center-zoom',
          widgetId: 'lc-new-animals',
          textAge8:
            'The explorers described about 122 animals that were new to scientists. They saw coyotes, pronghorn, and jackrabbits. Later they met grizzly bears. The bears were big and fierce, and the men learned to be very careful.',
          textAge5:
            'They saw coyotes, fast pronghorn, and giant grizzly bears!',
        },
        {
          id: 'lc2-s3',
          title: 'Seaman the Dog',
          illustrationId: 'lc-prairie',
          cameraFocus: 'left',
          textAge8:
            'Lewis brought his big black Newfoundland dog. His name was Seaman. Seaman was a great swimmer. He caught squirrels in the river. He even barked at bears at night to keep the camp safe.',
          textAge5:
            'Lewis had a big, furry black dog named Seaman. Seaman loved to swim! Woof!',
        },
        {
          id: 'lc2-s4',
          title: 'The Whole Crew',
          illustrationId: 'lc-prairie',
          cameraFocus: 'right',
          textAge8:
            'About 33 people made the whole trip to the Pacific. Most were soldiers. Some were hunters and boatmen. One was York, an enslaved man who belonged to Clark. York did the same hard work as the others but was not free.',
          textAge5:
            'About 33 people went on the whole trip. They worked hard together every day!',
        },
      ],
      questions: [
        {
          id: 'lc2-q1',
          cardId: 'lc-prairie-dog',
          type: 'multiple-choice',
          promptAge8: 'How did the explorers get a prairie dog to come out of its burrow?',
          promptAge5: 'How did they get the prairie dog out of its hole?',
          hintAge8: 'Splash!',
          hintAge5: 'Splash, splash!',
          options: [
            { id: 'a', labelAge8: 'They called its name', labelAge5: 'They called it', emoji: '📣' },
            { id: 'b', labelAge8: 'They poured barrels of water into the hole', labelAge5: 'They poured in water', emoji: '💧' },
            { id: 'c', labelAge8: 'They played music', labelAge5: 'They played music', emoji: '🎻' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! They poured in barrels of water until a prairie dog came out.',
          explanationAge5: 'Yes! Splash! Out it came!',
        },
        {
          id: 'lc2-q2',
          cardId: 'lc-seaman',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Meriwether Lewis brought his dog, a Newfoundland named Seaman.',
          promptAge5: 'Fact or Fib: A dog went on the trip!',
          correctBool: true,
          explanationAge8: 'Fact! Seaman swam, hunted, and guarded the camp.',
          explanationAge5: 'Fact! Seaman the dog came too!',
        },
        {
          id: 'lc2-q3',
          cardId: 'lc-grizzly',
          type: 'multiple-choice',
          promptAge8: 'Which big, fierce animal surprised the explorers?',
          promptAge5: 'Which big animal did they meet?',
          options: [
            { id: 'a', labelAge8: 'An elephant', labelAge5: 'An elephant', emoji: '🐘' },
            { id: 'b', labelAge8: 'A lion', labelAge5: 'A lion', emoji: '🦁' },
            { id: 'c', labelAge8: 'A grizzly bear', labelAge5: 'A grizzly bear', emoji: '🐻' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Grizzly bears were big and strong. The men learned to stay far away.',
          explanationAge5: 'Yes! A big grizzly bear! Grrr!',
        },
        {
          id: 'lc2-q4',
          cardId: 'lc-day2-match',
          type: 'match',
          promptAge8: 'Match each animal to what the explorers noticed!',
          promptAge5: 'Match each animal!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🐿️',
              leftAge8: 'Prairie dog',
              leftAge5: 'Prairie dog',
              rightAge8: 'Lived in big towns of underground burrows',
              rightAge5: 'Lives in holes',
            },
            {
              id: 'm2',
              leftEmoji: '🦌',
              leftAge8: 'Pronghorn',
              leftAge5: 'Pronghorn',
              rightAge8: 'Ran faster than any animal they had seen',
              rightAge5: 'Super fast runner',
            },
            {
              id: 'm3',
              leftEmoji: '🦬',
              leftAge8: 'Bison',
              leftAge5: 'Bison',
              rightAge8: 'Huge herds covered the plains',
              rightAge5: 'Big shaggy herds',
            },
          ],
          explanationAge8: 'Nature Notebook badge earned! Next, spend a snowy winter with the Mandan and meet Sacagawea.',
          explanationAge5: 'Great noticing! You earned your Nature Notebook badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📦',
          title: 'A Prairie Dog for the President',
          detailAge8:
            'In spring 1805, the explorers sent a box of things back to Jefferson. It included a live prairie dog and four magpies. The prairie dog and one magpie made it all the way to Washington alive!',
          detailAge5: 'They mailed a live prairie dog to the president!',
        },
        {
          emoji: '🌱',
          title: 'Plants Too',
          detailAge8:
            'Lewis also collected and described about 178 plants that scientists had not known about.',
          detailAge5: 'Lewis found lots of new plants too!',
        },
        {
          emoji: '🪦',
          title: 'Only One Was Lost',
          detailAge8:
            'In August 1804, Sergeant Charles Floyd got very sick and died. He was the only member to die on the whole long trip.',
          detailAge5: 'Almost everyone made it home safely from the long trip.',
        },
      ],
    },
    // ================= DAY 3: WINTER WITH THE MANDAN =================
    {
      id: 'lc-day-3',
      dayNumber: 3,
      title: 'Winter With the Mandan',
      subtitle: 'Earth lodges, a frozen fort, and a new teammate named Sacagawea',
      estimatedMinutes: 9,
      badgeEmoji: '❄️',
      badgeName: 'Winter Camper',
      locationLabel: 'Fort Mandan, North Dakota',
      yearLabel: 'Winter 1804 – 1805',
      slides: [
        {
          id: 'lc3-s1',
          title: 'A Snowy Fort',
          illustrationId: 'lc-fort-mandan',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-earth-lodge',
              x: 72,
              y: 56,
              emoji: '🛖',
              label: 'Earth Lodges',
              detailAge8:
                'Mandan families lived in big round earth lodges. Thick walls of wood and dirt kept them warm in winter.',
              detailAge5: 'Mandan families lived in round houses covered with dirt. Cozy!',
            },
            {
              id: 'hs-fort',
              x: 24,
              y: 52,
              emoji: '🪵',
              label: 'Fort Mandan',
              detailAge8:
                'The explorers built a wooden fort with log huts in a triangle shape. They called it Fort Mandan.',
              detailAge5: 'The explorers built a log fort for the winter!',
            },
          ],
          vocab: {
            term: 'Interpreter',
            pronunciation: 'in-TUR-pruh-ter',
            meaningAge8: 'A person who helps people who speak different languages understand each other.',
            meaningAge5: 'Someone who helps people who speak different languages talk!',
          },
          textAge8:
            'By fall, the explorers reached the villages of the Mandan and Hidatsa people in what is now North Dakota. Winter was coming. They built a log fort nearby. It was so cold that the river froze solid. The Mandan traded corn and food with them.',
          textAge5:
            'When it got cold, the explorers stopped near the Mandan people. They built a log fort. Brrr! The river froze!',
          funFact: 'Tap the earth lodges and the fort above to explore!',
        },
        {
          id: 'lc3-s2',
          title: 'Meet Sacagawea',
          illustrationId: 'lc-fort-mandan',
          cameraFocus: 'center-zoom',
          widgetId: 'lc-sacagawea-journey',
          textAge8:
            'At the fort, the captains met Sacagawea. She was a young Shoshone woman, maybe about 16. When she was a girl, she was taken from her home in the mountains. Now she lived with the Hidatsa. She was married to a French-Canadian trader named Toussaint Charbonneau.',
          textAge5:
            'At the fort, they met Sacagawea. She was a young Shoshone woman. She grew up far away in the mountains!',
        },
        {
          id: 'lc3-s3',
          title: 'Why They Needed Her',
          illustrationId: 'lc-fort-mandan',
          cameraFocus: 'left',
          textAge8:
            'The explorers would need horses to cross the mountains. The Shoshone people lived there and had horses. Sacagawea spoke Shoshone. So the captains asked her and Charbonneau to come along as interpreters.',
          textAge5:
            'Sacagawea could speak the Shoshone language. The explorers would need her help in the mountains!',
        },
        {
          id: 'lc3-s4',
          title: 'A Baby Joins the Trip',
          illustrationId: 'lc-fort-mandan',
          cameraFocus: 'right',
          textAge8:
            'In February 1805, Sacagawea had a baby boy. His name was Jean Baptiste. Clark gave him the nickname Pomp. In April, the trip set off again. Sacagawea carried her baby on her back the whole way to the Pacific!',
          textAge5:
            'Sacagawea had a baby boy! They called him Pomp. She carried him on her back the whole trip!',
        },
      ],
      questions: [
        {
          id: 'lc3-q1',
          cardId: 'lc-sacagawea-language',
          type: 'multiple-choice',
          promptAge8: 'Why was Sacagawea so helpful to the explorers?',
          promptAge5: 'How did Sacagawea help?',
          hintAge8: 'Think about the people who had horses in the mountains.',
          hintAge5: 'She could talk to people in the mountains!',
          options: [
            { id: 'a', labelAge8: 'She spoke Shoshone and could help talk with the Shoshone', labelAge5: 'She spoke Shoshone', emoji: '🗣️' },
            { id: 'b', labelAge8: 'She could fly a hot air balloon', labelAge5: 'She flew a balloon', emoji: '🎈' },
            { id: 'c', labelAge8: 'She owned the keelboat', labelAge5: 'She owned the boat', emoji: '🛶' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Sacagawea spoke Shoshone, the language of the people who had horses in the mountains.',
          explanationAge5: 'Yes! She could speak Shoshone!',
        },
        {
          id: 'lc3-q2',
          cardId: 'lc-baby-pomp',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Sacagawea brought her baby son on the trip to the Pacific.',
          promptAge5: 'Fact or Fib: A baby went on the trip!',
          correctBool: true,
          explanationAge8: 'Fact! Baby Jean Baptiste, nicknamed Pomp, rode on his mother’s back.',
          explanationAge5: 'Fact! Baby Pomp came too!',
        },
        {
          id: 'lc3-q3',
          cardId: 'lc-earth-lodge',
          type: 'multiple-choice',
          promptAge8: 'What kind of homes did the Mandan people live in?',
          promptAge5: 'What were Mandan homes like?',
          options: [
            { id: 'a', labelAge8: 'Tall glass towers', labelAge5: 'Glass towers', emoji: '🏙️' },
            { id: 'b', labelAge8: 'Igloos made of ice', labelAge5: 'Ice houses', emoji: '🧊' },
            { id: 'c', labelAge8: 'Round earth lodges of wood and dirt', labelAge5: 'Round dirt houses', emoji: '🛖' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Earth lodges were warm in winter and cool in summer.',
          explanationAge5: 'Yes! Round, cozy dirt houses!',
        },
        {
          id: 'lc3-q4',
          cardId: 'lc-day3-match',
          type: 'match',
          promptAge8: 'Match each person to who they were!',
          promptAge5: 'Match each person!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '👩',
              leftAge8: 'Sacagawea',
              leftAge5: 'Sacagawea',
              rightAge8: 'Shoshone interpreter and young mother',
              rightAge5: 'Spoke Shoshone',
            },
            {
              id: 'm2',
              leftEmoji: '👶',
              leftAge8: 'Pomp',
              leftAge5: 'Pomp',
              rightAge8: 'Sacagawea’s baby son',
              rightAge5: 'The baby',
            },
            {
              id: 'm3',
              leftEmoji: '🐕',
              leftAge8: 'Seaman',
              leftAge5: 'Seaman',
              rightAge8: 'Lewis’s big Newfoundland dog',
              rightAge5: 'The dog',
            },
          ],
          explanationAge8: 'Winter Camper badge earned! Next, climb the giant Rocky Mountains.',
          explanationAge5: 'Brrr! You earned your Winter Camper badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌡️',
          title: 'Colder Than Your Freezer',
          detailAge8:
            'Clark wrote that one morning the thermometer read 45 degrees below zero (Fahrenheit). Some of the men got frostbite.',
          detailAge5: 'It was colder than the inside of a freezer!',
        },
        {
          emoji: '🌽',
          title: 'Trading for Food',
          detailAge8:
            'The expedition blacksmiths fixed tools and made axes for the Mandan. In return, the Mandan gave them corn, which helped them get through the winter.',
          detailAge5: 'The explorers fixed tools, and the Mandan shared corn!',
        },
        {
          emoji: '🪙',
          title: 'Sacagawea on a Coin',
          detailAge8:
            'In 2000, the United States made a gold-colored dollar coin showing Sacagawea carrying baby Jean Baptiste on her back.',
          detailAge5: 'Sacagawea and her baby are on a gold-colored coin!',
        },
      ],
    },
    // ================= DAY 4: CROSSING THE ROCKIES =================
    {
      id: 'lc-day-4',
      dayNumber: 4,
      title: 'Crossing the Rockies',
      subtitle: 'A happy family surprise, horses, and snowy mountain trails',
      estimatedMinutes: 9,
      badgeEmoji: '🏔️',
      badgeName: 'Mountain Climber',
      locationLabel: 'Montana and Idaho',
      yearLabel: '1805',
      slides: [
        {
          id: 'lc4-s1',
          title: 'Mountains Everywhere',
          illustrationId: 'lc-rockies',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-peaks',
              x: 50,
              y: 22,
              emoji: '🏔️',
              label: 'Snowy Peaks',
              detailAge8:
                'The explorers hoped for one easy row of hills. Instead they saw range after range of tall mountains.',
              detailAge5: 'Mountains, mountains, and more mountains!',
            },
            {
              id: 'hs-horses',
              x: 26,
              y: 76,
              emoji: '🐎',
              label: 'Shoshone Horses',
              detailAge8:
                'The Shoshone traded horses to the explorers. Without them, they could not have carried their supplies over the mountains.',
              detailAge5: 'The Shoshone gave them horses to ride over the mountains!',
            },
          ],
          vocab: {
            term: 'Continental Divide',
            pronunciation: 'kon-tuh-NEN-tul dih-VYD',
            meaningAge8: 'A line along the tops of the Rocky Mountains. Rivers on one side flow toward the Atlantic, and rivers on the other side flow toward the Pacific.',
            meaningAge5: 'The top of the mountains, where rivers start to flow different ways!',
          },
          textAge8:
            'In summer 1805, the explorers reached the Rocky Mountains. The river got too small for boats. They needed horses. Sacagawea began to see places she knew from when she was a girl. They were close to Shoshone land!',
          textAge5:
            'The explorers came to the giant Rocky Mountains. Sacagawea saw places she knew from when she was little!',
          funFact: 'Tap the snowy peaks and the horses above to explore!',
        },
        {
          id: 'lc4-s2',
          title: 'A Happy Surprise',
          illustrationId: 'lc-rockies',
          cameraFocus: 'center-zoom',
          widgetId: 'lc-route-map',
          textAge8:
            'In August 1805, the explorers met a Shoshone band. Sacagawea began to translate. Then she looked at the chief and jumped up. He was her brother, Cameahwait! She had not seen him in years. The Shoshone agreed to trade horses.',
          textAge5:
            'The explorers met the Shoshone chief. Surprise! He was Sacagawea’s big brother! She was so happy!',
        },
        {
          id: 'lc4-s3',
          title: 'Hungry on the Trail',
          illustrationId: 'lc-rockies',
          cameraFocus: 'right',
          textAge8:
            'Crossing the Bitterroot Mountains was the hardest part. Snow fell on narrow trails. Horses slipped. There was almost no food. The men grew weak and hungry. They ate their portable soup and some of their candles.',
          textAge5:
            'The mountain trail was snowy and slippery. The explorers got very hungry!',
        },
        {
          id: 'lc4-s4',
          title: 'Help From the Nez Perce',
          illustrationId: 'lc-rockies',
          cameraFocus: 'left',
          textAge8:
            'At last, the explorers came out of the mountains. They met the Nez Perce people. The Nez Perce gave them food, like dried fish and roots. They also helped them make new canoes. Then the explorers paddled down rivers toward the ocean.',
          textAge5:
            'The Nez Perce people shared food with the hungry explorers and helped them make canoes!',
        },
      ],
      questions: [
        {
          id: 'lc4-q1',
          cardId: 'lc-cameahwait',
          type: 'multiple-choice',
          promptAge8: 'Who was the Shoshone chief Cameahwait?',
          promptAge5: 'Who was the Shoshone chief?',
          hintAge8: 'It was a happy family surprise.',
          hintAge5: 'He was family!',
          options: [
            { id: 'a', labelAge8: 'Clark’s cousin', labelAge5: 'Clark’s cousin', emoji: '🧔' },
            { id: 'b', labelAge8: 'Sacagawea’s brother', labelAge5: 'Sacagawea’s brother', emoji: '👫' },
            { id: 'c', labelAge8: 'A French trader', labelAge5: 'A trader', emoji: '🎩' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Sacagawea and her brother Cameahwait met again after years apart.',
          explanationAge5: 'Yes! Her big brother!',
        },
        {
          id: 'lc4-q2',
          cardId: 'lc-easy-mountains',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Crossing the Rocky Mountains was quick and easy.',
          promptAge5: 'Fact or Fib: The mountains were easy to cross.',
          correctBool: false,
          explanationAge8: 'Fib! The trail was snowy, food ran out, and the men grew very hungry.',
          explanationAge5: 'Fib! It was cold, snowy, and very hard!',
        },
        {
          id: 'lc4-q3',
          cardId: 'lc-nez-perce',
          type: 'multiple-choice',
          promptAge8: 'How did the Nez Perce people help the hungry explorers?',
          promptAge5: 'How did the Nez Perce help?',
          options: [
            { id: 'a', labelAge8: 'They gave them food and helped them make canoes', labelAge5: 'Food and canoes', emoji: '🛶' },
            { id: 'b', labelAge8: 'They gave them a car', labelAge5: 'A car', emoji: '🚗' },
            { id: 'c', labelAge8: 'They built them a castle', labelAge5: 'A castle', emoji: '🏰' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The Nez Perce shared dried fish and roots and helped with canoes.',
          explanationAge5: 'Yes! Yummy food and canoes!',
        },
        {
          id: 'lc4-q4',
          cardId: 'lc-day4-order',
          type: 'order',
          promptAge8: 'Put the mountain journey in order!',
          promptAge5: 'Put the mountain trip in order!',
          hintAge8: 'Horses first, then the snowy trail, then canoes.',
          hintAge5: 'Meeting her brother came first!',
          orderItems: [
            { id: 'o1', labelAge8: 'Sacagawea meets her brother and gets horses', labelAge5: 'She meets her brother', emoji: '🐎' },
            { id: 'o2', labelAge8: 'A hungry, snowy trip over the Bitterroots', labelAge5: 'Snowy mountain trail', emoji: '❄️' },
            { id: 'o3', labelAge8: 'The Nez Perce share food and help make canoes', labelAge5: 'New friends share food', emoji: '🛶' },
          ],
          explanationAge8: 'Mountain Climber badge earned! Next, paddle all the way to the Pacific Ocean.',
          explanationAge5: 'You made it over! You earned your Mountain Climber badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏞️',
          title: 'No River Shortcut',
          detailAge8:
            'Jefferson hoped for a water path across the country. The explorers found that the Rocky Mountains were in the way. There was no all-water route to the Pacific.',
          detailAge5: 'There was no river that went all the way across. Big mountains were in the way!',
        },
        {
          emoji: '💧',
          title: 'One Foot in Each Ocean',
          detailAge8:
            'At Lemhi Pass, the explorers crossed the Continental Divide. Water on one side flowed toward the Atlantic and on the other side toward the Pacific.',
          detailAge5: 'At the top of a mountain, the rivers start flowing two different ways!',
        },
        {
          emoji: '🛶',
          title: 'Saving the Journals',
          detailAge8:
            'Earlier, a boat nearly tipped over in a sudden wind. Sacagawea calmly grabbed papers, books, and supplies floating away. The captains praised her quick thinking.',
          detailAge5: 'When a boat almost tipped, Sacagawea saved the notebooks from the water!',
        },
      ],
    },
    // ================= DAY 5: OCEAN IN VIEW! =================
    {
      id: 'lc-day-5',
      dayNumber: 5,
      title: 'Ocean in View!',
      subtitle: 'The Pacific Ocean, a rainy winter, a big vote, and the trip home',
      estimatedMinutes: 9,
      badgeEmoji: '🌊',
      badgeName: 'Pacific Explorer',
      locationLabel: 'The Pacific Coast, Oregon',
      yearLabel: '1805 – 1806',
      slides: [
        {
          id: 'lc5-s1',
          title: 'O! the Joy!',
          illustrationId: 'lc-pacific',
          cameraFocus: 'wide',
          simId: 'lc-map-maker',
          hotspots: [
            {
              id: 'hs-waves',
              x: 74,
              y: 56,
              emoji: '🌊',
              label: 'The Pacific Ocean',
              detailAge8:
                'The explorers had traveled thousands of miles to reach these huge, crashing waves.',
              detailAge5: 'Splash! The giant Pacific Ocean!',
            },
            {
              id: 'hs-whale',
              x: 84,
              y: 80,
              emoji: '🐋',
              label: 'A Whale',
              detailAge8:
                'A whale washed up on the beach that winter. Sacagawea asked to go see it, and she did!',
              detailAge5: 'Sacagawea went to see a giant whale on the beach!',
            },
          ],
          vocab: {
            term: 'Coast',
            pronunciation: 'KOHST',
            meaningAge8: 'The land right next to the ocean.',
            meaningAge5: 'The land by the ocean!',
          },
          textAge8:
            'In November 1805, the explorers paddled down the Columbia River. Clark wrote in his journal, Ocean in view! O! the joy! They had crossed the whole continent. It had taken them about a year and a half.',
          textAge5:
            'At last, the explorers saw the giant Pacific Ocean! Clark wrote, Ocean in view! Oh, the joy!',
          funFact: 'Tap the waves and the whale above to explore!',
        },
        {
          id: 'lc5-s2',
          title: 'Everyone Votes',
          illustrationId: 'lc-pacific',
          cameraFocus: 'center-zoom',
          textAge8:
            'The group had to choose where to spend the winter. The captains let everyone vote. That included York and Sacagawea. Back then, enslaved people and women could not vote in the United States. They chose a spot and built Fort Clatsop.',
          textAge5:
            'Everyone on the team got to vote on where to stay for the winter, even Sacagawea and York!',
        },
        {
          id: 'lc5-s3',
          title: 'A Very Rainy Winter',
          illustrationId: 'lc-pacific',
          cameraFocus: 'left',
          textAge8:
            'It rained and rained at Fort Clatsop. The men made salt from ocean water. They sewed hundreds of pairs of moccasins. Clark worked on his maps. In March 1806, they started the long trip home.',
          textAge5:
            'It rained almost every day! The explorers made salt and sewed lots of new shoes.',
        },
        {
          id: 'lc5-s4',
          title: 'Home Again',
          illustrationId: 'lc-pacific',
          cameraFocus: 'right',
          widgetId: 'lc-crew-roles',
          textAge8:
            'On September 23, 1806, the explorers reached St. Louis. People cheered. Many had thought they were lost! They had traveled about 8,000 miles there and back. Clark’s maps and the journals taught the country a lot about the West.',
          textAge5:
            'The explorers came home! Everyone cheered. They had traveled thousands and thousands of miles!',
        },
      ],
      questions: [
        {
          id: 'lc5-q1',
          cardId: 'lc-ocean-in-view',
          type: 'multiple-choice',
          promptAge8: 'Which ocean did Lewis and Clark finally reach?',
          promptAge5: 'Which ocean did they reach?',
          hintAge8: 'It is on the west coast of the United States.',
          hintAge5: 'It starts with P!',
          options: [
            { id: 'a', labelAge8: 'The Atlantic Ocean', labelAge5: 'The Atlantic', emoji: '⚓' },
            { id: 'b', labelAge8: 'The Pacific Ocean', labelAge5: 'The Pacific', emoji: '🌊' },
            { id: 'c', labelAge8: 'The Arctic Ocean', labelAge5: 'The Arctic', emoji: '🧊' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! They reached the Pacific Ocean in November 1805.',
          explanationAge5: 'Yes! The Pacific Ocean!',
        },
        {
          id: 'lc5-q2',
          cardId: 'lc-everyone-voted',
          type: 'true-false',
          promptAge8: 'Fact or Fib: York and Sacagawea got to vote on where the group spent the winter.',
          promptAge5: 'Fact or Fib: Sacagawea got to vote.',
          correctBool: true,
          explanationAge8: 'Fact! Everyone voted. That was unusual for the time.',
          explanationAge5: 'Fact! Everyone got a vote!',
        },
        {
          id: 'lc5-q3',
          cardId: 'lc-fort-clatsop',
          type: 'multiple-choice',
          promptAge8: 'What was the weather like at Fort Clatsop that winter?',
          promptAge5: 'What was the weather like by the ocean?',
          options: [
            { id: 'a', labelAge8: 'Hot and sunny every day', labelAge5: 'Hot and sunny', emoji: '☀️' },
            { id: 'b', labelAge8: 'Dry like a desert', labelAge5: 'Dry', emoji: '🏜️' },
            { id: 'c', labelAge8: 'Rainy almost every day', labelAge5: 'Rainy', emoji: '🌧️' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! It rained on almost every day of their winter by the Pacific.',
          explanationAge5: 'Yes! Drip, drip, drip!',
        },
        {
          id: 'lc5-q4',
          cardId: 'lc-day5-order',
          type: 'order',
          promptAge8: 'Put the whole journey in order, from first to last!',
          promptAge5: 'Put the trip in order!',
          hintAge8: 'Start in St. Louis, end back in St. Louis.',
          hintAge5: 'The boat trip came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1804: Leave near St. Louis by keelboat', labelAge5: 'Leave by boat', emoji: '🛶' },
            { id: 'o2', labelAge8: 'Winter 1804: Fort Mandan, meet Sacagawea', labelAge5: 'Meet Sacagawea', emoji: '❄️' },
            { id: 'o3', labelAge8: '1805: Cross the Rocky Mountains', labelAge5: 'Climb the mountains', emoji: '🏔️' },
            { id: 'o4', labelAge8: '1806: Arrive home in St. Louis', labelAge5: 'Come home', emoji: '🏠' },
          ],
          explanationAge8: 'Pacific Explorer badge earned! You crossed a whole continent with the Corps of Discovery.',
          explanationAge5: 'You did it! You earned your Pacific Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '✍️',
          title: 'Clark Signed a Rock',
          detailAge8:
            'On the way home, Clark carved his name and the date into a sandstone rock in Montana. He named it Pompy’s Tower after baby Pomp. Today it is called Pompeys Pillar, and you can still see his name.',
          detailAge5: 'Clark carved his name on a big rock. You can still see it today!',
        },
        {
          emoji: '🧂',
          title: 'Salt From the Sea',
          detailAge8:
            'Some of the men boiled ocean water in big kettles for weeks. When the water steamed away, salt was left behind to flavor and keep their food.',
          detailAge5: 'They boiled sea water to make salt!',
        },
        {
          emoji: '🗺️',
          title: 'A Better Map',
          detailAge8:
            'Clark’s big map of the West, finished after the trip, showed mountains and rivers that people in the East had never seen on a map before.',
          detailAge5: 'Clark made a giant new map of the West!',
        },
      ],
    },
  ],
};
