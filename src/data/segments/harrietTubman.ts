import type { HistorySegment } from '../../types/history';

export const harrietTubmanSegment: HistorySegment = {
  id: 'underground-railroad',
  title: 'Harriet Tubman & the Freedom Trail',
  era: '1822 – 1913',
  yearsAgoLabel: 'About 110 to 200 years ago',
  regionLabel: 'Maryland • Pennsylvania • Canada • South Carolina • New York',
  subtitle: 'A Brave Escape, Secret Helpers, the North Star, a Daring River Raid, and a Life of Helping',
  emoji: '🌟',
  themeColor: '#4338ca',
  accentColor: '#fde047',
  gradient: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 50%, #818cf8 100%)',
  heroIllustrationId: 'tubman-north-star',
  descriptionAge8:
    'Meet Harriet Tubman, one of the bravest people in American history. Learn what slavery was and why it was so wrong, follow Harriet on her escape to freedom, see how the secret Underground Railroad worked, join her as a Civil War scout, and visit the home where she kept helping others.',
  descriptionAge5:
    'Meet Harriet Tubman! She was very brave. She walked to freedom by following a bright star, and then went back again and again to help her family and friends be free too.',
  missions: [
    // ================= DAY 1: GROWING UP IN MARYLAND =================
    {
      id: 'tubman-day-1',
      dayNumber: 1,
      title: 'Growing Up in Maryland',
      subtitle: 'A girl named Minty, hard work, and a strong family',
      estimatedMinutes: 9,
      badgeEmoji: '🌾',
      badgeName: 'History Listener',
      locationLabel: 'Dorchester County, Maryland',
      yearLabel: '1822 – 1844',
      slides: [
        {
          id: 'tb1-s1',
          title: 'A Girl Named Minty',
          illustrationId: 'tubman-maryland',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-marsh',
              x: 74,
              y: 66,
              emoji: '🌾',
              label: 'The Marshes',
              detailAge8:
                'Minty grew up near marshes, rivers, and thick woods. Later, she knew these places so well that she could hide in them and find her way at night.',
              detailAge5: 'Minty learned all about the woods and the water near her home!',
            },
            {
              id: 'hs-cabin',
              x: 22,
              y: 54,
              emoji: '🛖',
              label: 'A Small Cabin',
              detailAge8:
                'Enslaved families often lived in small, crowded cabins with dirt floors. They had little food and few clothes.',
              detailAge5: 'Minty’s family lived in a tiny cabin.',
            },
          ],
          vocab: {
            term: 'Slavery',
            pronunciation: 'SLAY-vuh-ree',
            meaningAge8: 'When people are owned by other people and forced to work without pay or freedom. It was legal in many states, and it was very wrong.',
            meaningAge5: 'When people were not free and were forced to work. It was very unfair and wrong.',
          },
          textAge8:
            'Harriet Tubman was born in 1822 in Maryland. Her parents named her Araminta. Her family called her Minty. Minty was born into slavery. That means she was not free. People who called themselves owners forced her family to work, and they did not pay them. Slavery was cruel and wrong.',
          textAge5:
            'Harriet Tubman was born in Maryland. When she was little, people called her Minty. Minty and her family were not free. That was very unfair.',
          funFact: 'Tap the marshes and the cabin above to explore!',
        },
        {
          id: 'tb1-s2',
          title: 'A Family That Loved Each Other',
          illustrationId: 'tubman-maryland',
          cameraFocus: 'left',
          widgetId: 'tubman-life-timeline',
          textAge8:
            'Minty’s parents were Ben and Rit. She had eight brothers and sisters. Enslavers sometimes sold children far away. Three of Minty’s sisters were sold, and the family never saw them again. Once, Rit hid her son Moses so he could not be taken. Her family showed Minty how to be brave.',
          textAge5:
            'Minty’s mom and dad loved their children. Her mom was very brave and once hid her son to keep him safe.',
        },
        {
          id: 'tb1-s3',
          title: 'Hard Work From a Young Age',
          illustrationId: 'tubman-maryland',
          cameraFocus: 'right',
          textAge8:
            'When Minty was only about 6, she was sent to work for other families. She checked muskrat traps in cold water. She worked in fields and cut wood. Her father worked in the forests. He taught her about the woods, the stars, and how to move quietly.',
          textAge5:
            'Minty had to work even when she was little. Her dad taught her all about the woods and the stars!',
        },
        {
          id: 'tb1-s4',
          title: 'Strong and Determined',
          illustrationId: 'tubman-maryland',
          cameraFocus: 'center-zoom',
          textAge8:
            'When Minty was about 13, a man threw a heavy weight at someone else. It hit Minty on the head. She was badly hurt. For the rest of her life, she sometimes fell into a sudden sleep. But she grew strong. In 1844 she married John Tubman and took the name Harriet.',
          textAge5:
            'Minty was badly hurt one day, but she got better and grew strong. When she grew up, she changed her name to Harriet.',
        },
      ],
      questions: [
        {
          id: 'tb1-q1',
          cardId: 'tubman-minty',
          type: 'multiple-choice',
          promptAge8: 'What did Harriet Tubman’s family call her when she was a girl?',
          promptAge5: 'What was Harriet’s nickname when she was little?',
          hintAge8: 'It is short for Araminta.',
          hintAge5: 'It sounds like a yummy mint!',
          options: [
            { id: 'a', labelAge8: 'Minty', labelAge5: 'Minty', emoji: '🌿' },
            { id: 'b', labelAge8: 'Sunny', labelAge5: 'Sunny', emoji: '☀️' },
            { id: 'c', labelAge8: 'Star', labelAge5: 'Star', emoji: '⭐' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Her name was Araminta, and her family called her Minty.',
          explanationAge5: 'Yes! Minty!',
        },
        {
          id: 'tb1-q2',
          cardId: 'tubman-born-maryland',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Harriet Tubman was born in Maryland.',
          promptAge5: 'Fact or Fib: Harriet was born in Maryland.',
          correctBool: true,
          explanationAge8: 'Fact! She was born in 1822 in Dorchester County, on Maryland’s Eastern Shore.',
          explanationAge5: 'Fact! Maryland was her first home.',
        },
        {
          id: 'tb1-q3',
          cardId: 'tubman-father-lessons',
          type: 'multiple-choice',
          promptAge8: 'What did Minty’s father teach her that helped her later?',
          promptAge5: 'What did Minty’s dad teach her?',
          options: [
            { id: 'a', labelAge8: 'How to sail a big ship', labelAge5: 'How to sail', emoji: '⛵' },
            { id: 'b', labelAge8: 'How to read train maps', labelAge5: 'Train maps', emoji: '🗺️' },
            { id: 'c', labelAge8: 'About the woods, the stars, and moving quietly', labelAge5: 'About the woods and stars', emoji: '🌲' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Those lessons helped her find her way to freedom at night.',
          explanationAge5: 'Yes! The woods and the stars!',
        },
        {
          id: 'tb1-q4',
          cardId: 'tubman-day1-match',
          type: 'match',
          promptAge8: 'Match each person to who they were!',
          promptAge5: 'Match each person!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '👧',
              leftAge8: 'Araminta',
              leftAge5: 'Araminta',
              rightAge8: 'Harriet Tubman’s birth name',
              rightAge5: 'Harriet’s first name',
            },
            {
              id: 'm2',
              leftEmoji: '👩',
              leftAge8: 'Rit',
              leftAge5: 'Rit',
              rightAge8: 'Her brave mother',
              rightAge5: 'Her mom',
            },
            {
              id: 'm3',
              leftEmoji: '👨',
              leftAge8: 'Ben',
              leftAge5: 'Ben',
              rightAge8: 'Her father, who knew the woods',
              rightAge5: 'Her dad',
            },
          ],
          explanationAge8: 'History Listener badge earned! Next, follow Harriet on her escape to freedom.',
          explanationAge5: 'Great listening! You earned your History Listener badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📛',
          title: 'Named After Her Mom',
          detailAge8:
            'Harriet’s mother was also named Harriet, though people called her Rit. Many historians think Minty chose the name Harriet to honor her mom.',
          detailAge5: 'Harriet may have picked her new name to match her mom’s name!',
        },
        {
          emoji: '🏞️',
          title: 'A Park for Harriet',
          detailAge8:
            'Today, the land where Harriet grew up is part of the Harriet Tubman Underground Railroad National Historical Park in Maryland. Visitors can see the marshes and fields she knew.',
          detailAge5: 'There is a park in Maryland where Harriet grew up!',
        },
        {
          emoji: '🙏',
          title: 'Strong Faith',
          detailAge8:
            'Harriet had a deep faith in God. She said her faith gave her courage and helped guide her on her dangerous trips.',
          detailAge5: 'Harriet said her faith helped her be brave.',
        },
      ],
    },
    // ================= DAY 2: THE ROAD TO FREEDOM =================
    {
      id: 'tubman-day-2',
      dayNumber: 2,
      title: 'The Road to Freedom',
      subtitle: 'A night escape, the North Star, and a new life in Philadelphia',
      estimatedMinutes: 9,
      badgeEmoji: '⭐',
      badgeName: 'Star Follower',
      locationLabel: 'Maryland to Pennsylvania',
      yearLabel: '1849',
      slides: [
        {
          id: 'tb2-s1',
          title: 'Following the North Star',
          illustrationId: 'tubman-north-star',
          cameraFocus: 'wide',
          simId: 'tubman-north-star-walk',
          hotspots: [
            {
              id: 'hs-north-star',
              x: 62,
              y: 16,
              emoji: '⭐',
              label: 'The North Star',
              detailAge8:
                'The North Star stays in almost the same spot in the sky all night. Walking toward it means walking north.',
              detailAge5: 'This bright star always points north!',
            },
            {
              id: 'hs-dipper',
              x: 45,
              y: 33,
              emoji: '🥄',
              label: 'The Big Dipper',
              detailAge8:
                'The Big Dipper looks like a giant spoon. The two stars at the end of its cup point straight to the North Star.',
              detailAge5: 'These stars make a big spoon shape. It points to the North Star!',
            },
          ],
          vocab: {
            term: 'Freedom',
            pronunciation: 'FREE-dum',
            meaningAge8: 'Being able to make your own choices about your life, your work, and your family.',
            meaningAge5: 'Being able to choose for yourself!',
          },
          textAge8:
            'In 1849, Harriet learned she might be sold far away. She decided to escape. She would rather be free or die trying. She set out at night and walked north. In the dark, she followed the North Star. It was about 90 miles to Pennsylvania, a free state.',
          textAge5:
            'One night, Harriet ran away to be free. She walked and walked in the dark. A bright star in the sky showed her the way north!',
          funFact: 'Tap the North Star and the Big Dipper above to explore!',
        },
        {
          id: 'tb2-s2',
          title: 'Moving by Night',
          illustrationId: 'tubman-north-star',
          cameraFocus: 'bottom',
          widgetId: 'tubman-night-guides',
          textAge8:
            'Harriet walked at night and hid during the day. She waded through streams and hid in marshes and woods. Kind helpers along the way gave her food and a safe place to rest. She had to be very quiet and very careful.',
          textAge5:
            'Harriet walked at night and hid during the day. Kind helpers gave her food and a safe place to sleep.',
        },
        {
          id: 'tb2-s3',
          title: 'Free at Last',
          illustrationId: 'tubman-north-star',
          cameraFocus: 'right',
          textAge8:
            'At last, Harriet crossed into Pennsylvania. She later said that when she knew she was free, she looked at her hands to see if she was the same person. The sun came like gold through the trees. She felt like she was in heaven.',
          textAge5:
            'At last, Harriet was free! The sun shone like gold through the trees. She was so happy!',
        },
        {
          id: 'tb2-s4',
          title: 'A Promise to Her Family',
          illustrationId: 'tubman-north-star',
          cameraFocus: 'left',
          textAge8:
            'Harriet found work in Philadelphia. She cooked and cleaned and saved her money. But she missed her family. They were still not free. Harriet made up her mind. She would go back and help them escape too, even though it was very dangerous.',
          textAge5:
            'Harriet was free, but she missed her family. She decided to go back and help them be free too!',
        },
      ],
      questions: [
        {
          id: 'tb2-q1',
          cardId: 'tubman-north-star',
          type: 'multiple-choice',
          promptAge8: 'What did Harriet follow at night to walk north?',
          promptAge5: 'What showed Harriet the way at night?',
          hintAge8: 'Look up in the night sky!',
          hintAge5: 'Twinkle, twinkle!',
          options: [
            { id: 'a', labelAge8: 'The North Star', labelAge5: 'A bright star', emoji: '⭐' },
            { id: 'b', labelAge8: 'A train track', labelAge5: 'A train track', emoji: '🛤️' },
            { id: 'c', labelAge8: 'A paper map from a store', labelAge5: 'A paper map', emoji: '🗺️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Walking toward the North Star means walking north, toward freedom.',
          explanationAge5: 'Yes! The North Star!',
        },
        {
          id: 'tb2-q2',
          cardId: 'tubman-escape-year',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Harriet escaped in 1849 and walked about 90 miles to Pennsylvania.',
          promptAge5: 'Fact or Fib: Harriet walked a long way to be free.',
          correctBool: true,
          explanationAge8: 'Fact! Pennsylvania was a free state, where slavery was not allowed.',
          explanationAge5: 'Fact! She walked and walked!',
        },
        {
          id: 'tb2-q3',
          cardId: 'tubman-why-return',
          type: 'multiple-choice',
          promptAge8: 'Once she was free, why did Harriet decide to go back to Maryland?',
          promptAge5: 'Why did Harriet go back?',
          options: [
            { id: 'a', labelAge8: 'To get her old shoes', labelAge5: 'To get her shoes', emoji: '👟' },
            { id: 'b', labelAge8: 'To help her family and friends escape too', labelAge5: 'To help her family be free', emoji: '❤️' },
            { id: 'c', labelAge8: 'To go on a vacation', labelAge5: 'For a vacation', emoji: '🏖️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Harriet risked her own freedom again and again to bring her loved ones out.',
          explanationAge5: 'Yes! She loved her family!',
        },
        {
          id: 'tb2-q4',
          cardId: 'tubman-day2-order',
          type: 'order',
          promptAge8: 'Put Harriet’s escape in order!',
          promptAge5: 'Put Harriet’s trip in order!',
          hintAge8: 'She left at night and ended up working in a city.',
          hintAge5: 'She left at night first!',
          orderItems: [
            { id: 'o1', labelAge8: 'She sets out at night from Maryland', labelAge5: 'She leaves at night', emoji: '🌙' },
            { id: 'o2', labelAge8: 'She follows the North Star for about 90 miles', labelAge5: 'She follows the star', emoji: '⭐' },
            { id: 'o3', labelAge8: 'She crosses into free Pennsylvania', labelAge5: 'She is free!', emoji: '🌅' },
            { id: 'o4', labelAge8: 'She works and saves money in Philadelphia', labelAge5: 'She works in a city', emoji: '🏙️' },
          ],
          explanationAge8: 'Star Follower badge earned! Next, learn about the secret Underground Railroad.',
          explanationAge5: 'Shine on! You earned your Star Follower badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '💵',
          title: 'A Reward Notice',
          detailAge8:
            'After Minty and two of her brothers left, an enslaver printed a notice offering $100 each to catch them. Stories about a giant $40,000 reward are not true.',
          detailAge5: 'People put up signs to try to catch Harriet, but she was too smart!',
        },
        {
          emoji: '🌲',
          title: 'Reading Nature',
          detailAge8:
            'On cloudy nights, Harriet used other clues, like rivers and landmarks she knew, to find her way. She knew the land very well.',
          detailAge5: 'On cloudy nights, Harriet used rivers and trees to find her way!',
        },
        {
          emoji: '🔔',
          title: 'A Free State',
          detailAge8:
            'Pennsylvania had passed a law in 1780 to slowly end slavery there. By 1849, it was a free state that many freedom seekers tried to reach.',
          detailAge5: 'In Pennsylvania, slavery was not allowed.',
        },
      ],
    },
    // ================= DAY 3: CONDUCTOR ON THE UNDERGROUND RAILROAD =================
    {
      id: 'tubman-day-3',
      dayNumber: 3,
      title: 'Conductor on the Underground Railroad',
      subtitle: 'Secret helpers, safe houses, songs, and about 13 trips',
      estimatedMinutes: 9,
      badgeEmoji: '🏮',
      badgeName: 'Freedom Conductor',
      locationLabel: 'Maryland to Pennsylvania and Canada',
      yearLabel: '1850 – 1860',
      slides: [
        {
          id: 'tb3-s1',
          title: 'A Railroad With No Trains',
          illustrationId: 'tubman-safe-house',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-lantern',
              x: 34,
              y: 44,
              emoji: '🏮',
              label: 'A Lantern in the Window',
              detailAge8:
                'Helpers had secret ways to show a home was safe. Harriet also used special knocks, letters, and messages from people she trusted.',
              detailAge5: 'Helpers had secret signals to say, “It is safe here!”',
            },
            {
              id: 'hs-wagon',
              x: 76,
              y: 70,
              emoji: '🐴',
              label: 'A Wagon in the Dark',
              detailAge8:
                'Freedom seekers walked, rode in wagons, crossed rivers by boat, and sometimes even rode real trains in disguise.',
              detailAge5: 'Sometimes people hid in wagons to travel safely!',
            },
          ],
          vocab: {
            term: 'Underground Railroad',
            pronunciation: 'UN-der-grownd RAYL-rohd',
            meaningAge8: 'A secret network of people who helped freedom seekers escape slavery. It was not under the ground, and it was not a real railroad.',
            meaningAge5: 'A secret group of helpers. It was not really a train!',
          },
          textAge8:
            'Harriet joined the Underground Railroad. It was not a real railroad, and it was not under the ground. It was a secret network of people who helped freedom seekers. They used train words as a code. Guides were called conductors. Safe houses were called stations.',
          textAge5:
            'Harriet joined a secret group of helpers. They used train words as a code. Harriet was a conductor!',
          funFact: 'Tap the lantern and the wagon above to explore!',
        },
        {
          id: 'tb3-s2',
          title: 'Secret Code Words',
          illustrationId: 'tubman-safe-house',
          cameraFocus: 'center-zoom',
          widgetId: 'tubman-railroad-words',
          textAge8:
            'Using code words kept the work secret. People escaping were called passengers. People who gave money or food were called stockholders. Black and white people, free and formerly enslaved, worked together on the Underground Railroad.',
          textAge5:
            'People who were escaping were called passengers. Lots of different people helped!',
        },
        {
          id: 'tb3-s3',
          title: 'About 13 Trips',
          illustrationId: 'tubman-safe-house',
          cameraFocus: 'left',
          textAge8:
            'Over about ten years, Harriet made about 13 trips back to Maryland. She led about 70 people to freedom. Most were family and friends. She told about 70 more how to get away on their own. People began to call her Moses. In the Bible, Moses led his people to freedom.',
          textAge5:
            'Harriet went back about 13 times! She helped about 70 people be free. People called her Moses.',
        },
        {
          id: 'tb3-s4',
          title: 'Songs and Smart Tricks',
          illustrationId: 'tubman-safe-house',
          cameraFocus: 'right',
          textAge8:
            'Harriet often traveled in winter, when nights were long. She wore disguises. She sang songs like “Go Down Moses” to send signals. Singing it fast or slow told people if it was safe. She later said, I never ran my train off the track, and I never lost a passenger.',
          textAge5:
            'Harriet sang songs as secret signals. She was very smart, and she never lost a single passenger!',
        },
      ],
      questions: [
        {
          id: 'tb3-q1',
          cardId: 'tubman-ugrr-meaning',
          type: 'multiple-choice',
          promptAge8: 'What was the Underground Railroad?',
          promptAge5: 'What was the Underground Railroad?',
          hintAge8: 'It had conductors, but no engines.',
          hintAge5: 'It was a group of helpers!',
          options: [
            { id: 'a', labelAge8: 'A train that ran in tunnels', labelAge5: 'A train in a tunnel', emoji: '🚇' },
            { id: 'b', labelAge8: 'A secret network of people who helped freedom seekers', labelAge5: 'Secret helpers', emoji: '🤝' },
            { id: 'c', labelAge8: 'A road made of iron', labelAge5: 'An iron road', emoji: '🛣️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! It was a secret network of helpers, not a real railroad.',
          explanationAge5: 'Yes! Secret helpers!',
        },
        {
          id: 'tb3-q2',
          cardId: 'tubman-never-lost',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Harriet said she never lost a passenger.',
          promptAge5: 'Fact or Fib: Harriet never lost anyone she was guiding.',
          correctBool: true,
          explanationAge8: 'Fact! She said, I never ran my train off the track, and I never lost a passenger.',
          explanationAge5: 'Fact! She kept everyone safe!',
        },
        {
          id: 'tb3-q3',
          cardId: 'tubman-moses',
          type: 'multiple-choice',
          promptAge8: 'What nickname did people give Harriet because she led people to freedom?',
          promptAge5: 'What did people call Harriet?',
          options: [
            { id: 'a', labelAge8: 'Captain', labelAge5: 'Captain', emoji: '🧢' },
            { id: 'b', labelAge8: 'Lucky', labelAge5: 'Lucky', emoji: '🍀' },
            { id: 'c', labelAge8: 'Moses', labelAge5: 'Moses', emoji: '📖' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! She was called Moses, after the Bible hero who led his people out of slavery.',
          explanationAge5: 'Yes! Moses!',
        },
        {
          id: 'tb3-q4',
          cardId: 'tubman-day3-match',
          type: 'match',
          promptAge8: 'Match each secret code word to what it meant!',
          promptAge5: 'Match the code words!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🧭',
              leftAge8: 'Conductor',
              leftAge5: 'Conductor',
              rightAge8: 'A guide who led people to freedom',
              rightAge5: 'A guide',
            },
            {
              id: 'm2',
              leftEmoji: '🏠',
              leftAge8: 'Station',
              leftAge5: 'Station',
              rightAge8: 'A safe house to rest and hide',
              rightAge5: 'A safe house',
            },
            {
              id: 'm3',
              leftEmoji: '🧳',
              leftAge8: 'Passenger',
              leftAge5: 'Passenger',
              rightAge8: 'A person escaping slavery',
              rightAge5: 'A person escaping',
            },
          ],
          explanationAge8: 'Freedom Conductor badge earned! Next, join Harriet during the Civil War.',
          explanationAge5: 'All aboard! You earned your Freedom Conductor badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🍁',
          title: 'All the Way to Canada',
          detailAge8:
            'A law passed in 1850 let slave catchers chase freedom seekers even in free states. So Harriet guided many people all the way to St. Catharines, in Canada, where they were safe.',
          detailAge5: 'Harriet led people all the way to Canada, where they were safe!',
        },
        {
          emoji: '👵',
          title: 'Rescuing Her Parents',
          detailAge8:
            'In 1857, Harriet helped her elderly parents, Ben and Rit, escape. Later, they all lived together in New York.',
          detailAge5: 'Harriet helped her mom and dad escape too!',
        },
        {
          emoji: '🧵',
          title: 'Quilt Codes Are a Myth',
          detailAge8:
            'Some people say quilts with secret patterns gave directions. Historians say there is no proof of that. Harriet used stars, trusted friends, letters, and her own smart thinking.',
          detailAge5: 'Harriet used stars and smart friends to find the way.',
        },
      ],
    },
    // ================= DAY 4: SCOUT AND SPY =================
    {
      id: 'tubman-day-4',
      dayNumber: 4,
      title: 'Civil War Scout',
      subtitle: 'A nurse, a scout, a spy, and a daring river raid',
      estimatedMinutes: 9,
      badgeEmoji: '🔭',
      badgeName: 'Brave Scout',
      locationLabel: 'South Carolina',
      yearLabel: '1861 – 1865',
      slides: [
        {
          id: 'tb4-s1',
          title: 'War Between the States',
          illustrationId: 'tubman-civil-war',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-gunboat',
              x: 60,
              y: 50,
              emoji: '🚢',
              label: 'Union Steamboats',
              detailAge8:
                'Steamboats carried Union soldiers up the river. Harriet knew where the hidden explosive mines were, so the boats could get past safely.',
              detailAge5: 'Big steamboats chugged up the river!',
            },
            {
              id: 'hs-rice',
              x: 20,
              y: 72,
              emoji: '🌾',
              label: 'Rice Fields',
              detailAge8:
                'Enslaved people worked in hot, wet rice fields along the Combahee River. When they saw the boats, many ran toward them.',
              detailAge5: 'People working in the rice fields ran to the boats to be free!',
            },
          ],
          vocab: {
            term: 'Scout',
            pronunciation: 'SKOWT',
            meaningAge8: 'Someone sent ahead to quietly gather information about a place or about an enemy.',
            meaningAge5: 'Someone who sneaks ahead to look around and report back!',
          },
          textAge8:
            'In 1861, the Civil War began. The Northern states, called the Union, fought the Southern states. Slavery was at the heart of the war. Harriet wanted to help the Union. She went to South Carolina. She worked as a nurse and a cook. She also worked as a scout and a spy.',
          textAge5:
            'A big war started in America. Harriet helped the Northern side. She was a nurse, a cook, and even a spy!',
          funFact: 'Tap the steamboat and the rice fields above to explore!',
        },
        {
          id: 'tb4-s2',
          title: 'The Combahee River Raid',
          illustrationId: 'tubman-civil-war',
          cameraFocus: 'center-zoom',
          widgetId: 'tubman-combahee-raid',
          textAge8:
            'In June 1863, Harriet helped lead a raid up the Combahee River in South Carolina. Union steamboats moved up the river at night. Harriet’s scouts had found the safe path. More than 700 enslaved people ran to the boats and became free!',
          textAge5:
            'Harriet helped lead boats up a river. More than 700 people jumped on the boats and became free!',
        },
        {
          id: 'tb4-s3',
          title: 'A First for an American Woman',
          illustrationId: 'tubman-civil-war',
          cameraFocus: 'right',
          textAge8:
            'Harriet was one of the first women in American history to help lead an armed raid in a war. Many of the people freed that night joined the Union army. Newspapers wrote about her bravery.',
          textAge5:
            'Harriet was one of the first women to help lead soldiers in an American war!',
        },
        {
          id: 'tb4-s4',
          title: 'Freedom for All',
          illustrationId: 'tubman-civil-war',
          cameraFocus: 'left',
          textAge8:
            'The Union won the war in 1865. That same year, the 13th Amendment ended slavery in the whole United States. About four million people who had been enslaved were now free. Harriet had worked toward that day for most of her life.',
          textAge5:
            'The war ended, and slavery ended too! Millions of people were free at last!',
        },
      ],
      questions: [
        {
          id: 'tb4-q1',
          cardId: 'tubman-civil-war-jobs',
          type: 'multiple-choice',
          promptAge8: 'Which job did Harriet NOT do during the Civil War?',
          promptAge5: 'What job did Harriet do in the war?',
          hintAge8: 'She helped as a nurse, a cook, a scout, and a spy.',
          hintAge5: 'She took care of hurt soldiers!',
          options: [
            { id: 'a', labelAge8: 'Nurse', labelAge5: 'Nurse', emoji: '🩹' },
            { id: 'b', labelAge8: 'Spy', labelAge5: 'Spy', emoji: '🔭' },
            { id: 'c', labelAge8: 'Airplane pilot', labelAge5: 'Pilot', emoji: '✈️' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Airplanes had not been invented yet. Harriet was a nurse, cook, scout, and spy.',
          explanationAge5: 'Airplanes were not invented yet! Harriet was a nurse and a spy.',
        },
        {
          id: 'tb4-q2',
          cardId: 'tubman-combahee-700',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Combahee River Raid freed more than 700 people.',
          promptAge5: 'Fact or Fib: Harriet’s river raid helped hundreds of people be free.',
          correctBool: true,
          explanationAge8: 'Fact! More than 700 people reached the boats and freedom in one night.',
          explanationAge5: 'Fact! Hundreds and hundreds of people!',
        },
        {
          id: 'tb4-q3',
          cardId: 'tubman-13th-amendment',
          type: 'multiple-choice',
          promptAge8: 'What did the 13th Amendment do in 1865?',
          promptAge5: 'What happened when the war ended?',
          options: [
            { id: 'a', labelAge8: 'It ended slavery in the United States', labelAge5: 'Slavery ended', emoji: '🕊️' },
            { id: 'b', labelAge8: 'It made a new flag', labelAge5: 'A new flag', emoji: '🏳️' },
            { id: 'c', labelAge8: 'It built a railroad', labelAge5: 'A railroad', emoji: '🚂' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The 13th Amendment to the Constitution ended slavery in the whole country.',
          explanationAge5: 'Yes! Everyone was free!',
        },
        {
          id: 'tb4-q4',
          cardId: 'tubman-day4-order',
          type: 'order',
          promptAge8: 'Put these events in order, from earliest to latest!',
          promptAge5: 'Put these in order!',
          hintAge8: 'Her escape came first. The end of slavery came last.',
          hintAge5: 'Her escape came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1849: Harriet escapes to freedom', labelAge5: 'Harriet escapes', emoji: '⭐' },
            { id: 'o2', labelAge8: '1861: The Civil War begins', labelAge5: 'The war starts', emoji: '⚔️' },
            { id: 'o3', labelAge8: '1863: The Combahee River Raid', labelAge5: 'The river raid', emoji: '🚢' },
            { id: 'o4', labelAge8: '1865: Slavery ends in the United States', labelAge5: 'Slavery ends', emoji: '🕊️' },
          ],
          explanationAge8: 'Brave Scout badge earned! Next, visit Harriet’s home and see how she kept helping.',
          explanationAge5: 'So brave! You earned your Brave Scout badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🌿',
          title: 'A Healer With Plants',
          detailAge8:
            'Harriet knew how to make medicines from roots and plants. As a nurse, she cared for sick and hurt soldiers.',
          detailAge5: 'Harriet made medicine from plants to help sick soldiers!',
        },
        {
          emoji: '🗺️',
          title: 'A Spy Network',
          detailAge8:
            'Harriet led a small team of scouts who knew the rivers and land. They found out where enemy soldiers and river mines were.',
          detailAge5: 'Harriet led a team of spies who knew the rivers well!',
        },
        {
          emoji: '🌉',
          title: 'A Bridge in Her Honor',
          detailAge8:
            'Today, a bridge over the Combahee River in South Carolina is named the Harriet Tubman Bridge, near where the raid happened.',
          detailAge5: 'A bridge is named after Harriet near the river!',
        },
      ],
    },
    // ================= DAY 5: A LIFE OF HELPING =================
    {
      id: 'tubman-day-5',
      dayNumber: 5,
      title: 'A Life of Helping',
      subtitle: 'A home in Auburn, caring for others, and the right to vote',
      estimatedMinutes: 9,
      badgeEmoji: '🏡',
      badgeName: 'Hero Honor Roll',
      locationLabel: 'Auburn, New York',
      yearLabel: '1859 – 1913',
      slides: [
        {
          id: 'tb5-s1',
          title: 'Home in Auburn',
          illustrationId: 'tubman-auburn',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-home',
              x: 40,
              y: 46,
              emoji: '🏡',
              label: 'Harriet’s Home',
              detailAge8:
                'In 1859, Harriet bought a home in Auburn from a friend, William Seward. She lived there for the rest of her life.',
              detailAge5: 'This was Harriet’s home in New York!',
            },
            {
              id: 'hs-garden',
              x: 78,
              y: 74,
              emoji: '🥕',
              label: 'The Farm',
              detailAge8:
                'Harriet raised pigs and chickens and grew apples and vegetables. She often shared her food with people in need.',
              detailAge5: 'Harriet grew food and shared it with others!',
            },
          ],
          vocab: {
            term: 'Suffrage',
            pronunciation: 'SUF-rij',
            meaningAge8: 'The right to vote in elections. Women in the United States won this right in 1920.',
            meaningAge5: 'The right to vote!',
          },
          textAge8:
            'After the war, Harriet lived in Auburn, New York. Her home was always full. She cared for her parents and many others who needed help. She did not have much money, but she gave away almost everything she had.',
          textAge5:
            'Harriet lived in a house in New York. She took care of lots of people who needed help!',
          funFact: 'Tap the house and the garden above to explore!',
        },
        {
          id: 'tb5-s2',
          title: 'Speaking Up for Votes',
          illustrationId: 'tubman-auburn',
          cameraFocus: 'left',
          widgetId: 'tubman-honors',
          textAge8:
            'Harriet believed women should be able to vote. She spoke at meetings about women’s suffrage. She told people about her brave trips. She showed that women could be strong leaders.',
          textAge5:
            'Harriet said women should be allowed to vote. She gave speeches to tell people!',
        },
        {
          id: 'tb5-s3',
          title: 'A Home for the Elderly',
          illustrationId: 'tubman-auburn',
          cameraFocus: 'right',
          textAge8:
            'Harriet wanted older people with no money to have a safe place to live. She worked for years to start a home for them. The Harriet Tubman Home for the Aged opened next to her land. She lived there near the end of her life.',
          textAge5:
            'Harriet started a home where older people could live safely.',
        },
        {
          id: 'tb5-s4',
          title: 'Remembering a Hero',
          illustrationId: 'tubman-auburn',
          cameraFocus: 'center-zoom',
          textAge8:
            'Harriet Tubman died on March 10, 1913. She was about 90 years old. Today, schools, parks, and ships are named for her. Two national parks tell her story. She is remembered as one of America’s greatest heroes.',
          textAge5:
            'Today, parks and schools are named after Harriet. She is a true American hero!',
        },
      ],
      questions: [
        {
          id: 'tb5-q1',
          cardId: 'tubman-auburn',
          type: 'multiple-choice',
          promptAge8: 'In which state was Harriet’s home in Auburn?',
          promptAge5: 'Where was Harriet’s home when she was older?',
          hintAge8: 'It is the same state as a very big city.',
          hintAge5: 'New…!',
          options: [
            { id: 'a', labelAge8: 'Texas', labelAge5: 'Texas', emoji: '🤠' },
            { id: 'b', labelAge8: 'New York', labelAge5: 'New York', emoji: '🗽' },
            { id: 'c', labelAge8: 'Florida', labelAge5: 'Florida', emoji: '🌴' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Harriet lived in Auburn, New York, for the rest of her life.',
          explanationAge5: 'Yes! New York!',
        },
        {
          id: 'tb5-q2',
          cardId: 'tubman-suffrage',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Harriet spoke up for women’s right to vote.',
          promptAge5: 'Fact or Fib: Harriet said women should be able to vote.',
          correctBool: true,
          explanationAge8: 'Fact! She supported women’s suffrage and spoke at meetings.',
          explanationAge5: 'Fact! She spoke up for women!',
        },
        {
          id: 'tb5-q3',
          cardId: 'tubman-home-aged',
          type: 'multiple-choice',
          promptAge8: 'What did Harriet start in Auburn to help others?',
          promptAge5: 'What did Harriet start?',
          options: [
            { id: 'a', labelAge8: 'A candy shop', labelAge5: 'A candy shop', emoji: '🍬' },
            { id: 'b', labelAge8: 'A train company', labelAge5: 'A train company', emoji: '🚂' },
            { id: 'c', labelAge8: 'A home for older people who needed care', labelAge5: 'A home for older people', emoji: '🏡' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! The Harriet Tubman Home for the Aged cared for elderly people.',
          explanationAge5: 'Yes! A safe home for grandmas and grandpas!',
        },
        {
          id: 'tb5-q4',
          cardId: 'tubman-day5-match',
          type: 'match',
          promptAge8: 'Match each word to Harriet’s story!',
          promptAge5: 'Match each word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🗳️',
              leftAge8: 'Suffrage',
              leftAge5: 'Suffrage',
              rightAge8: 'The right to vote',
              rightAge5: 'Voting',
            },
            {
              id: 'm2',
              leftEmoji: '🔭',
              leftAge8: 'Scout',
              leftAge5: 'Scout',
              rightAge8: 'Someone who gathers information ahead of others',
              rightAge5: 'Looks ahead',
            },
            {
              id: 'm3',
              leftEmoji: '🕊️',
              leftAge8: 'Freedom',
              leftAge5: 'Freedom',
              rightAge8: 'Making your own choices about your life',
              rightAge5: 'Choosing for yourself',
            },
          ],
          explanationAge8: 'Hero Honor Roll badge earned! You followed Harriet from Maryland to freedom and beyond.',
          explanationAge5: 'You did it! You earned your Hero Honor Roll badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🎖️',
          title: 'Buried With Honors',
          detailAge8:
            'When Harriet died, she was buried with military honors in Fort Hill Cemetery in Auburn, because of her service in the Civil War.',
          detailAge5: 'Soldiers honored Harriet for helping in the war.',
        },
        {
          emoji: '✉️',
          title: 'On a Postage Stamp',
          detailAge8:
            'In 1978, Harriet Tubman became the first African American woman shown on a United States postage stamp.',
          detailAge5: 'Harriet’s picture was put on a stamp!',
        },
        {
          emoji: '🤝',
          title: 'Famous Friends',
          detailAge8:
            'Harriet was friends with Frederick Douglass, a famous speaker and writer who had also escaped slavery. They both worked to end slavery.',
          detailAge5: 'Harriet had a famous friend named Frederick Douglass.',
        },
      ],
    },
  ],
};
