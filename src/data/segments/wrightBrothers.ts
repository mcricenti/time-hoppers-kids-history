import type { HistorySegment } from '../../types/history';

export const wrightBrothersSegment: HistorySegment = {
  id: 'wright-brothers',
  title: 'Wright Brothers: First Flight',
  // From the 1878 toy that sparked their interest to the 1909 flights that showed the world.
  era: '1878 – 1909',
  yearsAgoLabel: 'About 120 to 150 years ago',
  regionLabel: 'Dayton, Ohio • Kitty Hawk, North Carolina',
  subtitle: 'Bikes, Gliders, a Wind Tunnel & the First Airplane Flight',
  emoji: '✈️',
  themeColor: '#1d4e89',
  accentColor: '#f4b942',
  gradient: 'linear-gradient(135deg, #12355b 0%, #1d4e89 50%, #4ea8de 100%)',
  heroIllustrationId: 'wright-first-flight',
  descriptionAge8:
    'Fly back to the days before airplanes! Visit the Wright brothers’ bike shop, test gliders on the windy sand dunes of North Carolina, blow air through a homemade wind tunnel, watch the first airplane flight in 1903, and follow pieces of that plane all the way to the Moon and Mars.',
  descriptionAge5:
    'Meet two brothers who loved to build things! Fix bikes, fly gliders on the sand, and watch the very first airplane zoom into the sky!',
  missions: [
    // ================= DAY 1: DAYTON =================
    {
      id: 'wright-day-1',
      dayNumber: 1,
      title: 'Two Curious Brothers',
      subtitle: 'A flying toy, a print shop, and a bike shop',
      estimatedMinutes: 8,
      badgeEmoji: '🚲',
      badgeName: 'Bike Shop Builder',
      locationLabel: 'Dayton, Ohio',
      yearLabel: '1878 – 1899',
      slides: [
        {
          id: 'wb1-s1',
          title: 'A Toy That Flew',
          illustrationId: 'wright-bike-shop',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-toy',
              x: 30,
              y: 20,
              emoji: '🚁',
              label: 'The Flying Toy',
              detailAge8:
                'The toy had a little propeller at each end and a rubber band in the middle. You twisted the band, let go, and it flew up! It was based on a design by a French inventor, Alphonse Pénaud.',
              detailAge5: 'Twist the rubber band, let go, and whee! The little toy flew up to the ceiling!',
            },
            {
              id: 'hs-bike',
              x: 52,
              y: 64,
              emoji: '🚲',
              label: 'A Bike on the Stand',
              detailAge8:
                'The brothers fixed and sold bikes. Later they built their own bikes by hand in the shop.',
              detailAge5: 'The brothers fixed bikes and even built their own!',
            },
          ],
          vocab: {
            term: 'Inventor',
            pronunciation: 'in-VEN-ter',
            meaningAge8: 'A person who thinks up and builds something new that no one has made before.',
            meaningAge5: 'Someone who makes a brand-new thing!',
          },
          textAge8:
            'Wilbur and Orville Wright grew up in Dayton, Ohio. In 1878 their father brought home a toy. It had a twisted rubber band and spun up into the air. It flew all the way to the ceiling! Wilbur was 11 and Orville was 7. They never forgot it.',
          textAge5:
            'Two brothers got a flying toy from their dad. Zip! It flew up to the ceiling, and they loved it!',
          funFact: 'Tap the flying toy and the bike above to explore!',
        },
        {
          id: 'wb1-s2',
          title: 'Bikes Teach Big Lessons',
          illustrationId: 'wright-bike-shop',
          cameraFocus: 'center-zoom',
          widgetId: 'wright-workshop-tools',
          textAge8:
            'In 1892 the brothers opened a bike shop. They fixed bikes and later built their own. Bike work taught them a lot. A rider must keep balance all the time. Parts must be light but strong. Chains can carry power from one spot to another. All of this would help them later!',
          textAge5:
            'Fixing bikes taught the brothers about balance, chains, and light, strong parts. Tap each tool to see how!',
        },
        {
          id: 'wb1-s3',
          title: 'Printers First',
          illustrationId: 'wright-bike-shop',
          cameraFocus: 'left',
          textAge8:
            'Before bikes, the brothers ran a print shop. In 1889 Orville started a small newspaper for their part of town. Wilbur soon joined him. Wilbur wrote and Orville ran the printing. They liked to make things with their own hands.',
          textAge5:
            'Before bikes, the brothers printed a little newspaper for their neighbors. Click, clack went the press!',
        },
        {
          id: 'wb1-s4',
          title: 'Sister Katharine',
          illustrationId: 'wright-bike-shop',
          cameraFocus: 'right',
          textAge8:
            'The brothers had a younger sister named Katharine. She went to Oberlin College and became a teacher. She ran the family home and cheered her brothers on. Later she went with Orville to France to meet Wilbur. The three of them were a close team.',
          textAge5:
            'Their sister Katharine was a teacher. She cheered her brothers on every step of the way!',
        },
      ],
      questions: [
        {
          id: 'wb1-q1',
          cardId: 'wright-toy-1878',
          type: 'multiple-choice',
          promptAge8: 'What did the boys’ father bring home in 1878 that got them excited about flying?',
          promptAge5: 'What toy did Dad bring home?',
          hintAge8: 'It was powered by a twisted rubber band.',
          hintAge5: 'It went up, up, up!',
          options: [
            { id: 'a', labelAge8: 'A toy train with a bell', labelAge5: 'A toy train', emoji: '🚂' },
            { id: 'b', labelAge8: 'A rubber ball that bounced high', labelAge5: 'A bouncy ball', emoji: '⚽' },
            { id: 'c', labelAge8: 'A flying toy powered by a rubber band', labelAge5: 'A flying toy', emoji: '🚁' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! The little rubber-band toy flew to the ceiling, and the boys never forgot it.',
          explanationAge5: 'Yes! The flying toy zoomed to the ceiling!',
        },
        {
          id: 'wb1-q2',
          cardId: 'wright-bike-shop',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Wright brothers ran a bicycle shop in Dayton, Ohio.',
          promptAge5: 'Fact or Fib: The Wright brothers had a bike shop.',
          correctBool: true,
          explanationAge8: 'Fact! They opened their bike business in 1892 and later built their own bikes.',
          explanationAge5: 'Fact! They fixed bikes and built bikes too!',
        },
        {
          id: 'wb1-q3',
          cardId: 'wright-bike-balance',
          type: 'multiple-choice',
          promptAge8: 'Which bike lesson helped the brothers think about flying machines?',
          promptAge5: 'What do bike riders need that pilots need too?',
          hintAge8: 'Think about what you do so you do not tip over.',
          hintAge5: 'Try not to tip over!',
          options: [
            { id: 'a', labelAge8: 'A rider has to keep balance all the time', labelAge5: 'Balance', emoji: '⚖️' },
            { id: 'b', labelAge8: 'Bikes work best with square wheels', labelAge5: 'Square wheels', emoji: '⬛' },
            { id: 'c', labelAge8: 'Heavy parts always go faster', labelAge5: 'Heavy parts', emoji: '🪨' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! A pilot, like a bike rider, has to keep the machine balanced the whole time.',
          explanationAge5: 'Yes! Bike riders and pilots both need good balance!',
        },
        {
          id: 'wb1-q4',
          cardId: 'wright-day1-match',
          type: 'match',
          promptAge8: 'Match each Wright family member to a fact about them!',
          promptAge5: 'Match each person!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '👨',
              leftAge8: 'Wilbur',
              leftAge5: 'Wilbur',
              rightAge8: 'The older brother, who wrote for the newspaper',
              rightAge5: 'Big brother',
            },
            {
              id: 'm2',
              leftEmoji: '🧑',
              leftAge8: 'Orville',
              leftAge5: 'Orville',
              rightAge8: 'The younger brother, who started the newspaper',
              rightAge5: 'Little brother',
            },
            {
              id: 'm3',
              leftEmoji: '👩‍🏫',
              leftAge8: 'Katharine',
              leftAge5: 'Katharine',
              rightAge8: 'Their sister, a college graduate and teacher',
              rightAge5: 'Sister and teacher',
            },
          ],
          explanationAge8: 'Bike Shop Builder badge earned! Next, learn from the birds.',
          explanationAge5: 'Ding ding! You earned your Bike Shop Builder badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🇫🇷',
          title: 'A Toy From a French Design',
          detailAge8:
            'The flying toy was based on a design by Alphonse Pénaud, a French inventor. He made small flying models that ran on twisted rubber bands.',
          detailAge5: 'The flying toy came from an idea by an inventor in France!',
        },
        {
          emoji: '🔧',
          title: 'Bike Tools Built an Airplane',
          detailAge8:
            'The brothers used the tools in their bike shop to build parts for their gliders and their airplane.',
          detailAge5: 'The same tools that fixed bikes helped build the airplane!',
        },
        {
          emoji: '📚',
          title: 'Katharine the Teacher',
          detailAge8:
            'Katharine finished college in 1898. She taught Latin and English at a high school in Dayton.',
          detailAge5: 'Katharine taught big kids at a high school!',
        },
      ],
    },
    // ================= DAY 2: BIRDS & GLIDERS =================
    {
      id: 'wright-day-2',
      dayNumber: 2,
      title: 'Learning From Birds and Gliders',
      subtitle: 'Twisting wings, windy dunes, and three gliders',
      estimatedMinutes: 9,
      badgeEmoji: '🪁',
      badgeName: 'Glider Pilot',
      locationLabel: 'Kitty Hawk, North Carolina',
      yearLabel: '1899 – 1902',
      slides: [
        {
          id: 'wb2-s1',
          title: 'Watching the Birds',
          illustrationId: 'wright-gliders',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-birds',
              x: 78,
              y: 20,
              emoji: '🕊️',
              label: 'Gliding Birds',
              detailAge8:
                'Birds can glide on the wind without flapping. The brothers watched how birds tipped their wings to stay level and to turn.',
              detailAge5: 'Birds can float on the wind without flapping. The brothers watched them closely!',
            },
            {
              id: 'hs-glider',
              x: 46,
              y: 38,
              emoji: '🪁',
              label: 'The 1902 Glider',
              detailAge8:
                'A glider has wings but no engine. The 1902 glider had wings 32 feet across and a tail at the back.',
              detailAge5: 'A glider is like a big kite that carries a person, with no engine!',
            },
          ],
          vocab: {
            term: 'Glider',
            pronunciation: 'GLY-der',
            meaningAge8: 'A flying machine with wings but no engine. It floats down on the air like a paper plane.',
            meaningAge5: 'A plane with no engine that floats on the wind!',
          },
          textAge8:
            'The brothers watched birds glide on the wind. How did a bird stay level? How did it turn? They saw that birds tip the ends of their wings. Maybe a flying machine could do the same thing! In 1899 Wilbur wrote to the Smithsonian. He asked for papers about flying.',
          textAge5:
            'The brothers watched birds float and turn in the sky. Could people fly like that too?',
          funFact: 'Tap the birds and the glider above to explore!',
        },
        {
          id: 'wb2-s2',
          title: 'Twist the Wings',
          illustrationId: 'wright-gliders',
          cameraFocus: 'center-zoom',
          simId: 'wright-balance',
          widgetId: 'wright-wing-warping',
          textAge8:
            'One day Wilbur twisted a long, thin box in his hands. The two ends tipped in opposite ways. That gave him an idea! Twisting the wings could tip a flying machine left or right. This is called wing warping. It helped the pilot keep balance and turn.',
          textAge5:
            'Wilbur twisted a box and got a big idea. Twist the wings to tip and turn, just like a bird!',
        },
        {
          id: 'wb2-s3',
          title: 'Why Kitty Hawk?',
          illustrationId: 'wright-gliders',
          cameraFocus: 'bottom',
          textAge8:
            'Dayton did not have the right weather for tests. So the brothers asked the Weather Bureau where the wind was strong and steady. They picked Kitty Hawk, North Carolina. It had good wind, soft sand, and few people. Orville wrote home that they came for wind and sand.',
          textAge5:
            'The brothers went to a beach with lots of wind and soft sand. A soft place to land!',
        },
        {
          id: 'wb2-s4',
          title: 'Three Gliders',
          illustrationId: 'wright-gliders',
          cameraFocus: 'right',
          textAge8:
            'In 1900 and 1901 the brothers tested two gliders. They did not lift as much as the old charts said. In 1902 they brought a much better glider. It had longer wings and a tail that could move. They made hundreds of glides with it. Now they could really steer!',
          textAge5:
            'The first two gliders did not work very well. The third glider flew great! Hooray!',
        },
      ],
      questions: [
        {
          id: 'wb2-q1',
          cardId: 'wright-why-kitty-hawk',
          type: 'multiple-choice',
          promptAge8: 'Why did the Wright brothers test their gliders at Kitty Hawk?',
          promptAge5: 'Why did the brothers go to Kitty Hawk?',
          options: [
            { id: 'a', labelAge8: 'It had tall mountains to jump from', labelAge5: 'Tall mountains', emoji: '⛰️' },
            { id: 'b', labelAge8: 'It had steady wind, soft sand, and few people', labelAge5: 'Wind and soft sand', emoji: '🏖️' },
            { id: 'c', labelAge8: 'It was right next to their bike shop', labelAge5: 'Next to their shop', emoji: '🚲' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Wind helped lift the gliders, and sand made a soft place to land.',
          explanationAge5: 'Yes! Lots of wind and soft sand!',
        },
        {
          id: 'wb2-q2',
          cardId: 'wright-wing-warping',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Wing warping means twisting the wings to tip and turn the flying machine.',
          promptAge5: 'Fact or Fib: The brothers twisted the wings to help turn.',
          correctBool: true,
          explanationAge8: 'Fact! Wilbur got the idea from watching birds and from twisting a long box.',
          explanationAge5: 'Fact! Twist the wings to tip and turn!',
        },
        {
          id: 'wb2-q3',
          cardId: 'wright-best-glider',
          type: 'multiple-choice',
          promptAge8: 'Which glider worked much better than the others?',
          promptAge5: 'Which glider flew best?',
          hintAge8: 'It was the third glider they brought to Kitty Hawk.',
          hintAge5: 'The last one!',
          options: [
            { id: 'a', labelAge8: 'The 1900 glider', labelAge5: 'The first one', emoji: '1️⃣' },
            { id: 'b', labelAge8: 'The 1901 glider', labelAge5: 'The second one', emoji: '2️⃣' },
            { id: 'c', labelAge8: 'The 1902 glider', labelAge5: 'The third one', emoji: '3️⃣' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! The 1902 glider had longer wings and a tail that could move, so it could steer well.',
          explanationAge5: 'Yes! The third glider flew great!',
        },
        {
          id: 'wb2-q4',
          cardId: 'wright-day2-match',
          type: 'match',
          promptAge8: 'Match each Kitty Hawk thing to how it helped!',
          promptAge5: 'Match each beach thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '💨',
              leftAge8: 'Steady wind',
              leftAge5: 'Wind',
              rightAge8: 'Helped lift the gliders into the air',
              rightAge5: 'Lifts the glider up',
            },
            {
              id: 'm2',
              leftEmoji: '🏖️',
              leftAge8: 'Soft sand',
              leftAge5: 'Sand',
              rightAge8: 'Made a soft place to land',
              rightAge5: 'Soft landing',
            },
            {
              id: 'm3',
              leftEmoji: '🤫',
              leftAge8: 'Few people',
              leftAge5: 'Quiet beach',
              rightAge8: 'Let them work without crowds watching',
              rightAge5: 'No crowds',
            },
          ],
          explanationAge8: 'Glider Pilot badge earned! Next, become a scientist in the workshop.',
          explanationAge5: 'Whoosh! You earned your Glider Pilot badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🪁',
          title: 'A Test Kite in 1899',
          detailAge8:
            'In 1899 the brothers built a kite with wings 5 feet across. They pulled on strings to twist the wings. It proved wing warping could work.',
          detailAge5: 'They tested their twisty-wing idea on a kite first!',
        },
        {
          emoji: '🧵',
          title: 'Flown Like a Kite',
          detailAge8:
            'The 1900 glider did not lift as much as they hoped. So they often flew it like a kite, with ropes, from the ground.',
          detailAge5: 'Sometimes they flew the glider on ropes like a giant kite!',
        },
        {
          emoji: '✈️',
          title: 'Twisting Wings Today',
          detailAge8:
            'Today, planes use flaps on the wings called ailerons to tip and turn. Wing warping was the idea that came before them.',
          detailAge5: 'Planes today have little wing flaps that tip and turn, just like the brothers’ idea!',
        },
      ],
    },
    // ================= DAY 3: WIND TUNNEL & ENGINE =================
    {
      id: 'wright-day-3',
      dayNumber: 3,
      title: 'Solving Problems Like Scientists',
      subtitle: 'A homemade wind tunnel, spinning wings, and a light engine',
      estimatedMinutes: 9,
      badgeEmoji: '🔬',
      badgeName: 'Wind Tunnel Scientist',
      locationLabel: 'The Wright Cycle Shop, Dayton, Ohio',
      yearLabel: '1901 – 1903',
      slides: [
        {
          id: 'wb3-s1',
          title: 'A Box Full of Wind',
          illustrationId: 'wright-wind-tunnel',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-tunnel',
              x: 40,
              y: 52,
              emoji: '🌬️',
              label: 'The Wind Tunnel',
              detailAge8:
                'The wind tunnel was a long wooden box with a fan at one end. A belt from the shop engine spun the fan. Air rushed past the little wings inside.',
              detailAge5: 'A fan blew wind through this long box!',
            },
            {
              id: 'hs-engine',
              x: 80,
              y: 60,
              emoji: '⚙️',
              label: 'The Light Engine',
              detailAge8:
                'The engine for the Flyer was built right here in the shop. It had four cylinders and made 12 horsepower.',
              detailAge5: 'This engine was built in the shop to spin the propellers!',
            },
          ],
          vocab: {
            term: 'Wind Tunnel',
            pronunciation: 'WIND TUN-ul',
            meaningAge8: 'A tube or box where a fan blows air past a model, so you can test how it moves in the wind.',
            meaningAge5: 'A box with a fan that makes wind for tests!',
          },
          textAge8:
            'The 1901 glider did not lift well. The old charts must be wrong! So the brothers made their own tests. They built a wind tunnel in their shop. It was a wooden box about 6 feet long. A fan blew air through it.',
          textAge5:
            'The brothers built a long box with a fan inside. It made wind for their tests!',
          funFact: 'Tap the wind tunnel and the engine above to explore!',
        },
        {
          id: 'wb3-s2',
          title: 'Tiny Wings, Big Answers',
          illustrationId: 'wright-wind-tunnel',
          cameraFocus: 'center-zoom',
          widgetId: 'wright-flyer-parts',
          textAge8:
            'Inside the box, they tested small metal wings. They tried as many as 200 shapes! They checked how much each shape lifted. Then they used the best numbers to plan new wings. This careful testing is what scientists do.',
          textAge5:
            'They tested lots of tiny metal wings to find the best shape. Tap each part of their airplane!',
        },
        {
          id: 'wb3-s3',
          title: 'Propellers Are Spinning Wings',
          illustrationId: 'wright-wind-tunnel',
          cameraFocus: 'left',
          textAge8:
            'Next they needed propellers. No one had good plans for them. The brothers had a smart idea. A propeller is like a twisted wing that spins! They carved two propellers out of spruce wood. Each one was over 8 feet long.',
          textAge5:
            'A propeller is like a wing that spins around and around. Whirr!',
        },
        {
          id: 'wb3-s4',
          title: 'A Light Engine',
          illustrationId: 'wright-wind-tunnel',
          cameraFocus: 'right',
          textAge8:
            'Most engines back then were too heavy. So their shop mechanic, Charlie Taylor, built one. It took him about six weeks. Its body was made of aluminum to keep it light. Chains like bike chains carried its power to the propellers.',
          textAge5:
            'Their helper Charlie Taylor built a light engine. Chains, like on a bike, made the propellers spin!',
        },
      ],
      questions: [
        {
          id: 'wb3-q1',
          cardId: 'wright-wind-tunnel-job',
          type: 'multiple-choice',
          promptAge8: 'What did the brothers use their wind tunnel for?',
          promptAge5: 'What was the wind box for?',
          options: [
            { id: 'a', labelAge8: 'To test which wing shapes lifted best', labelAge5: 'Testing wings', emoji: '🔬' },
            { id: 'b', labelAge8: 'To dry wet paint on bikes', labelAge5: 'Drying paint', emoji: '🎨' },
            { id: 'c', labelAge8: 'To keep the shop cool in summer', labelAge5: 'Keeping cool', emoji: '😎' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! They tested small metal wings and used the results to plan better wings.',
          explanationAge5: 'Yes! They tested little wings in the wind!',
        },
        {
          id: 'wb3-q2',
          cardId: 'wright-charlie-taylor',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The shop mechanic Charlie Taylor built the engine for the Wright Flyer.',
          promptAge5: 'Fact or Fib: A helper named Charlie built the engine.',
          correctBool: true,
          explanationAge8: 'Fact! He built it in about six weeks, using an aluminum body to keep it light.',
          explanationAge5: 'Fact! Charlie Taylor built the engine!',
        },
        {
          id: 'wb3-q3',
          cardId: 'wright-propeller-wing',
          type: 'multiple-choice',
          promptAge8: 'What big idea did the brothers have about propellers?',
          promptAge5: 'A propeller is like a...',
          hintAge8: 'Think about the wings they tested.',
          hintAge5: 'It spins!',
          options: [
            { id: 'a', labelAge8: 'A propeller is like a fan for cooling the pilot', labelAge5: 'A cooling fan', emoji: '🌀' },
            { id: 'b', labelAge8: 'A propeller is like a twisted wing that spins', labelAge5: 'Spinning wing', emoji: '🪽' },
            { id: 'c', labelAge8: 'A propeller is like a paddle on a boat', labelAge5: 'Boat paddle', emoji: '🛶' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! They used their wing tests to shape propellers as spinning, twisted wings.',
          explanationAge5: 'Yes! A propeller is a spinning wing!',
        },
        {
          id: 'wb3-q4',
          cardId: 'wright-day3-match',
          type: 'match',
          promptAge8: 'Match each invention to its job!',
          promptAge5: 'Match each thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🌬️',
              leftAge8: 'Wind tunnel',
              leftAge5: 'Wind box',
              rightAge8: 'Tested small wing shapes',
              rightAge5: 'Tests tiny wings',
            },
            {
              id: 'm2',
              leftEmoji: '🌀',
              leftAge8: 'Propeller',
              leftAge5: 'Propeller',
              rightAge8: 'A spinning wing that pushes the plane',
              rightAge5: 'Spins and pushes',
            },
            {
              id: 'm3',
              leftEmoji: '⚙️',
              leftAge8: 'Engine',
              leftAge5: 'Engine',
              rightAge8: 'Gave the power to spin the propellers',
              rightAge5: 'Makes the power',
            },
          ],
          explanationAge8: 'Wind Tunnel Scientist badge earned! Next, the big day at Kitty Hawk.',
          explanationAge5: 'Whirr! You earned your Wind Tunnel Scientist badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '✂️',
          title: 'Wings Cut From Metal',
          detailAge8:
            'The test wings were made from thin strips of steel. The brothers cut, hammered, and filed each one into shape.',
          detailAge5: 'The tiny test wings were made of thin metal!',
        },
        {
          emoji: '🏠',
          title: 'Charlie Stayed Home',
          detailAge8:
            'Charlie Taylor did not go to Kitty Hawk. He stayed in Dayton and kept the bike shop running.',
          detailAge5: 'Charlie stayed home to take care of the bike shop!',
        },
        {
          emoji: '🔄',
          title: 'Propellers Spun Opposite Ways',
          detailAge8:
            'The Flyer had two propellers. One chain was crossed, so the two propellers turned in opposite directions.',
          detailAge5: 'The two propellers spun opposite ways, like a mirror!',
        },
      ],
    },
    // ================= DAY 4: FIRST FLIGHT =================
    {
      id: 'wright-day-4',
      dayNumber: 4,
      title: 'December 17, 1903',
      subtitle: '12 seconds that changed travel',
      estimatedMinutes: 9,
      badgeEmoji: '🛫',
      badgeName: 'First Flight Witness',
      locationLabel: 'Kill Devil Hills, near Kitty Hawk, North Carolina',
      yearLabel: 'December 1903',
      slides: [
        {
          id: 'wb4-s1',
          title: 'A Cold, Windy Morning',
          illustrationId: 'wright-first-flight',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-flyer',
              x: 47,
              y: 40,
              emoji: '✈️',
              label: 'The Wright Flyer',
              detailAge8:
                'The Flyer had two wings, one above the other, about 40 feet across. With no pilot it weighed about 605 pounds. The pilot lay flat on the lower wing.',
              detailAge5: 'The pilot lay down on his tummy on the bottom wing!',
            },
            {
              id: 'hs-camera',
              x: 18,
              y: 60,
              emoji: '📷',
              label: 'The Camera',
              detailAge8:
                'A camera on three legs was set up near the end of the rail. It was ready to catch the moment the Flyer lifted off.',
              detailAge5: 'Click! A camera was ready to take a picture!',
            },
          ],
          vocab: {
            term: 'Pilot',
            pronunciation: 'PIE-lut',
            meaningAge8: 'The person who controls and steers a flying machine.',
            meaningAge5: 'The person who flies the plane!',
          },
          textAge8:
            'It was a cold, windy morning. The brothers set their Flyer on a long wooden rail. Three days before, Wilbur had won a coin toss to try first. The Flyer rose, then dipped into the sand. They fixed it. Now it was Orville’s turn.',
          textAge5:
            'Brrr! It was cold and windy. The airplane sat on a long wooden track, ready to go!',
          funFact: 'Tap the airplane and the camera above to explore!',
        },
        {
          id: 'wb4-s2',
          title: 'Up Into the Air!',
          illustrationId: 'wright-first-flight',
          cameraFocus: 'center-zoom',
          widgetId: 'wright-four-flights',
          textAge8:
            'At 10:35 in the morning, Orville let go of the wire. The Flyer rolled down the rail and lifted into the air! It flew for 12 seconds. It went 120 feet. That is only about as long as three school buses. For the first time, a pilot had flown an airplane with an engine!',
          textAge5:
            'Zoom! Orville flew for 12 seconds. It was the first time a pilot flew an airplane with an engine!',
        },
        {
          id: 'wb4-s3',
          title: 'Four Flights in One Day',
          illustrationId: 'wright-first-flight',
          cameraFocus: 'top',
          textAge8:
            'The brothers took turns. They made four flights that day. Each one went farther. Wilbur flew last. He stayed up for 59 seconds and went 852 feet! Then a strong gust of wind tipped the Flyer over. It was too broken to fly again.',
          textAge5:
            'They flew four times that day! Each flight went farther than the one before.',
        },
        {
          id: 'wb4-s4',
          title: 'A Photo and a Telegram',
          illustrationId: 'wright-first-flight',
          cameraFocus: 'left',
          textAge8:
            'Men from a nearby lifesaving station came to help. One was John T. Daniels. The camera was set up and pointed at the rail. Daniels squeezed the button just in time. His photo shows the first flight. Later the brothers sent a telegram home to their father.',
          textAge5:
            'A helper snapped a picture of the first flight. Then the brothers sent a message home!',
        },
      ],
      questions: [
        {
          id: 'wb4-q1',
          cardId: 'wright-who-flew-first',
          type: 'multiple-choice',
          promptAge8: 'Who flew the very first flight on December 17, 1903?',
          promptAge5: 'Who flew first?',
          hintAge8: 'Wilbur had his try three days before.',
          hintAge5: 'The little brother!',
          options: [
            { id: 'a', labelAge8: 'Katharine Wright', labelAge5: 'Katharine', emoji: '👩‍🏫' },
            { id: 'b', labelAge8: 'Charlie Taylor', labelAge5: 'Charlie', emoji: '🔧' },
            { id: 'c', labelAge8: 'Orville Wright', labelAge5: 'Orville', emoji: '🧑' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Orville flew first. Wilbur had tried on December 14, but the Flyer dipped into the sand.',
          explanationAge5: 'Yes! Orville flew first!',
        },
        {
          id: 'wb4-q2',
          cardId: 'wright-12-seconds',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The first flight lasted about 12 seconds.',
          promptAge5: 'Fact or Fib: The first flight was 12 seconds long.',
          correctBool: true,
          explanationAge8: 'Fact! It lasted 12 seconds and went 120 feet.',
          explanationAge5: 'Fact! Just 12 seconds. Count it out!',
        },
        {
          id: 'wb4-q3',
          cardId: 'wright-longest-flight',
          type: 'multiple-choice',
          promptAge8: 'What was the longest flight that day?',
          promptAge5: 'Which flight was longest?',
          options: [
            { id: 'a', labelAge8: 'Wilbur’s last flight: 852 feet in 59 seconds', labelAge5: 'Wilbur’s last flight', emoji: '🏆' },
            { id: 'b', labelAge8: 'Orville’s first flight: 120 feet in 12 seconds', labelAge5: 'Orville’s first flight', emoji: '1️⃣' },
            { id: 'c', labelAge8: 'A flight across the whole ocean', labelAge5: 'Across the ocean', emoji: '🌊' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Wilbur’s fourth flight of the day went 852 feet in 59 seconds.',
          explanationAge5: 'Yes! Wilbur’s last flight went the farthest!',
        },
        {
          id: 'wb4-q4',
          cardId: 'wright-day4-match',
          type: 'match',
          promptAge8: 'Match each part of the story to what happened!',
          promptAge5: 'Match each thing!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🪙',
              leftAge8: 'Coin toss',
              leftAge5: 'Coin flip',
              rightAge8: 'Picked Wilbur to try first, on December 14',
              rightAge5: 'Wilbur went first',
            },
            {
              id: 'm2',
              leftEmoji: '📷',
              leftAge8: 'John T. Daniels',
              leftAge5: 'Helper John',
              rightAge8: 'Took the famous photo of the first flight',
              rightAge5: 'Took the picture',
            },
            {
              id: 'm3',
              leftEmoji: '📨',
              leftAge8: 'Telegram',
              leftAge5: 'Message',
              rightAge8: 'Told their father about the four flights',
              rightAge5: 'Told Dad the news',
            },
          ],
          explanationAge8: 'First Flight Witness badge earned! Next, see what came after.',
          explanationAge5: 'Wheee! You earned your First Flight Witness badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏜️',
          title: 'Not Quite Kitty Hawk',
          detailAge8:
            'The flights took place at Kill Devil Hills, about 4 miles south of the town of Kitty Hawk. Today it is a national memorial.',
          detailAge5: 'The flights happened at a sandy spot called Kill Devil Hills!',
        },
        {
          emoji: '💨',
          title: 'A Very Windy Day',
          detailAge8:
            'The wind was about 27 miles per hour that morning. That was more wind than the brothers wanted.',
          detailAge5: 'The wind was blowing hard that day. Whoosh!',
        },
        {
          emoji: '📨',
          title: 'Oops in the Telegram',
          detailAge8:
            'The telegram had small mistakes. It spelled Orville’s name wrong. It also said 57 seconds for the longest flight instead of 59.',
          detailAge5: 'The telegram spelled Orville’s name wrong. Oops!',
        },
      ],
    },
    // ================= DAY 5: LEGACY =================
    {
      id: 'wright-day-5',
      dayNumber: 5,
      title: 'What Came After',
      subtitle: 'Flying in circles, showing the world, and trips to the Moon and Mars',
      estimatedMinutes: 9,
      badgeEmoji: '🌍',
      badgeName: 'Sky Pioneer',
      locationLabel: 'Huffman Prairie, Ohio • France • Washington, D.C.',
      yearLabel: '1905 – today',
      slides: [
        {
          id: 'wb5-s1',
          title: 'Flying in Circles',
          illustrationId: 'wright-legacy',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-real-flyer',
              x: 50,
              y: 30,
              emoji: '✈️',
              label: 'The Real 1903 Flyer',
              detailAge8:
                'The real 1903 Flyer hangs in the Smithsonian’s National Air and Space Museum in Washington, D.C.',
              detailAge5: 'The real first airplane hangs in a museum. You can visit it!',
            },
            {
              id: 'hs-mars-copter',
              x: 80,
              y: 62,
              emoji: '🚁',
              label: 'A Helicopter for Mars',
              detailAge8:
                'Ingenuity was a small helicopter that flew on Mars in 2021. It carried a tiny patch of cloth from the Flyer’s wing.',
              detailAge5: 'This little helicopter flew on Mars with a piece of the first airplane!',
            },
          ],
          vocab: {
            term: 'Practical',
            pronunciation: 'PRAK-tih-kul',
            meaningAge8: 'Useful in real life, not just for a short test.',
            meaningAge5: 'Really useful!',
          },
          textAge8:
            'The brothers kept working back home in Ohio. They flew over a cow field called Huffman Prairie. In 1905 they built Flyer III. It could bank, turn, and fly in circles. One day Wilbur flew over 24 miles in 39 minutes! Many call it the first practical airplane.',
          textAge5:
            'The brothers built a new airplane that could fly around and around in circles!',
          funFact: 'Tap the hanging airplane and the little helicopter above to explore!',
        },
        {
          id: 'wb5-s2',
          title: 'Showing the World',
          illustrationId: 'wright-legacy',
          cameraFocus: 'center-zoom',
          widgetId: 'wright-flight-timeline',
          textAge8:
            'For years, few people had seen them fly. That changed in 1908. Wilbur flew in France, and crowds cheered. Orville flew for the U.S. Army in Virginia. Early flying was risky, and Orville was hurt in a crash that year. He got better. In 1909 the Army bought its first airplane from them.',
          textAge5:
            'Crowds came to watch the brothers fly in France and in America. Everyone cheered!',
        },
        {
          id: 'wb5-s3',
          title: 'The Real Flyer in a Museum',
          illustrationId: 'wright-legacy',
          cameraFocus: 'top',
          textAge8:
            'After 1903, the broken Flyer went home to Dayton. Later it was repaired. For many years it was shown in a museum in London. Since 1948 it has been at the Smithsonian in Washington, D.C. You can still go see it today!',
          textAge5:
            'The real first airplane is in a big museum. You can go and see it!',
        },
        {
          id: 'wb5-s4',
          title: 'To the Moon and Mars',
          illustrationId: 'wright-legacy',
          cameraFocus: 'right',
          textAge8:
            'Small bits of the Flyer have gone on big trips! In 1969, Apollo 11 carried a bit of its wood and cloth to the Moon. In 2021, a tiny patch of its wing cloth rode on Ingenuity. Ingenuity was a little helicopter that flew on Mars!',
          textAge5:
            'Tiny pieces of the first airplane went to the Moon and to Mars! What a trip!',
        },
      ],
      questions: [
        {
          id: 'wb5-q1',
          cardId: 'wright-flyer-three',
          type: 'multiple-choice',
          promptAge8: 'What could the 1905 Flyer III do that made it the first practical airplane?',
          promptAge5: 'What could the new 1905 airplane do?',
          options: [
            { id: 'a', labelAge8: 'Fly across the ocean to France', labelAge5: 'Fly over the ocean', emoji: '🌊' },
            { id: 'b', labelAge8: 'Bank, turn, and fly in circles for many minutes', labelAge5: 'Fly in circles', emoji: '🔄' },
            { id: 'c', labelAge8: 'Fly straight up like a rocket', labelAge5: 'Go straight up', emoji: '🚀' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! In 1905 Wilbur flew over 24 miles in 39 minutes, circling over Huffman Prairie.',
          explanationAge5: 'Yes! Around and around in circles!',
        },
        {
          id: 'wb5-q2',
          cardId: 'wright-flyer-on-mars',
          type: 'true-false',
          promptAge8: 'Fact or Fib: A tiny piece of the 1903 Flyer’s wing cloth rode on a helicopter that flew on Mars.',
          promptAge5: 'Fact or Fib: A piece of the first airplane went to Mars.',
          correctBool: true,
          explanationAge8: 'Fact! In 2021 the Ingenuity helicopter carried a patch of Flyer cloth on Mars.',
          explanationAge5: 'Fact! It flew all the way to Mars!',
        },
        {
          id: 'wb5-q3',
          cardId: 'wright-day5-match',
          type: 'match',
          promptAge8: 'Match each place to what happened there!',
          promptAge5: 'Match each place!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🐄',
              leftAge8: 'Huffman Prairie, Ohio',
              leftAge5: 'Cow field',
              rightAge8: 'Flyer III flew in circles in 1905',
              rightAge5: 'Flying in circles',
            },
            {
              id: 'm2',
              leftEmoji: '🇫🇷',
              leftAge8: 'France',
              leftAge5: 'France',
              rightAge8: 'Crowds cheered for Wilbur in 1908',
              rightAge5: 'Cheering crowds',
            },
            {
              id: 'm3',
              leftEmoji: '🏛️',
              leftAge8: 'Washington, D.C.',
              leftAge5: 'Big museum',
              rightAge8: 'The 1903 Flyer has been shown there since 1948',
              rightAge5: 'The first airplane lives here',
            },
          ],
          explanationAge8: 'Great matching! One more puzzle to go.',
          explanationAge5: 'Great job!',
        },
        {
          id: 'wb5-q4',
          cardId: 'wright-timeline-order',
          type: 'order',
          promptAge8: 'Put these Wright brothers events in order, from earliest to latest!',
          promptAge5: 'Put these in order, first to last!',
          hintAge8: 'The flying toy came first, and Mars came last.',
          hintAge5: 'The toy came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1878: A flying toy comes home', labelAge5: 'Dad brings a flying toy', emoji: '🚁' },
            { id: 'o2', labelAge8: '1903: The first airplane flight', labelAge5: 'The first flight', emoji: '✈️' },
            { id: 'o3', labelAge8: '1908: Wilbur flies for crowds in France', labelAge5: 'Crowds cheer in France', emoji: '🇫🇷' },
            { id: 'o4', labelAge8: '2021: A piece of the Flyer goes to Mars', labelAge5: 'A piece goes to Mars', emoji: '🔴' },
          ],
          explanationAge8: 'Sky Pioneer badge earned! You followed the story from a rubber-band toy to Mars.',
          explanationAge5: 'You did it! You earned your Sky Pioneer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🗽',
          title: 'Around the Statue of Liberty',
          detailAge8:
            'In 1909 Wilbur flew around the Statue of Liberty in New York. Many people in the city watched.',
          detailAge5: 'Wilbur flew his airplane around the Statue of Liberty!',
        },
        {
          emoji: '🏆',
          title: 'A Long Flight in France',
          detailAge8:
            'On the last day of 1908, Wilbur flew in France for over 2 hours without landing. He won a prize for it.',
          detailAge5: 'Wilbur flew for more than 2 hours and won a prize!',
        },
        {
          emoji: '🌕',
          title: 'A Moon Souvenir',
          detailAge8:
            'The bits of wood and cloth rode inside the lunar module Eagle when it landed on the Moon. Today they are kept at the Smithsonian.',
          detailAge5: 'Astronauts took a tiny piece of the first airplane to the Moon!',
        },
      ],
    },
  ],
};
