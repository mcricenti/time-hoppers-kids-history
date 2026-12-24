import type { HistorySegment } from '../../types/history';

export const knightsCastlesSegment: HistorySegment = {
  id: 'knights-castles',
  title: 'Medieval Knights & Castles',
  era: '1000 – 1450 CE',
  yearsAgoLabel: 'About 575 to 1,000 years ago',
  regionLabel: 'England • France • Western Europe',
  subtitle: 'Drawbridges, Pages and Squires, Shining Armor, Great Hall Feasts, and Jousts',
  emoji: '🏰',
  themeColor: '#6d28d9',
  accentColor: '#fbbf24',
  gradient: 'linear-gradient(135deg, #2e1065 0%, #6d28d9 50%, #a78bfa 100%)',
  heroIllustrationId: 'knight-castle',
  descriptionAge8:
    'Cross the drawbridge into the Middle Ages! See how stone castles kept people safe, train from page to squire to knight, try on a suit of armor, sit down to a feast in the great hall, and cheer at a tournament.',
  descriptionAge5:
    'Cross the drawbridge into a giant stone castle! Learn how kids trained to be knights, try on shiny armor, eat at a big feast, and cheer at a horse race with long poles!',
  missions: [
    // ================= DAY 1: BUILDING A CASTLE =================
    {
      id: 'knight-day-1',
      dayNumber: 1,
      title: 'Building a Castle',
      subtitle: 'Earth mounds, stone walls, moats, and drawbridges',
      estimatedMinutes: 9,
      badgeEmoji: '🏰',
      badgeName: 'Castle Builder',
      locationLabel: 'England and France',
      yearLabel: '1066 – 1300s',
      slides: [
        {
          id: 'kn1-s1',
          title: 'Welcome to the Castle',
          illustrationId: 'knight-castle',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-drawbridge',
              x: 50,
              y: 80,
              emoji: '🌉',
              label: 'The Drawbridge',
              detailAge8:
                'A drawbridge crossed the moat. Chains could pull it up, so enemies could not walk across.',
              detailAge5: 'Pull the chains, and the bridge goes up! Nobody can get in!',
            },
            {
              id: 'hs-battlements',
              x: 24,
              y: 20,
              emoji: '🏹',
              label: 'The Battlements',
              detailAge8:
                'The tops of the walls had a bumpy shape. Guards could hide behind the tall parts and look out through the gaps.',
              detailAge5: 'Guards hid behind the bumpy top of the wall!',
            },
          ],
          vocab: {
            term: 'Moat',
            pronunciation: 'MOHT',
            meaningAge8: 'A deep ditch dug around a castle. Many moats were filled with water to keep attackers away from the walls.',
            meaningAge5: 'A ditch of water all around a castle!',
          },
          textAge8:
            'The Middle Ages were a time in Europe about 500 to 1,500 years ago. Kings and lords built castles. A castle was a home and a fort at the same time. It had thick walls and tall towers. Many castles had a moat and a drawbridge.',
          textAge5:
            'Long ago, kings and lords lived in big stone castles. Castles had tall towers and thick walls to keep people safe!',
          funFact: 'Tap the drawbridge and the bumpy wall top above to explore!',
        },
        {
          id: 'kn1-s2',
          title: 'Parts of a Castle',
          illustrationId: 'knight-castle',
          cameraFocus: 'center-zoom',
          widgetId: 'knight-castle-parts',
          textAge8:
            'Each part of a castle had a job. The keep was the strongest tower. The gatehouse guarded the door. A heavy gate called a portcullis could slam down. Inside the walls was an open yard called the bailey.',
          textAge5:
            'The biggest tower was called the keep. A heavy gate could slide down to block the door!',
        },
        {
          id: 'kn1-s3',
          title: 'From Dirt to Stone',
          illustrationId: 'knight-castle',
          cameraFocus: 'left',
          textAge8:
            'In 1066, the Normans from France took over England. They built castles fast. First they piled up a big hill of dirt called a motte. They put a wooden tower on top. Wood could burn. So later they built strong castles out of stone.',
          textAge5:
            'The first castles were made of dirt and wood. Later, people built castles out of strong stone!',
        },
        {
          id: 'kn1-s4',
          title: 'Years of Hard Work',
          illustrationId: 'knight-castle',
          cameraFocus: 'right',
          simId: 'knight-castle-builder',
          textAge8:
            'Building a stone castle took years. Hundreds of workers helped. Masons cut and stacked stones. Carpenters built wooden frames. Some walls were more than 3 meters (10 feet) thick! The White Tower in London was started around 1078. It still stands today.',
          textAge5:
            'Lots of workers stacked big stones for years and years to build one castle!',
        },
      ],
      questions: [
        {
          id: 'kn1-q1',
          cardId: 'knight-moat',
          type: 'multiple-choice',
          promptAge8: 'What is a moat?',
          promptAge5: 'What is a moat?',
          hintAge8: 'It goes all the way around the castle.',
          hintAge5: 'Splash! It is often full of water.',
          options: [
            { id: 'a', labelAge8: 'A tall tower for the king', labelAge5: 'A tower', emoji: '🗼' },
            { id: 'b', labelAge8: 'A deep ditch, often filled with water, around a castle', labelAge5: 'A ditch of water', emoji: '💧' },
            { id: 'c', labelAge8: 'A knight’s horse', labelAge5: 'A horse', emoji: '🐴' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! A moat was a deep ditch that kept attackers away from the walls.',
          explanationAge5: 'Yes! Water all around the castle!',
        },
        {
          id: 'kn1-q2',
          cardId: 'knight-first-castles',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The first Norman castles in England were made of dirt and wood.',
          promptAge5: 'Fact or Fib: The first castles were made of dirt and wood.',
          correctBool: true,
          explanationAge8: 'Fact! They were quick to build. Later, people built stronger castles of stone.',
          explanationAge5: 'Fact! Stone castles came later.',
        },
        {
          id: 'kn1-q3',
          cardId: 'knight-portcullis',
          type: 'multiple-choice',
          promptAge8: 'What was a portcullis?',
          promptAge5: 'What could slam down to block the castle door?',
          options: [
            { id: 'a', labelAge8: 'A heavy gate that dropped down to block the door', labelAge5: 'A heavy gate', emoji: '🚪' },
            { id: 'b', labelAge8: 'A kind of castle bread', labelAge5: 'Some bread', emoji: '🍞' },
            { id: 'c', labelAge8: 'A knight’s helmet', labelAge5: 'A helmet', emoji: '⛑️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! A portcullis was a heavy grid gate made of wood and iron.',
          explanationAge5: 'Yes! Clang! The heavy gate came down!',
        },
        {
          id: 'kn1-q4',
          cardId: 'knight-day1-match',
          type: 'match',
          promptAge8: 'Match each castle part to its job!',
          promptAge5: 'Match each castle part!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🗼',
              leftAge8: 'Keep',
              leftAge5: 'Keep',
              rightAge8: 'The strongest tower, the last safe place',
              rightAge5: 'Strongest tower',
            },
            {
              id: 'm2',
              leftEmoji: '🌉',
              leftAge8: 'Drawbridge',
              leftAge5: 'Drawbridge',
              rightAge8: 'A bridge that could be pulled up',
              rightAge5: 'Bridge that goes up',
            },
            {
              id: 'm3',
              leftEmoji: '🌳',
              leftAge8: 'Bailey',
              leftAge5: 'Bailey',
              rightAge8: 'The open yard inside the walls',
              rightAge5: 'The big yard inside',
            },
          ],
          explanationAge8: 'Castle Builder badge earned! Next, start your training to become a knight.',
          explanationAge5: 'Hooray! You earned your Castle Builder badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🚽',
          title: 'A Bathroom in the Wall',
          detailAge8:
            'Castles had little toilets built into the walls, called garderobes. The waste dropped down a chute, sometimes right into the moat. Yuck!',
          detailAge5: 'Castle toilets dropped down into the moat. Yuck!',
        },
        {
          emoji: '🌀',
          title: 'Twisty Stairs',
          detailAge8:
            'Many castle towers had narrow spiral stairs. People like to say they helped defenders fight from above, but no one knows if builders really planned it that way.',
          detailAge5: 'Castle towers had twisty, turny stairs!',
        },
        {
          emoji: '🏰',
          title: 'A Real Moat Castle',
          detailAge8:
            'Bodiam Castle in England was built in 1385. It sits in the middle of a wide moat, like a castle in a storybook. You can visit it today.',
          detailAge5: 'One real castle in England sits right in the middle of a big pond!',
        },
      ],
    },
    // ================= DAY 2: PAGE, SQUIRE, KNIGHT =================
    {
      id: 'knight-day-2',
      dayNumber: 2,
      title: 'From Page to Knight',
      subtitle: 'Years of training, good manners, and the big day',
      estimatedMinutes: 9,
      badgeEmoji: '🛡️',
      badgeName: 'Squire in Training',
      locationLabel: 'A Lord’s Castle',
      yearLabel: '1100s – 1400s',
      slides: [
        {
          id: 'kn2-s1',
          title: 'Starting as a Page',
          illustrationId: 'knight-training',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-wooden-sword',
              x: 31,
              y: 64,
              emoji: '🗡️',
              label: 'Wooden Swords',
              detailAge8:
                'Pages practiced with wooden swords and shields first. Real steel swords came later, when they were older.',
              detailAge5: 'Pages practiced with wooden swords first!',
            },
            {
              id: 'hs-quintain',
              x: 75,
              y: 52,
              emoji: '🎯',
              label: 'The Quintain',
              detailAge8:
                'A quintain was a target on a post. Riders hit it with a lance. On some, a bag spun around, and a slow rider got bonked!',
              detailAge5: 'Hit the target and ride fast, or the bag spins and bonks you!',
            },
          ],
          vocab: {
            term: 'Page',
            pronunciation: 'PAYJ',
            meaningAge8: 'A boy, often about 7 years old, who lived in a lord’s castle to learn manners, serving, and the first steps of knight training.',
            meaningAge5: 'A young boy learning to become a knight someday!',
          },
          textAge8:
            'Becoming a knight took many years. A boy from a noble family might leave home at about age 7. He went to live in a lord’s castle as a page. He served food, ran errands, and learned good manners. He also learned to ride a horse.',
          textAge5:
            'A boy who wanted to be a knight started as a page when he was about 7. He helped in a castle and learned to ride!',
          funFact: 'Tap the wooden swords and the target on a post above to explore!',
        },
        {
          id: 'kn2-s2',
          title: 'Becoming a Squire',
          illustrationId: 'knight-training',
          cameraFocus: 'center-zoom',
          widgetId: 'knight-page-to-knight',
          textAge8:
            'At about age 14, a page could become a squire. A squire worked for one knight. He cleaned armor and cared for horses. He helped the knight get dressed for battle. He also trained hard with real weapons.',
          textAge5:
            'At about 14, a page became a squire. A squire helped a knight and took care of his horse!',
        },
        {
          id: 'kn2-s3',
          title: 'The Code of Chivalry',
          illustrationId: 'knight-training',
          cameraFocus: 'left',
          textAge8:
            'Knights were supposed to follow rules called chivalry. A good knight was brave and loyal. He kept his promises. He was supposed to protect people who were weak. Not every knight lived up to these rules, but stories praised the ones who did.',
          textAge5:
            'Good knights were supposed to be brave, kind, and keep their promises!',
        },
        {
          id: 'kn2-s4',
          title: 'Dubbed a Knight',
          illustrationId: 'knight-training',
          cameraFocus: 'right',
          textAge8:
            'At about age 21, a squire could become a knight. In a ceremony, a lord or king tapped him on the shoulder with a sword. This is called dubbing. Some squires stayed awake all night praying before the big day.',
          textAge5:
            'At last, the king tapped the squire’s shoulder with a sword. Now he was a knight!',
        },
      ],
      questions: [
        {
          id: 'kn2-q1',
          cardId: 'knight-page-age',
          type: 'multiple-choice',
          promptAge8: 'About how old was a boy when he started training as a page?',
          promptAge5: 'How old was a page when he started?',
          hintAge8: 'He was about the age of a first or second grader.',
          hintAge5: 'A little older than you!',
          options: [
            { id: 'a', labelAge8: 'About 7', labelAge5: 'About 7', emoji: '7️⃣' },
            { id: 'b', labelAge8: 'About 30', labelAge5: 'About 30', emoji: '🧔' },
            { id: 'c', labelAge8: 'About 2', labelAge5: 'About 2', emoji: '👶' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Pages often started at about 7, squires at about 14, and knights at about 21.',
          explanationAge5: 'Yes! About 7 years old!',
        },
        {
          id: 'kn2-q2',
          cardId: 'knight-squire-job',
          type: 'true-false',
          promptAge8: 'Fact or Fib: A squire cleaned a knight’s armor and helped him get ready for battle.',
          promptAge5: 'Fact or Fib: A squire helped a knight.',
          correctBool: true,
          explanationAge8: 'Fact! A squire was a knight’s helper and student.',
          explanationAge5: 'Fact! A squire was a knight’s helper!',
        },
        {
          id: 'kn2-q3',
          cardId: 'knight-chivalry',
          type: 'multiple-choice',
          promptAge8: 'What was chivalry?',
          promptAge5: 'What rules did good knights follow?',
          options: [
            { id: 'a', labelAge8: 'A kind of castle soup', labelAge5: 'Soup', emoji: '🍲' },
            { id: 'b', labelAge8: 'A horse race', labelAge5: 'A race', emoji: '🏇' },
            { id: 'c', labelAge8: 'Rules for knights to be brave, loyal, and protect others', labelAge5: 'Be brave and kind', emoji: '💛' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Chivalry was the code of good behavior for knights.',
          explanationAge5: 'Yes! Be brave and kind!',
        },
        {
          id: 'kn2-q4',
          cardId: 'knight-day2-order',
          type: 'order',
          promptAge8: 'Put the steps to becoming a knight in order!',
          promptAge5: 'Put the knight steps in order!',
          hintAge8: 'Start young, end with a tap of the sword.',
          hintAge5: 'Page comes first!',
          orderItems: [
            { id: 'o1', labelAge8: 'Page, at about age 7', labelAge5: 'Page', emoji: '👦' },
            { id: 'o2', labelAge8: 'Squire, at about age 14', labelAge5: 'Squire', emoji: '🛡️' },
            { id: 'o3', labelAge8: 'Knight, dubbed at about age 21', labelAge5: 'Knight', emoji: '⚔️' },
          ],
          explanationAge8: 'Squire in Training badge earned! Next, suit up in a set of shining armor.',
          explanationAge5: 'Great job! You earned your Squire in Training badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '👑',
          title: 'Sir Is a Title',
          detailAge8:
            'When a man became a knight, people called him Sir. In Britain, the king or queen still names some people knights today to honor them.',
          detailAge5: 'A knight was called Sir. Some people still become knights today!',
        },
        {
          emoji: '🐴',
          title: 'Horses Were Expensive',
          detailAge8:
            'A good warhorse cost a lot of money, about as much as a small farm in some places. Many knights needed more than one horse.',
          detailAge5: 'A knight’s horse cost lots and lots of money!',
        },
        {
          emoji: '👧',
          title: 'Girls Learned Castle Skills',
          detailAge8:
            'Girls from noble families also lived in other castles to learn. They learned to run a big household, keep accounts, sew, and sometimes to read and ride.',
          detailAge5: 'Girls learned how to run a whole castle!',
        },
      ],
    },
    // ================= DAY 3: SHINING ARMOR =================
    {
      id: 'knight-day-3',
      dayNumber: 3,
      title: 'Shining Armor',
      subtitle: 'Chain mail, steel plates, helmets, and coats of arms',
      estimatedMinutes: 9,
      badgeEmoji: '⚔️',
      badgeName: 'Armor Expert',
      locationLabel: 'An Armorer’s Workshop',
      yearLabel: '1000s – 1400s',
      slides: [
        {
          id: 'kn3-s1',
          title: 'Chain Mail First',
          illustrationId: 'knight-armor',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-mail',
              x: 26,
              y: 46,
              emoji: '⛓️',
              label: 'Chain Mail Shirt',
              detailAge8:
                'Chain mail was made of thousands of tiny iron rings linked together. It bent easily, like heavy cloth.',
              detailAge5: 'Thousands of tiny metal rings made a jingly shirt!',
            },
            {
              id: 'hs-anvil',
              x: 62,
              y: 74,
              emoji: '🔨',
              label: 'The Anvil',
              detailAge8:
                'An armorer heated steel in a fire and hammered it on an anvil. Each piece was shaped to fit one person.',
              detailAge5: 'Bang, bang! The armor maker hammered hot metal into shape!',
            },
          ],
          vocab: {
            term: 'Chain mail',
            pronunciation: 'CHAYN mayl',
            meaningAge8: 'Armor made of many small iron rings linked together. It could stop a sword from slicing.',
            meaningAge5: 'A metal shirt made of tiny rings!',
          },
          textAge8:
            'Early knights wore chain mail. It was made of thousands of tiny iron rings. Each ring linked to four others. Under the mail, knights wore a padded coat. The padding softened hard hits. Over it all, many wore a cloth tunic.',
          textAge5:
            'Early knights wore shirts made of tiny metal rings. Underneath, they wore a soft padded coat!',
          funFact: 'Tap the chain mail and the anvil above to explore!',
        },
        {
          id: 'kn3-s2',
          title: 'Plate by Plate',
          illustrationId: 'knight-armor',
          cameraFocus: 'center-zoom',
          widgetId: 'knight-armor-pieces',
          textAge8:
            'Later, armorers made steel plates shaped to fit the body. By the 1400s, some knights wore a whole suit of plate armor. It covered them from head to toe. Each piece had its own name, like the breastplate and the gauntlets.',
          textAge5:
            'Later, knights wore shiny metal plates from head to toe!',
        },
        {
          id: 'kn3-s3',
          title: 'Was Armor Too Heavy?',
          illustrationId: 'knight-armor',
          cameraFocus: 'right',
          textAge8:
            'A full suit of battle armor weighed about 15 to 25 kilograms (33 to 55 pounds). That is heavy, but the weight was spread over the whole body. A trained knight could walk, run, and climb onto a horse by himself. He did not need a crane!',
          textAge5:
            'Armor was heavy, but a strong knight could still walk, run, and hop on his horse!',
        },
        {
          id: 'kn3-s4',
          title: 'Who Is in There?',
          illustrationId: 'knight-armor',
          cameraFocus: 'left',
          textAge8:
            'With a helmet on, every knight looked alike. So knights painted bright pictures and colors on their shields. These designs are called coats of arms. Each family had its own. Experts called heralds kept track of them all.',
          textAge5:
            'Knights painted bright pictures on their shields, so everyone knew who was inside the armor!',
        },
      ],
      questions: [
        {
          id: 'kn3-q1',
          cardId: 'knight-chain-mail',
          type: 'multiple-choice',
          promptAge8: 'What was chain mail made of?',
          promptAge5: 'What was a chain mail shirt made of?',
          hintAge8: 'Think tiny, round, and linked.',
          hintAge5: 'Little circles!',
          options: [
            { id: 'a', labelAge8: 'Wool and feathers', labelAge5: 'Feathers', emoji: '🪶' },
            { id: 'b', labelAge8: 'Thousands of tiny linked iron rings', labelAge5: 'Tiny metal rings', emoji: '⛓️' },
            { id: 'c', labelAge8: 'Glass beads', labelAge5: 'Glass beads', emoji: '🔮' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Each tiny iron ring linked to four others.',
          explanationAge5: 'Yes! Tiny metal rings, jingle jingle!',
        },
        {
          id: 'kn3-q2',
          cardId: 'knight-armor-crane',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Knights in armor were so heavy they needed a crane to get on their horses.',
          promptAge5: 'Fact or Fib: Knights needed a crane to get on their horse.',
          correctBool: false,
          explanationAge8: 'Fib! That is a myth. A trained knight could climb onto his horse by himself.',
          explanationAge5: 'Fib! Knights hopped on by themselves!',
        },
        {
          id: 'kn3-q3',
          cardId: 'knight-coat-of-arms',
          type: 'multiple-choice',
          promptAge8: 'Why did knights paint coats of arms on their shields?',
          promptAge5: 'Why did knights paint their shields?',
          options: [
            { id: 'a', labelAge8: 'To keep the rain off', labelAge5: 'For the rain', emoji: '🌧️' },
            { id: 'b', labelAge8: 'So people could tell who was inside the armor', labelAge5: 'So people knew who they were', emoji: '🛡️' },
            { id: 'c', labelAge8: 'To make the shield lighter', labelAge5: 'To make it light', emoji: '🪶' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! A coat of arms showed which knight and family it was.',
          explanationAge5: 'Yes! So everyone knew who was in there!',
        },
        {
          id: 'kn3-q4',
          cardId: 'knight-day3-match',
          type: 'match',
          promptAge8: 'Match each piece of armor to the body part it protected!',
          promptAge5: 'Match the armor!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '⛑️',
              leftAge8: 'Helm',
              leftAge5: 'Helmet',
              rightAge8: 'Head',
              rightAge5: 'Head',
            },
            {
              id: 'm2',
              leftEmoji: '🧤',
              leftAge8: 'Gauntlets',
              leftAge5: 'Metal gloves',
              rightAge8: 'Hands',
              rightAge5: 'Hands',
            },
            {
              id: 'm3',
              leftEmoji: '🛡️',
              leftAge8: 'Breastplate',
              leftAge5: 'Chest plate',
              rightAge8: 'Chest',
              rightAge5: 'Chest',
            },
          ],
          explanationAge8: 'Armor Expert badge earned! Next, sit down for a feast in the great hall.',
          explanationAge5: 'Clank clank! You earned your Armor Expert badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🧲',
          title: 'Fitted Like a Suit',
          detailAge8:
            'The best plate armor was made to fit one person, like a tailored suit. Rich knights sent their measurements to famous armor makers in Italy and Germany.',
          detailAge5: 'Armor was made to fit just one person!',
        },
        {
          emoji: '🐎',
          title: 'Horse Armor Too',
          detailAge8:
            'Some warhorses wore armor called barding. A metal face guard called a shaffron protected the horse’s head.',
          detailAge5: 'Horses wore armor too!',
        },
        {
          emoji: '🦁',
          title: 'Lions on Shields',
          detailAge8:
            'Lions were a favorite picture on coats of arms. England’s royal coat of arms still shows three gold lions on red.',
          detailAge5: 'Lots of shields had lions on them. Roar!',
        },
      ],
    },
    // ================= DAY 4: LIFE IN A CASTLE =================
    {
      id: 'knight-day-4',
      dayNumber: 4,
      title: 'Life in a Castle',
      subtitle: 'The great hall, castle jobs, and a big feast',
      estimatedMinutes: 9,
      badgeEmoji: '🍗',
      badgeName: 'Feast Guest',
      locationLabel: 'The Great Hall',
      yearLabel: '1200s – 1400s',
      slides: [
        {
          id: 'kn4-s1',
          title: 'The Great Hall',
          illustrationId: 'knight-feast',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-high-table',
              x: 50,
              y: 34,
              emoji: '👑',
              label: 'The High Table',
              detailAge8:
                'The lord and lady sat at the high table on a raised platform. That way everyone could see them.',
              detailAge5: 'The lord and lady sat up high, at the special table!',
            },
            {
              id: 'hs-fireplace',
              x: 12,
              y: 50,
              emoji: '🔥',
              label: 'The Fire',
              detailAge8:
                'Stone castles were cold and drafty. A big fire kept the hall warm. Tapestries on the walls helped keep heat in.',
              detailAge5: 'Brr! A big fire kept the cold castle warm!',
            },
          ],
          vocab: {
            term: 'Trencher',
            pronunciation: 'TREN-chur',
            meaningAge8: 'A thick slice of stale bread used as a plate. After the meal, it was often given to the poor or to the dogs.',
            meaningAge5: 'A plate made of bread!',
          },
          textAge8:
            'The great hall was the biggest room in the castle. People ate, met, and sometimes slept there. The lord and lady sat at the high table. Everyone else sat at long tables below. The lord also judged arguments and met visitors in the hall.',
          textAge5:
            'The great hall was a giant room for eating and meeting. The lord and lady sat at the top table!',
          funFact: 'Tap the high table and the fire above to explore!',
        },
        {
          id: 'kn4-s2',
          title: 'Everyone Had a Job',
          illustrationId: 'knight-feast',
          cameraFocus: 'left',
          widgetId: 'knight-castle-jobs',
          textAge8:
            'A castle was like a small town. Cooks made the meals. The steward kept track of money and food. Blacksmiths fixed tools. Guards watched the walls. Many people worked hard so the castle ran smoothly.',
          textAge5:
            'Lots of people worked in a castle. Cooks, guards, and blacksmiths all helped!',
        },
        {
          id: 'kn4-s3',
          title: 'Time for a Feast!',
          illustrationId: 'knight-feast',
          cameraFocus: 'center-zoom',
          textAge8:
            'On special days, the castle had a feast. There might be roast meat, pies, fish, and sweet treats. Food was often spiced to show the lord was rich. People ate with knives, spoons, and their fingers. Forks were not common yet in England.',
          textAge5:
            'At a feast, people ate yummy pies and roast meat. They ate with their fingers!',
        },
        {
          id: 'kn4-s4',
          title: 'Fun in the Hall',
          illustrationId: 'knight-feast',
          cameraFocus: 'right',
          textAge8:
            'After dinner, there was fun. Musicians called minstrels sang songs and told stories. Jugglers and jesters made people laugh. Some people played board games like chess. Kids played games like blind man’s buff, a kind of tag.',
          textAge5:
            'After the feast, singers sang and jesters told jokes. Everybody laughed!',
        },
      ],
      questions: [
        {
          id: 'kn4-q1',
          cardId: 'knight-trencher',
          type: 'multiple-choice',
          promptAge8: 'What was a trencher?',
          promptAge5: 'What did people use as a plate?',
          hintAge8: 'You could eat it, but most people didn’t.',
          hintAge5: 'It was made of bread!',
          options: [
            { id: 'a', labelAge8: 'A gold cup', labelAge5: 'A gold cup', emoji: '🏆' },
            { id: 'b', labelAge8: 'A thick slice of bread used as a plate', labelAge5: 'A bread plate', emoji: '🍞' },
            { id: 'c', labelAge8: 'A long table', labelAge5: 'A table', emoji: '🪑' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! A trencher was a thick slice of stale bread used as a plate.',
          explanationAge5: 'Yes! A plate made of bread!',
        },
        {
          id: 'kn4-q2',
          cardId: 'knight-forks',
          type: 'true-false',
          promptAge8: 'Fact or Fib: People at a castle feast in England usually ate with forks.',
          promptAge5: 'Fact or Fib: People at the feast ate with forks.',
          correctBool: false,
          explanationAge8: 'Fib! They used knives, spoons, and fingers. Forks came into common use much later.',
          explanationAge5: 'Fib! They used their fingers!',
        },
        {
          id: 'kn4-q3',
          cardId: 'knight-minstrel',
          type: 'multiple-choice',
          promptAge8: 'Who sang songs and told stories in the great hall?',
          promptAge5: 'Who sang songs at the feast?',
          options: [
            { id: 'a', labelAge8: 'Minstrels', labelAge5: 'Minstrels', emoji: '🎶' },
            { id: 'b', labelAge8: 'Masons', labelAge5: 'Builders', emoji: '🧱' },
            { id: 'c', labelAge8: 'Squires', labelAge5: 'Squires', emoji: '🛡️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Minstrels played music and sang songs about heroes.',
          explanationAge5: 'Yes! Minstrels sang songs! La la la!',
        },
        {
          id: 'kn4-q4',
          cardId: 'knight-day4-match',
          type: 'match',
          promptAge8: 'Match each castle worker to the job!',
          promptAge5: 'Match each castle helper!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '📜',
              leftAge8: 'Steward',
              leftAge5: 'Steward',
              rightAge8: 'Kept track of money and food',
              rightAge5: 'Counted the money',
            },
            {
              id: 'm2',
              leftEmoji: '🔨',
              leftAge8: 'Blacksmith',
              leftAge5: 'Blacksmith',
              rightAge8: 'Made and fixed iron tools',
              rightAge5: 'Fixed metal tools',
            },
            {
              id: 'm3',
              leftEmoji: '🃏',
              leftAge8: 'Jester',
              leftAge5: 'Jester',
              rightAge8: 'Told jokes and made people laugh',
              rightAge5: 'Told jokes',
            },
          ],
          explanationAge8: 'Feast Guest badge earned! Next, grab a lance and head to the tournament.',
          explanationAge5: 'Yum! You earned your Feast Guest badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🦚',
          title: 'A Peacock Surprise',
          detailAge8:
            'For very fancy feasts, cooks sometimes roasted a peacock and then dressed it back up in its own colorful feathers to show it off.',
          detailAge5: 'Some cooks put feathers back on a cooked bird to look fancy!',
        },
        {
          emoji: '🧼',
          title: 'Wash Your Hands!',
          detailAge8:
            'Since people ate with their fingers, servants brought bowls of water and towels so guests could wash their hands before eating.',
          detailAge5: 'Servants brought water to wash hands before eating!',
        },
        {
          emoji: '🖼️',
          title: 'Warm Walls',
          detailAge8:
            'Rich lords hung big woven pictures called tapestries on the walls. They were beautiful, and they helped keep the cold out.',
          detailAge5: 'Big cloth pictures on the walls kept the castle warm!',
        },
      ],
    },
    // ================= DAY 5: TOURNAMENTS =================
    {
      id: 'knight-day-5',
      dayNumber: 5,
      title: 'The Tournament',
      subtitle: 'Jousting, banners, and the end of the castle age',
      estimatedMinutes: 9,
      badgeEmoji: '🏇',
      badgeName: 'Tournament Champion',
      locationLabel: 'The Tournament Field',
      yearLabel: '1100s – 1500s',
      slides: [
        {
          id: 'kn5-s1',
          title: 'Let the Joust Begin!',
          illustrationId: 'knight-tournament',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-tilt',
              x: 50,
              y: 64,
              emoji: '🪵',
              label: 'The Tilt Barrier',
              detailAge8:
                'Later jousts had a long wooden fence called a tilt. It kept the two horses from crashing into each other.',
              detailAge5: 'A long fence kept the horses apart!',
            },
            {
              id: 'hs-stands',
              x: 18,
              y: 30,
              emoji: '🚩',
              label: 'The Stands',
              detailAge8:
                'Lords and ladies watched from the stands. Bright banners showed each knight’s colors.',
              detailAge5: 'People cheered from the stands with bright flags!',
            },
          ],
          vocab: {
            term: 'Joust',
            pronunciation: 'JOWST',
            meaningAge8: 'A contest where two knights on horses charge at each other and try to hit the other knight with a long lance.',
            meaningAge5: 'Two knights on horses gallop at each other with long poles!',
          },
          textAge8:
            'Knights practiced and showed off at tournaments. These were big events with crowds and flags. The most famous contest was the joust. Two knights on horses charged at each other. Each tried to hit the other with a long lance.',
          textAge5:
            'At a tournament, two knights rode horses fast at each other. Crash! They hit with long poles!',
          funFact: 'Tap the wooden fence and the stands above to explore!',
        },
        {
          id: 'kn5-s2',
          title: 'Tournament Events',
          illustrationId: 'knight-tournament',
          cameraFocus: 'center-zoom',
          widgetId: 'knight-tournament-events',
          textAge8:
            'Early tournaments had a melee. That was a big pretend battle with lots of knights. Later, jousts became the main event. Knights used blunt lances made to break. Points were scored for good hits and broken lances.',
          textAge5:
            'Knights won points for good hits. Their poles were made to snap!',
        },
        {
          id: 'kn5-s3',
          title: 'Fame and Prizes',
          illustrationId: 'knight-tournament',
          cameraFocus: 'left',
          textAge8:
            'Winners could earn money, horses, or armor. They also earned fame. One famous knight, William Marshal, won many tournaments. He started with little money. He became one of the most powerful men in England.',
          textAge5:
            'Winners got prizes like horses and armor. Everybody cheered for them!',
        },
        {
          id: 'kn5-s4',
          title: 'The End of the Castle Age',
          illustrationId: 'knight-tournament',
          cameraFocus: 'right',
          textAge8:
            'In the 1400s, armies started using cannons. Cannonballs could smash castle walls. Soldiers with guns did not need years of training. Slowly, knights and castles became less important. But we still tell their stories today.',
          textAge5:
            'Later, cannons could knock down castle walls. Castles became places to visit instead!',
        },
      ],
      questions: [
        {
          id: 'kn5-q1',
          cardId: 'knight-joust',
          type: 'multiple-choice',
          promptAge8: 'In a joust, what did knights try to hit each other with?',
          promptAge5: 'What did knights hold in a joust?',
          hintAge8: 'It is a very long pole.',
          hintAge5: 'A long, long pole!',
          options: [
            { id: 'a', labelAge8: 'A long lance', labelAge5: 'A long pole', emoji: '🏇' },
            { id: 'b', labelAge8: 'A snowball', labelAge5: 'A snowball', emoji: '❄️' },
            { id: 'c', labelAge8: 'A fishing net', labelAge5: 'A net', emoji: '🎣' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Knights charged with long lances. Tournament lances were often blunt and made to break.',
          explanationAge5: 'Yes! A long pole called a lance!',
        },
        {
          id: 'kn5-q2',
          cardId: 'knight-cannons',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Cannons helped bring the age of castles to an end.',
          promptAge5: 'Fact or Fib: Cannons could knock down castle walls.',
          correctBool: true,
          explanationAge8: 'Fact! Cannonballs could smash stone walls, so castles were less safe.',
          explanationAge5: 'Fact! Boom! Down came the walls!',
        },
        {
          id: 'kn5-q3',
          cardId: 'knight-melee',
          type: 'multiple-choice',
          promptAge8: 'What was a melee at an early tournament?',
          promptAge5: 'What was a melee?',
          options: [
            { id: 'a', labelAge8: 'A cooking contest', labelAge5: 'Cooking', emoji: '🥧' },
            { id: 'b', labelAge8: 'A singing show', labelAge5: 'Singing', emoji: '🎤' },
            { id: 'c', labelAge8: 'A big pretend battle with many knights', labelAge5: 'A big pretend battle', emoji: '⚔️' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! A melee was a practice battle with lots of knights at once.',
          explanationAge5: 'Yes! A big pretend battle!',
        },
        {
          id: 'kn5-q4',
          cardId: 'knight-day5-order',
          type: 'order',
          promptAge8: 'Put these castle-age events in order, from earliest to latest!',
          promptAge5: 'Put these in order, first to last!',
          hintAge8: 'Dirt castles came first, cannons came last.',
          hintAge5: 'Dirt castles came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1066: Normans build dirt-and-wood castles', labelAge5: 'Dirt and wood castles', emoji: '🪵' },
            { id: 'o2', labelAge8: '1385: Bodiam Castle is built in a moat', labelAge5: 'Stone castle in a moat', emoji: '🏰' },
            { id: 'o3', labelAge8: '1400s: Cannons can smash castle walls', labelAge5: 'Cannons boom', emoji: '💥' },
          ],
          explanationAge8: 'Tournament Champion badge earned! You went from a dirt hill to a shining joust.',
          explanationAge5: 'You did it! You earned your Tournament Champion badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🎀',
          title: 'A Lady’s Favor',
          detailAge8:
            'A knight sometimes wore a ribbon or scarf from a lady he admired. It was called a favor, and he tied it to his arm or helmet.',
          detailAge5: 'A knight wore a lady’s ribbon for good luck!',
        },
        {
          emoji: '👑',
          title: 'A Jousting King',
          detailAge8:
            'King Henry VIII of England loved to joust. In 1536 he had a bad fall from his horse during a joust and was badly hurt.',
          detailAge5: 'A king named Henry loved jousting, but he fell off his horse!',
        },
        {
          emoji: '🎪',
          title: 'Jousting Today',
          detailAge8:
            'People still put on jousting shows today at fairs and castles, with costumes, horses, and cheering crowds.',
          detailAge5: 'You can still watch jousting shows today!',
        },
      ],
    },
  ],
};
