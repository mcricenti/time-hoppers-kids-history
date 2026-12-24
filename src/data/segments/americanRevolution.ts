import type { HistorySegment } from '../../types/history';

export const americanRevolutionSegment: HistorySegment = {
  id: 'american-revolution',
  title: 'The American Revolution',
  era: '1765 – 1783',
  yearsAgoLabel: 'About 240 to 260 years ago',
  regionLabel: 'Boston • Lexington & Concord • Philadelphia • The Delaware River • Yorktown',
  subtitle: 'Taxes and Tea, a Midnight Ride, the Declaration of Independence, and George Washington',
  emoji: '🔔',
  themeColor: '#1d4ed8',
  accentColor: '#dc2626',
  gradient: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #f87171 100%)',
  heroIllustrationId: 'rev-declaration',
  descriptionAge8:
    'Travel back to the 13 colonies, when Britain’s king ruled America. See why colonists got angry about taxes, sneak onto the ships at the Boston Tea Party, ride with Paul Revere, watch the Declaration of Independence get signed, and cross an icy river with George Washington.',
  descriptionAge5:
    'Long ago, a king far away ruled America. The people wanted to make their own rules. Come see a tea party in the water, a midnight horse ride, and brave George Washington!',
  missions: [
    // ================= DAY 1: THIRTEEN COLONIES =================
    {
      id: 'rev-day-1',
      dayNumber: 1,
      title: 'Thirteen Colonies and a King',
      subtitle: 'Who ruled America, and why people got upset about taxes',
      estimatedMinutes: 9,
      badgeEmoji: '👑',
      badgeName: 'Colony Explorer',
      locationLabel: 'The 13 Colonies, along the Atlantic coast',
      yearLabel: '1765 – 1770',
      slides: [
        {
          id: 'rv1-s1',
          title: 'Thirteen Colonies',
          illustrationId: 'rev-colonies',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-ships',
              x: 73,
              y: 58,
              emoji: '⛵',
              label: 'Ships From Britain',
              detailAge8:
                'Ships sailed for about two months across the Atlantic Ocean to bring goods, letters, and news from Britain.',
              detailAge5: 'Big ships sailed across the ocean from Britain.',
            },
            {
              id: 'hs-town',
              x: 26,
              y: 52,
              emoji: '🏘️',
              label: 'A Busy Town',
              detailAge8:
                'Towns like Boston had brick houses, churches with tall steeples, shops, and docks full of ships.',
              detailAge5: 'Boston had houses, shops, and a busy harbor!',
            },
          ],
          vocab: {
            term: 'Colony',
            pronunciation: 'KOL-uh-nee',
            meaningAge8: 'A place that is ruled by a country far away.',
            meaningAge5: 'A place ruled by a faraway country.',
          },
          textAge8:
            'About 260 years ago, there was no United States yet. Along the east coast of America were 13 colonies. Britain ruled them, and its king was George III. He lived far away, across the ocean. Many colonists still felt British. But that was about to change.',
          textAge5:
            'Long ago, America was split into 13 colonies. A king named George ruled them from far away across the ocean.',
          funFact: 'Tap the ships and the town above to explore!',
        },
        {
          id: 'rv1-s2',
          title: 'Who Lived in the Colonies?',
          illustrationId: 'rev-colonies',
          cameraFocus: 'left',
          widgetId: 'rev-thirteen-colonies',
          textAge8:
            'All kinds of people lived in the colonies. There were farmers, sailors, shop owners, and printers. Native American nations had lived on the land for thousands of years. Many Black people were enslaved and forced to work without pay. That was wrong, and it was part of colony life.',
          textAge5:
            'Farmers, sailors, and shop owners lived in the colonies. Native Americans had lived there for a very long time. Some people were not free, and that was very unfair.',
        },
        {
          id: 'rv1-s3',
          title: 'A Tax on Paper',
          illustrationId: 'rev-colonies',
          cameraFocus: 'right',
          vocab: {
            term: 'Tax',
            pronunciation: 'TAKS',
            meaningAge8: 'Money people must pay to the government.',
            meaningAge5: 'Money you have to pay to the rulers.',
          },
          textAge8:
            'Britain had spent a lot of money on a war. So in 1765, it made a new tax called the Stamp Act. Colonists had to pay for a stamp on papers, like newspapers and even playing cards. Many colonists were very angry. They held protests, and Britain ended the tax the next year.',
          textAge5:
            'The king wanted more money. He made people pay extra for paper, newspapers, and even cards! People were very mad.',
          funFact: 'The Stamp Act even put a tax on dice!',
        },
        {
          id: 'rv1-s4',
          title: 'No Say, No Pay!',
          illustrationId: 'rev-colonies',
          cameraFocus: 'center-zoom',
          textAge8:
            'Colonists could not vote for anyone in Britain’s lawmaking group, called Parliament. So they said, “No taxation without representation!” That means you should not have to pay taxes if you get no say. Britain kept making new taxes anyway. The colonists grew more and more upset.',
          textAge5:
            'The colonists said, “If we don’t get a vote, we won’t pay!” But the king kept making new taxes.',
        },
      ],
      questions: [
        {
          id: 'rv1-q1',
          cardId: 'rev-thirteen',
          type: 'multiple-choice',
          promptAge8: 'How many colonies did Britain have along the east coast of America?',
          promptAge5: 'How many colonies were there?',
          hintAge8: 'It is one more than a dozen.',
          hintAge5: 'It is more than 10!',
          options: [
            { id: 'a', labelAge8: '5', labelAge5: '5', emoji: '🖐️' },
            { id: 'b', labelAge8: '13', labelAge5: '13', emoji: '🔢' },
            { id: 'c', labelAge8: '50', labelAge5: '50', emoji: '⭐' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! There were 13 colonies. That is why the first American flag had 13 stripes.',
          explanationAge5: 'Yes! 13 colonies!',
        },
        {
          id: 'rv1-q2',
          cardId: 'rev-king-george',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The king who ruled the colonies was King George III of Britain.',
          promptAge5: 'Fact or Fib: A king named George ruled the colonies.',
          correctBool: true,
          explanationAge8: 'Fact! King George III ruled Britain and its colonies from far across the ocean.',
          explanationAge5: 'Fact! King George was the king.',
        },
        {
          id: 'rv1-q3',
          cardId: 'rev-stamp-act',
          type: 'multiple-choice',
          promptAge8: 'What did the Stamp Act put a tax on?',
          promptAge5: 'What did people have to pay extra for?',
          options: [
            { id: 'a', labelAge8: 'Papers, like newspapers and playing cards', labelAge5: 'Paper and cards', emoji: '📰' },
            { id: 'b', labelAge8: 'Horses and cows', labelAge5: 'Horses', emoji: '🐴' },
            { id: 'c', labelAge8: 'Ice cream', labelAge5: 'Ice cream', emoji: '🍦' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! The Stamp Act of 1765 taxed printed papers. Colonists were so angry that it ended the next year.',
          explanationAge5: 'Yes! Paper and cards!',
        },
        {
          id: 'rv1-q4',
          cardId: 'rev-day1-match',
          type: 'match',
          promptAge8: 'Match each word to what it means!',
          promptAge5: 'Match each word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🗺️',
              leftAge8: 'Colony',
              leftAge5: 'Colony',
              rightAge8: 'A place ruled by a faraway country',
              rightAge5: 'A place ruled from far away',
            },
            {
              id: 'm2',
              leftEmoji: '💰',
              leftAge8: 'Tax',
              leftAge5: 'Tax',
              rightAge8: 'Money people must pay the government',
              rightAge5: 'Money you must pay',
            },
            {
              id: 'm3',
              leftEmoji: '👑',
              leftAge8: 'George III',
              leftAge5: 'George III',
              rightAge8: 'The king of Britain',
              rightAge5: 'The king',
            },
          ],
          explanationAge8: 'Colony Explorer badge earned! Next, sneak onto the ships for the Boston Tea Party.',
          explanationAge5: 'Great job! You earned your Colony Explorer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏳️',
          title: 'Thirteen Stripes',
          detailAge8:
            'The U.S. flag still has 13 red and white stripes, one for each of the first 13 colonies. The stars stand for the states.',
          detailAge5: 'The flag has 13 stripes for the 13 colonies!',
        },
        {
          emoji: '⏳',
          title: 'Slow News',
          detailAge8:
            'There were no phones or internet. A letter from Britain took weeks to arrive by ship, so news was always old by the time it came.',
          detailAge5: 'Letters came by ship and took weeks to get there!',
        },
        {
          emoji: '🧵',
          title: 'Homemade Protest',
          detailAge8:
            'To protest taxes, many colonists stopped buying British cloth. Women held spinning bees to make their own thread and cloth at home.',
          detailAge5: 'People made their own cloth instead of buying it from Britain!',
        },
      ],
    },

    // ================= DAY 2: BOSTON TEA PARTY =================
    {
      id: 'rev-day-2',
      dayNumber: 2,
      title: 'The Boston Tea Party',
      subtitle: 'A cold December night, three ships, and 342 chests of tea',
      estimatedMinutes: 9,
      badgeEmoji: '🫖',
      badgeName: 'Tea Party Detective',
      locationLabel: 'Griffin’s Wharf, Boston',
      yearLabel: 'December 16, 1773',
      slides: [
        {
          id: 'rv2-s1',
          title: 'A Tax on Tea',
          illustrationId: 'rev-tea-party',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-chests',
              x: 58,
              y: 62,
              emoji: '📦',
              label: 'Tea Chests',
              detailAge8:
                'The tea came packed in big wooden chests. Each one was heavy, so it took teamwork to lift them.',
              detailAge5: 'The tea was packed in big wooden boxes!',
            },
            {
              id: 'hs-crowd',
              x: 14,
              y: 64,
              emoji: '👀',
              label: 'The Crowd',
              detailAge8:
                'Hundreds of people stood on the dock in the cold to watch. Most of them stayed quiet.',
              detailAge5: 'Lots of people came to watch!',
            },
          ],
          textAge8:
            'Colonists loved to drink tea. But Britain put a tax on it. In 1773, three ships full of tea sailed into Boston Harbor. The colonists did not want the tea to come off the ships. They said the tea had to go back to Britain. The ship owners said it could not.',
          textAge5:
            'People in Boston loved tea. But the king put a tax on it. Three ships full of tea came to Boston.',
          funFact: 'Tap the tea chests and the crowd above to explore!',
        },
        {
          id: 'rv2-s2',
          title: 'A Secret Plan',
          illustrationId: 'rev-tea-party',
          cameraFocus: 'left',
          vocab: {
            term: 'Sons of Liberty',
            pronunciation: 'SUNZ uv LIB-er-tee',
            meaningAge8: 'A group of colonists who worked together, often in secret, to fight British taxes.',
            meaningAge5: 'A team of colonists who stood up to the king.',
          },
          textAge8:
            'A group called the Sons of Liberty made a secret plan. On the night of December 16, 1773, about 150 men went to the docks. Many hid their faces with soot, cloaks, and disguises. They did not want to be caught. Then they climbed onto the three ships.',
          textAge5:
            'One cold night, a group of men made a secret plan. They wore disguises and climbed onto the tea ships.',
        },
        {
          id: 'rv2-s3',
          title: 'Splash Goes the Tea!',
          illustrationId: 'rev-tea-party',
          cameraFocus: 'right',
          widgetId: 'rev-tea-party-steps',
          textAge8:
            'The men lifted the heavy chests onto the decks. They broke them open with axes. Then they dumped all the tea into the harbor! They emptied 342 chests in about three hours. They tried not to break anything else on the ships.',
          textAge5:
            'The men opened the boxes and dumped the tea into the water. Splash! It took about three hours.',
          funFact: 'The tea floated in the harbor, and people said it looked like a giant cup of tea!',
        },
        {
          id: 'rv2-s4',
          title: 'Britain Gets Angry',
          illustrationId: 'rev-tea-party',
          cameraFocus: 'center-zoom',
          textAge8:
            'King George and Parliament were furious. In 1774, they closed Boston’s harbor until the tea was paid for. Ships could not come in or go out. People in other colonies sent food to help Boston. The colonies began to work together like never before.',
          textAge5:
            'The king was very angry. He closed Boston’s harbor. The other colonies sent food to help Boston.',
        },
      ],
      questions: [
        {
          id: 'rv2-q1',
          cardId: 'rev-tea-dumped',
          type: 'multiple-choice',
          promptAge8: 'What did the men do with the tea at the Boston Tea Party?',
          promptAge5: 'What happened to the tea?',
          hintAge8: 'It ended up somewhere wet.',
          hintAge5: 'Splash!',
          options: [
            { id: 'a', labelAge8: 'They drank it all', labelAge5: 'They drank it', emoji: '☕' },
            { id: 'b', labelAge8: 'They dumped it into Boston Harbor', labelAge5: 'Into the water', emoji: '🌊' },
            { id: 'c', labelAge8: 'They sold it at a market', labelAge5: 'They sold it', emoji: '🛒' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! They dumped 342 chests of tea into the harbor to protest the tax.',
          explanationAge5: 'Yes! Into the water!',
        },
        {
          id: 'rv2-q2',
          cardId: 'rev-tea-party-year',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Boston Tea Party happened on a hot summer afternoon.',
          promptAge5: 'Fact or Fib: The Tea Party was on a hot summer day.',
          correctBool: false,
          explanationAge8: 'Fib! It happened on the cold night of December 16, 1773.',
          explanationAge5: 'Fib! It was a cold winter night.',
        },
        {
          id: 'rv2-q3',
          cardId: 'rev-sons-of-liberty',
          type: 'multiple-choice',
          promptAge8: 'Which group planned the Boston Tea Party?',
          promptAge5: 'Who made the secret plan?',
          options: [
            { id: 'a', labelAge8: 'The king’s soldiers', labelAge5: 'The king’s soldiers', emoji: '💂' },
            { id: 'b', labelAge8: 'The ship captains', labelAge5: 'The captains', emoji: '⚓' },
            { id: 'c', labelAge8: 'The Sons of Liberty', labelAge5: 'The Sons of Liberty', emoji: '🗽' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! The Sons of Liberty planned it in secret.',
          explanationAge5: 'Yes! The Sons of Liberty!',
        },
        {
          id: 'rv2-q4',
          cardId: 'rev-tea-order',
          type: 'order',
          promptAge8: 'Put the Boston Tea Party in order!',
          promptAge5: 'Put the story in order!',
          hintAge8: 'The tax came first. Closing the harbor came last.',
          hintAge5: 'The tax came first!',
          orderItems: [
            { id: 'o1', labelAge8: 'Britain puts a tax on tea', labelAge5: 'A tax on tea', emoji: '💰' },
            { id: 'o2', labelAge8: 'Three tea ships sail into Boston', labelAge5: 'Tea ships come', emoji: '⛵' },
            { id: 'o3', labelAge8: 'Men dump 342 chests into the harbor', labelAge5: 'Splash goes the tea', emoji: '🌊' },
            { id: 'o4', labelAge8: 'Britain closes Boston’s harbor', labelAge5: 'The harbor is closed', emoji: '🚫' },
          ],
          explanationAge8: 'Tea Party Detective badge earned! Next, ride through the night with Paul Revere.',
          explanationAge5: 'Splash-tastic! You earned your Tea Party Detective badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🚢',
          title: 'Three Ships',
          detailAge8:
            'The three ships were named the Dartmouth, the Eleanor, and the Beaver. Today you can visit copies of the ships at a museum in Boston.',
          detailAge5: 'One of the tea ships was named the Beaver!',
        },
        {
          emoji: '🧹',
          title: 'Tidy Rebels',
          detailAge8:
            'The men tried to leave the ships tidy. Some even swept the decks before they left. They wanted it to be clear they were only after the tea.',
          detailAge5: 'Some men swept the ship clean before they left!',
        },
        {
          emoji: '☕',
          title: 'Coffee Time',
          detailAge8:
            'After the Tea Party, many colonists stopped drinking British tea. Some switched to coffee or made tea from plants that grew nearby.',
          detailAge5: 'Lots of people drank coffee instead of tea!',
        },
      ],
    },

    // ================= DAY 3: THE MIDNIGHT RIDE =================
    {
      id: 'rev-day-3',
      dayNumber: 3,
      title: 'Paul Revere’s Midnight Ride',
      subtitle: 'Two lanterns, fast horses, and the first battles',
      estimatedMinutes: 9,
      badgeEmoji: '🏮',
      badgeName: 'Midnight Rider',
      locationLabel: 'Boston to Lexington and Concord, Massachusetts',
      yearLabel: 'April 18 – 19, 1775',
      slides: [
        {
          id: 'rv3-s1',
          title: 'Soldiers on the Move',
          illustrationId: 'rev-midnight-ride',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-steeple',
              x: 22,
              y: 38,
              emoji: '⛪',
              label: 'Old North Church',
              detailAge8:
                'Two lanterns were hung high in the steeple of the Old North Church. People across the river could see the signal.',
              detailAge5: 'Two lights shined from the top of a church!',
            },
            {
              id: 'hs-horse',
              x: 64,
              y: 80,
              emoji: '🐎',
              label: 'The Rider',
              detailAge8:
                'Paul Revere rode a borrowed horse through the dark. He stopped at houses along the way to warn people.',
              detailAge5: 'Paul Revere rode a horse in the dark!',
            },
          ],
          textAge8:
            'By 1775, many colonists were getting ready to fight. They hid gunpowder in the town of Concord. The British army in Boston planned to march there and take it. On the night of April 18, the soldiers began to move. The colonists had to warn everyone fast.',
          textAge5:
            'The king’s soldiers were coming to take the colonists’ gunpowder. Someone had to warn everyone fast!',
          funFact: 'Tap the church and the rider above to explore!',
        },
        {
          id: 'rv3-s2',
          title: 'One if by Land, Two if by Sea',
          illustrationId: 'rev-midnight-ride',
          cameraFocus: 'left',
          simId: 'rev-lantern-code',
          widgetId: 'rev-lantern-signal',
          textAge8:
            'Paul Revere was a silversmith in Boston. He set up a secret signal. One lantern in the church steeple meant the soldiers were going by land. Two lanterns meant they were crossing the river by boat. That night, two men hung two lanterns. The soldiers were going by water!',
          textAge5:
            'Paul Revere made a secret signal with lanterns. One light meant land. Two lights meant water. That night there were two!',
        },
        {
          id: 'rv3-s3',
          title: 'The Ride',
          illustrationId: 'rev-midnight-ride',
          cameraFocus: 'right',
          vocab: {
            term: 'Patriot',
            pronunciation: 'PAY-tree-ut',
            meaningAge8: 'A colonist who wanted the colonies to be free from Britain.',
            meaningAge5: 'A colonist who wanted to be free from the king.',
          },
          textAge8:
            'Paul Revere rowed across the river and jumped on a horse. He rode toward Lexington to warn the Patriots. Another rider, William Dawes, took a different road. More riders joined them. Soon church bells rang, and people woke up all over the countryside.',
          textAge5:
            'Paul Revere rode his horse through the night. Other riders helped too. Bells rang to wake everyone up!',
          funFact: 'Paul Revere was stopped by British soldiers before he reached Concord, but other riders made it!',
        },
        {
          id: 'rv3-s4',
          title: 'Lexington and Concord',
          illustrationId: 'rev-midnight-ride',
          cameraFocus: 'center-zoom',
          textAge8:
            'At dawn on April 19, the British soldiers reached Lexington. Local soldiers called minutemen were waiting. Shots were fired, and the fighting spread to Concord. It was the start of the Revolutionary War. The war would last eight long years.',
          textAge5:
            'In the morning, the two sides met and the fighting began. It was the start of a long war.',
        },
      ],
      questions: [
        {
          id: 'rv3-q1',
          cardId: 'rev-two-lanterns',
          type: 'multiple-choice',
          promptAge8: 'What did two lanterns in the church steeple mean?',
          promptAge5: 'What did two lights mean?',
          hintAge8: 'One if by land, two if by...',
          hintAge5: 'Think of boats!',
          options: [
            { id: 'a', labelAge8: 'The soldiers were coming by boat across the river', labelAge5: 'Coming by boat', emoji: '🚣' },
            { id: 'b', labelAge8: 'It was time for dinner', labelAge5: 'Dinner time', emoji: '🍲' },
            { id: 'c', labelAge8: 'The soldiers went home', labelAge5: 'Soldiers went home', emoji: '🏠' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Two lanterns meant the British were crossing the river by boat.',
          explanationAge5: 'Yes! By boat!',
        },
        {
          id: 'rv3-q2',
          cardId: 'rev-revere-alone',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Paul Revere was the only rider who warned people that night.',
          promptAge5: 'Fact or Fib: Paul Revere rode all alone.',
          correctBool: false,
          explanationAge8: 'Fib! William Dawes and other riders helped spread the warning too.',
          explanationAge5: 'Fib! Other riders helped him.',
        },
        {
          id: 'rv3-q3',
          cardId: 'rev-minutemen',
          type: 'multiple-choice',
          promptAge8: 'What were the local Patriot soldiers called?',
          promptAge5: 'What were the colonist soldiers called?',
          options: [
            { id: 'a', labelAge8: 'Knights', labelAge5: 'Knights', emoji: '🛡️' },
            { id: 'b', labelAge8: 'Minutemen', labelAge5: 'Minutemen', emoji: '⏱️' },
            { id: 'c', labelAge8: 'Cowboys', labelAge5: 'Cowboys', emoji: '🤠' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! They were called minutemen because they promised to be ready in a minute.',
          explanationAge5: 'Yes! Minutemen!',
        },
        {
          id: 'rv3-q4',
          cardId: 'rev-day3-match',
          type: 'match',
          promptAge8: 'Match each person or place to what it was!',
          promptAge5: 'Match each one!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🐎',
              leftAge8: 'Paul Revere',
              leftAge5: 'Paul Revere',
              rightAge8: 'A Boston silversmith who rode to warn people',
              rightAge5: 'The midnight rider',
            },
            {
              id: 'm2',
              leftEmoji: '⛪',
              leftAge8: 'Old North Church',
              leftAge5: 'Old North Church',
              rightAge8: 'Where the two lanterns were hung',
              rightAge5: 'Where the lights shined',
            },
            {
              id: 'm3',
              leftEmoji: '🌄',
              leftAge8: 'Lexington',
              leftAge5: 'Lexington',
              rightAge8: 'Where the first shots of the war were fired',
              rightAge5: 'Where the war started',
            },
          ],
          explanationAge8: 'Midnight Rider badge earned! Next, see the Declaration of Independence.',
          explanationAge5: 'Giddy-up! You earned your Midnight Rider badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🥄',
          title: 'A Silver Maker',
          detailAge8:
            'Paul Revere made silver teapots, spoons, and bowls. He also made engravings, and later he made church bells.',
          detailAge5: 'Paul Revere made shiny silver spoons and teapots!',
        },
        {
          emoji: '📜',
          title: 'A Famous Poem',
          detailAge8:
            'About 85 years later, a poet named Henry Wadsworth Longfellow wrote a poem about the ride. It made Paul Revere famous, but it left out the other riders.',
          detailAge5: 'A poet later wrote a famous poem about the ride!',
        },
        {
          emoji: '⏱️',
          title: 'Ready in a Minute',
          detailAge8:
            'Minutemen were farmers and workers who trained as soldiers. They kept their gear close so they could be ready at a moment’s notice.',
          detailAge5: 'Minutemen could get ready super fast!',
        },
      ],
    },

    // ================= DAY 4: DECLARATION OF INDEPENDENCE =================
    {
      id: 'rev-day-4',
      dayNumber: 4,
      title: 'The Declaration of Independence',
      subtitle: 'Big ideas, Thomas Jefferson, and the birthday of a new country',
      estimatedMinutes: 9,
      badgeEmoji: '📜',
      badgeName: 'Freedom Writer',
      locationLabel: 'Independence Hall, Philadelphia',
      yearLabel: 'July 4, 1776',
      slides: [
        {
          id: 'rv4-s1',
          title: 'A Meeting in Philadelphia',
          illustrationId: 'rev-declaration',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-quill',
              x: 51,
              y: 64,
              emoji: '🪶',
              label: 'Quill Pen',
              detailAge8:
                'People wrote with feather pens called quills. They dipped the tip in ink every few words.',
              detailAge5: 'They wrote with feather pens dipped in ink!',
            },
            {
              id: 'hs-hall',
              x: 80,
              y: 34,
              emoji: '🏛️',
              label: 'The Meeting Room',
              detailAge8:
                'Leaders met in a brick building in Philadelphia that we now call Independence Hall.',
              detailAge5: 'Leaders met in a big brick building.',
            },
          ],
          vocab: {
            term: 'Independence',
            pronunciation: 'in-dih-PEN-dents',
            meaningAge8: 'Being free to rule yourself instead of being ruled by someone else.',
            meaningAge5: 'Being free to make your own rules.',
          },
          textAge8:
            'The war had begun, but the colonies were still part of Britain. Leaders from all 13 colonies met in Philadelphia. The group was called Congress. In 1776, they had to make a huge choice. Should the colonies break away from Britain for good?',
          textAge5:
            'Leaders from all 13 colonies met in a city called Philadelphia. They had a big choice to make.',
          funFact: 'Tap the quill pen and the meeting room above to explore!',
        },
        {
          id: 'rv4-s2',
          title: 'Thomas Jefferson Writes',
          illustrationId: 'rev-declaration',
          cameraFocus: 'left',
          textAge8:
            'Congress asked a small team to write a letter to the world. Thomas Jefferson, who was 33 years old, wrote most of it. John Adams and Benjamin Franklin helped fix it up. The letter explained why the colonies wanted to be free. It was called the Declaration of Independence.',
          textAge5:
            'A man named Thomas Jefferson wrote a famous letter. It told the world why the colonies wanted to be free.',
        },
        {
          id: 'rv4-s3',
          title: 'Big Ideas',
          illustrationId: 'rev-declaration',
          cameraFocus: 'right',
          widgetId: 'rev-declaration-ideas',
          textAge8:
            'The Declaration says that all men are created equal. It says people have rights, like life, liberty, and the chance to be happy. It says rulers should serve the people. On July 4, 1776, Congress agreed to it. That is why July 4 is America’s birthday!',
          textAge5:
            'The letter said people should be equal and free. It was agreed to on July 4, 1776. That is America’s birthday!',
          funFact: 'John Hancock signed his name so big that “John Hancock” now means your signature!',
        },
        {
          id: 'rv4-s4',
          title: 'Not Equal Yet',
          illustrationId: 'rev-declaration',
          cameraFocus: 'center-zoom',
          textAge8:
            'The words “all men are created equal” were a big promise. But the promise was not kept for everyone. Enslaved people were still not free, and women could not vote. Jefferson himself enslaved people. For many years, Americans worked hard to make the promise come true for all.',
          textAge5:
            'The letter said everyone was equal. But not everyone was treated fairly yet. People kept working to make it true for all.',
        },
      ],
      questions: [
        {
          id: 'rv4-q1',
          cardId: 'rev-jefferson',
          type: 'multiple-choice',
          promptAge8: 'Who wrote most of the Declaration of Independence?',
          promptAge5: 'Who wrote the famous letter?',
          hintAge8: 'He was 33 years old and from Virginia.',
          hintAge5: 'His first name is Thomas.',
          options: [
            { id: 'a', labelAge8: 'George Washington', labelAge5: 'George Washington', emoji: '🎖️' },
            { id: 'b', labelAge8: 'Paul Revere', labelAge5: 'Paul Revere', emoji: '🐎' },
            { id: 'c', labelAge8: 'Thomas Jefferson', labelAge5: 'Thomas Jefferson', emoji: '🪶' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Right! Thomas Jefferson wrote most of it, with help from John Adams and Benjamin Franklin.',
          explanationAge5: 'Yes! Thomas Jefferson!',
        },
        {
          id: 'rv4-q2',
          cardId: 'rev-july-fourth',
          type: 'multiple-choice',
          promptAge8: 'On what date did Congress agree to the Declaration of Independence?',
          promptAge5: 'What is America’s birthday?',
          options: [
            { id: 'a', labelAge8: 'July 4, 1776', labelAge5: 'July 4', emoji: '🎆' },
            { id: 'b', labelAge8: 'December 25, 1776', labelAge5: 'December 25', emoji: '🎄' },
            { id: 'c', labelAge8: 'January 1, 1800', labelAge5: 'January 1', emoji: '🎉' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! July 4, 1776. Americans celebrate it every year with fireworks.',
          explanationAge5: 'Yes! July 4! Fireworks time!',
        },
        {
          id: 'rv4-q3',
          cardId: 'rev-equal-promise',
          type: 'true-false',
          promptAge8: 'Fact or Fib: In 1776, everyone in America was treated as equal and free.',
          promptAge5: 'Fact or Fib: In 1776, everyone was treated fairly.',
          correctBool: false,
          explanationAge8: 'Fib! Enslaved people were not free, and women could not vote. People worked for many years to change that.',
          explanationAge5: 'Fib! Not everyone was treated fairly yet.',
        },
        {
          id: 'rv4-q4',
          cardId: 'rev-day4-match',
          type: 'match',
          promptAge8: 'Match each person to what they did!',
          promptAge5: 'Match each person!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🪶',
              leftAge8: 'Thomas Jefferson',
              leftAge5: 'Thomas Jefferson',
              rightAge8: 'Wrote most of the Declaration',
              rightAge5: 'Wrote the letter',
            },
            {
              id: 'm2',
              leftEmoji: '✍️',
              leftAge8: 'John Hancock',
              leftAge5: 'John Hancock',
              rightAge8: 'Signed his name very big',
              rightAge5: 'Signed his name big',
            },
            {
              id: 'm3',
              leftEmoji: '👓',
              leftAge8: 'Benjamin Franklin',
              leftAge5: 'Benjamin Franklin',
              rightAge8: 'An older inventor who helped edit it',
              rightAge5: 'An inventor who helped',
            },
          ],
          explanationAge8: 'Freedom Writer badge earned! Next, cross an icy river with George Washington.',
          explanationAge5: 'Wonderful! You earned your Freedom Writer badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🔒',
          title: 'Kept Safe Today',
          detailAge8:
            'The signed Declaration is kept at the National Archives in Washington, D.C. It sits in a special case that protects it from light and air.',
          detailAge5: 'You can see the real Declaration in a museum!',
        },
        {
          emoji: '✍️',
          title: '56 Signers',
          detailAge8:
            'Fifty-six men signed the Declaration. Most of them signed on August 2, 1776, almost a month after July 4.',
          detailAge5: 'Lots of men signed their names on it!',
        },
        {
          emoji: '💵',
          title: 'On the Money',
          detailAge8:
            'A famous painting of the Declaration being handed to Congress is printed on the back of the $2 bill.',
          detailAge5: 'A picture of this day is on the $2 bill!',
        },
      ],
    },

    // ================= DAY 5: WASHINGTON AND VICTORY =================
    {
      id: 'rev-day-5',
      dayNumber: 5,
      title: 'Washington Wins the War',
      subtitle: 'An icy river, a hard winter, help from France, and a new nation',
      estimatedMinutes: 10,
      badgeEmoji: '🎖️',
      badgeName: 'Revolution Hero',
      locationLabel: 'The Delaware River, Valley Forge, and Yorktown',
      yearLabel: '1776 – 1783',
      slides: [
        {
          id: 'rv5-s1',
          title: 'General Washington',
          illustrationId: 'rev-delaware',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-ice',
              x: 24,
              y: 80,
              emoji: '🧊',
              label: 'Ice in the River',
              detailAge8:
                'Chunks of ice floated in the dark river. The boats had to push past them in the freezing night.',
              detailAge5: 'The river was full of ice!',
            },
            {
              id: 'hs-boat',
              x: 52,
              y: 68,
              emoji: '🚣',
              label: 'Big Boats',
              detailAge8:
                'Soldiers crossed in long, sturdy cargo boats called Durham boats. Most of the men stood up during the trip.',
              detailAge5: 'Soldiers rode across in big boats!',
            },
          ],
          textAge8:
            'George Washington led the Patriot army. His soldiers were often cold and hungry. They did not have enough food or shoes. The British army was bigger and better trained. In 1776, the Patriots lost many battles, and people began to worry.',
          textAge5:
            'George Washington was the leader of the Patriot army. His soldiers were cold and hungry, but they kept going.',
          funFact: 'Tap the ice and the boats above to explore!',
        },
        {
          id: 'rv5-s2',
          title: 'Crossing the Delaware',
          illustrationId: 'rev-delaware',
          cameraFocus: 'left',
          widgetId: 'rev-war-timeline',
          textAge8:
            'On Christmas night in 1776, Washington tried something bold. In a storm of sleet and snow, about 2,400 soldiers crossed the icy Delaware River. The next morning, they surprised the enemy in Trenton, New Jersey. The Patriots won! The win gave everyone new hope.',
          textAge5:
            'On Christmas night, Washington and his soldiers crossed an icy river in a snowstorm. They surprised the enemy and won!',
        },
        {
          id: 'rv5-s3',
          title: 'Hard Winters and Good Friends',
          illustrationId: 'rev-delaware',
          cameraFocus: 'right',
          vocab: {
            term: 'Ally',
            pronunciation: 'AL-eye',
            meaningAge8: 'A friend or country that helps you in a fight.',
            meaningAge5: 'A friend who helps you.',
          },
          textAge8:
            'In the winter of 1777, the army camped at Valley Forge. Many soldiers were sick and cold. A trainer from Europe drilled them every day, and they grew stronger. Then France became an ally and sent ships, soldiers, and money. About 5,000 or more Black Patriots also served in the war.',
          textAge5:
            'One winter was very hard for the soldiers. But they trained and got stronger. France became their friend and helped them.',
        },
        {
          id: 'rv5-s4',
          title: 'Victory at Yorktown',
          illustrationId: 'rev-delaware',
          cameraFocus: 'center-zoom',
          textAge8:
            'In 1781, American and French soldiers trapped a British army at Yorktown, Virginia. French ships blocked the sea, so the British could not get away. The British gave up. In 1783, Britain signed a peace deal. America was free! In 1789, Washington became the first president.',
          textAge5:
            'At last, the Patriots and the French won a big battle. The war was over. George Washington became the first president!',
          funFact: 'Washington’s home, Mount Vernon, is in Virginia. You can still visit it today.',
        },
      ],
      questions: [
        {
          id: 'rv5-q1',
          cardId: 'rev-delaware-christmas',
          type: 'multiple-choice',
          promptAge8: 'When did Washington lead his army across the icy Delaware River?',
          promptAge5: 'When did Washington cross the icy river?',
          hintAge8: 'It was a holiday night in 1776.',
          hintAge5: 'It was a holiday night!',
          options: [
            { id: 'a', labelAge8: 'On the Fourth of July', labelAge5: 'July 4', emoji: '🎆' },
            { id: 'b', labelAge8: 'On Christmas night', labelAge5: 'Christmas night', emoji: '🎄' },
            { id: 'c', labelAge8: 'On Halloween', labelAge5: 'Halloween', emoji: '🎃' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! On Christmas night, 1776, they crossed in a sleet storm and surprised the enemy at Trenton.',
          explanationAge5: 'Yes! Christmas night!',
        },
        {
          id: 'rv5-q2',
          cardId: 'rev-france-ally',
          type: 'multiple-choice',
          promptAge8: 'Which country became an ally and helped the Patriots win?',
          promptAge5: 'Which country helped the Patriots?',
          options: [
            { id: 'a', labelAge8: 'France', labelAge5: 'France', emoji: '🇫🇷' },
            { id: 'b', labelAge8: 'Japan', labelAge5: 'Japan', emoji: '🗾' },
            { id: 'c', labelAge8: 'Australia', labelAge5: 'Australia', emoji: '🦘' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! France sent ships, soldiers, and money. French ships helped trap the British at Yorktown.',
          explanationAge5: 'Yes! France helped!',
        },
        {
          id: 'rv5-q3',
          cardId: 'rev-first-president',
          type: 'true-false',
          promptAge8: 'Fact or Fib: George Washington became the first president of the United States.',
          promptAge5: 'Fact or Fib: George Washington was the first president.',
          correctBool: true,
          explanationAge8: 'Fact! He became the first president in 1789.',
          explanationAge5: 'Fact! He was the very first president!',
        },
        {
          id: 'rv5-q4',
          cardId: 'rev-war-order',
          type: 'order',
          promptAge8: 'Put these events in order, from earliest to latest!',
          promptAge5: 'Put these in order!',
          hintAge8: 'The Tea Party came first. Washington became president last.',
          hintAge5: 'The tea splash came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1773: The Boston Tea Party', labelAge5: 'Tea in the water', emoji: '🫖' },
            { id: 'o2', labelAge8: '1775: The midnight ride and first battles', labelAge5: 'The midnight ride', emoji: '🐎' },
            { id: 'o3', labelAge8: '1776: The Declaration of Independence', labelAge5: 'The big letter', emoji: '📜' },
            { id: 'o4', labelAge8: '1789: Washington becomes president', labelAge5: 'Washington is president', emoji: '🎖️' },
          ],
          explanationAge8: 'Revolution Hero badge earned! You finished the American Revolution world!',
          explanationAge5: 'Hooray! You earned your Revolution Hero badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🦷',
          title: 'Washington’s Teeth',
          detailAge8:
            'Washington lost almost all his teeth. His false teeth were made of things like ivory, metal, and human teeth, but never wood.',
          detailAge5: 'Washington had false teeth, but they were not wooden!',
        },
        {
          emoji: '👩',
          title: 'A Secret Soldier',
          detailAge8:
            'Deborah Sampson dressed as a man so she could join the army. She served for more than a year before anyone found out.',
          detailAge5: 'A woman named Deborah dressed up as a man to be a soldier!',
        },
        {
          emoji: '🕵️',
          title: 'A Spy at Yorktown',
          detailAge8:
            'James Armistead Lafayette, an enslaved man from Virginia, spied on the British for the Patriots. His reports helped win at Yorktown, and he later won his freedom.',
          detailAge5: 'A brave man named James was a secret spy who helped win the war!',
        },
      ],
    },
  ],
};
