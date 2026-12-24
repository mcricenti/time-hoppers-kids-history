import type { HistorySegment } from '../../types/history';

export const texasHistorySegment: HistorySegment = {
  id: 'texas-history',
  title: 'History of Texas',
  era: '1500s – Present',
  yearsAgoLabel: '500+ years of Lone Star history',
  regionLabel: 'Texas • North America',
  subtitle: 'Caddo Friends, The Alamo, Cowboys, Spindletop & Space City',
  emoji: '🤠',
  themeColor: '#9a3412',
  accentColor: '#f59e0b',
  gradient: 'linear-gradient(135deg, #7c2d12 0%, #c2410c 52%, #f59e0b 100%)',
  heroIllustrationId: 'texas-alamo',
  descriptionAge8:
    'Saddle up for the story of the Lone Star State! Discover how the Caddo word for "friend" named Texas, explore the Alamo and the Republic of Texas, ride cattle trails with skilled vaqueros, watch the 1901 Spindletop oil gusher roar, and cheer inside Houston’s NASA Mission Control!',
  descriptionAge5:
    'Yeehaw! Zoom across big sunny Texas! Learn the friendship word that named Texas, visit the famous Alamo, ride with cowboys and Longhorn cows, see a giant oil fountain, and cheer for rockets in Houston!',
  missions: [
    {
      id: 'texas-day-1',
      dayNumber: 1,
      title: 'Caddo Villages & "Tejas"',
      subtitle: 'First Texans, friendship & Six Flags Over Texas',
      estimatedMinutes: 8,
      badgeEmoji: '🌾',
      badgeName: 'Tejas Friend',
      locationLabel: 'East Texas & Rio Grande',
      yearLabel: '1000s – 1700s',
      slides: [
        {
          id: 'tx1-s1',
          title: 'Texas Literally Means "Friend"!',
          illustrationId: 'texas-caddo',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-lodge',
              x: 34,
              y: 44,
              emoji: '🏡',
              label: 'Beehive Grass Lodges',
              detailAge8: 'Caddo builders bent tall wooden poles into graceful 40-foot domes and thatched them with thick prairie grass — cool in Texas summer and cozy in winter!',
              detailAge5: 'Caddo families built super tall, cozy round homes covered in prairie grass!',
            },
            {
              id: 'hs-pottery',
              x: 68,
              y: 72,
              emoji: '🏺',
              label: 'Swirl-Carved Pottery',
              detailAge8: 'Caddo artists were famous across North America for polishing dark clay bowls and engraving delicate spiral designs!',
              detailAge5: 'Caddo artists made shiny clay bowls with pretty swirl patterns carved on them!',
            },
            {
              id: 'hs-flowers',
              x: 22,
              y: 74,
              emoji: '🪻',
              label: 'Texas Bluebonnets',
              detailAge8: 'Bright bluebonnet wildflowers have bloomed across Texas meadows every spring for thousands of years!',
              detailAge5: 'Look at those pretty blue wildflowers — bluebonnets are the state flower of Texas!',
            },
          ],
          vocab: {
            term: 'Tejas (Taysha)',
            pronunciation: 'TAY-hahs',
            meaningAge8: 'The Caddo Indigenous word meaning "friends" or "allies", which Spanish explorers wrote as "Tejas" — becoming the name Texas!',
            meaningAge5: 'A special Caddo word meaning "friend" — and that is how Texas got its name!',
          },
          textAge8:
            'Long ago, before people from Europe came, Native nations lived in Texas. The Caddo grew crops in the east, where pine trees grow. The Karankawa lived by the coast. Apache and Comanche riders roamed the plains. The Caddo had a word, "taysha," that means "friend." From that word, the Spanish named the land "Tejas," or Texas!',
          textAge5:
            'Long ago, Native American tribes like the Caddo lived in peaceful villages in Texas. When visitors came, the Caddo said "taysha" — which means FRIEND — and that’s how Texas got its name!',
          funFact: 'Tap the glowing pins on the Caddo lodge, pottery, and bluebonnets above!',
        },
        {
          id: 'tx1-s2',
          title: 'Farms, Trails & Trade Across Texas',
          illustrationId: 'texas-caddo',
          cameraFocus: 'left',
          textAge8:
            'Caddo families grew the "Three Sisters" side by side. The three were tall corn, climbing beans, and leafy squash. The Caddo traded salt, turquoise, and bows. They walked old paths to trade. Later, those paths became big Texas roads, like El Camino Real!',
          textAge5:
            'Caddo farmers grew yummy corn, beans, and squash together and traded bowls and baskets with neighbors along sunny forest trails!',
        },
        {
          id: 'tx1-s3',
          title: 'Why Is It Called "Six Flags Over Texas"?',
          illustrationId: 'texas-caddo',
          cameraFocus: 'right',
          widgetId: 'texas-six-flags',
          textAge8:
            'Texas has one of the most colorful stories of any state! In 500 years, six flags flew over Texas. First came Spain and France, then Mexico. Next came the flag of Texas as its own country. Then Texas joined the United States.',
          textAge5:
            'Did you know SIX different flags have flown over Texas — including Texas’s very own country flag? Tap each flag below to see!',
        },
        {
          id: 'tx1-s4',
          title: 'Missions, Horses & Longhorns Arrive',
          illustrationId: 'texas-caddo',
          cameraFocus: 'center-zoom',
          textAge8:
            'Spanish settlers came to Texas in the 1600s and 1700s. They brought two animals that changed Texas forever. They brought fast horses and strong cattle. The cattle grew into wild Longhorns! The settlers built stone missions by rivers, too. One in San Antonio became world famous.',
          textAge5:
            'Spanish settlers brought horses and big-horned cattle to Texas, and built warm stone missions beside sparkling rivers!',
        },
      ],
      questions: [
        {
          id: 'tx1-q1',
          cardId: 'texas-name-friend',
          type: 'multiple-choice',
          promptAge8: 'What did the Caddo word "taysha" (which became "Tejas" and then "Texas") mean?',
          promptAge5: 'What happy word did the Caddo word "Tejas" (Texas) mean?',
          hintAge8: 'Think about the Word of the Day on Scene 1!',
          hintAge5: 'It’s what you call someone you love to play with!',
          options: [
            { id: 'a', labelAge8: 'Giant Mountain', labelAge5: 'Tall Mountain', emoji: '⛰️' },
            { id: 'b', labelAge8: 'Friend or Ally', labelAge5: 'Friend!', emoji: '🤝' },
            { id: 'c', labelAge8: 'Snowy River', labelAge5: 'Snowy River', emoji: '❄️' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Spot on! Even today, the official state motto of Texas is simply "Friendship" in honor of the Caddo word "taysha"!',
          explanationAge5:
            'Yay! Texas means FRIEND — and "Friendship" is still Texas’s official motto today!',
        },
        {
          id: 'tx1-q2',
          cardId: 'texas-own-country',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Before joining the United States in 1845, Texas was its own independent country (the Republic of Texas) for nearly 10 years.',
          promptAge5: 'Fact or Fib: Texas used to be its very own independent country before becoming a U.S. state!',
          correctBool: true,
          explanationAge8:
            'Fact! From 1836 to 1845, the Republic of Texas had its own president (Sam Houston), its own money, and embassies in Europe!',
          explanationAge5:
            'Fact! For almost 10 years, Texas was its own country with its own Lone Star flag!',
        },
        {
          id: 'tx1-q3',
          cardId: 'texas-caddo-homes',
          type: 'multiple-choice',
          promptAge8: 'What kind of homes did East Texas Caddo families build out of bent poles and thick prairie grass?',
          promptAge5: 'What shape were the cozy prairie-grass homes built by Caddo families?',
          options: [
            { id: 'a', labelAge8: 'Tall beehive-shaped grass dome lodges', labelAge5: 'Tall round beehive domes!', emoji: '🏡' },
            { id: 'b', labelAge8: 'Ice block igloos', labelAge5: 'Snowy igloos', emoji: '🧊' },
            { id: 'c', labelAge8: 'Floating bamboo houseboats', labelAge5: 'Houseboats', emoji: '⛵' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Right! Those 40-foot thatched beehive lodges stayed naturally breezy in hot summers and warm around a center hearth in winter.',
          explanationAge5:
            'Yes! Tall, cozy round beehive homes thatched with prairie grass!',
        },
        {
          id: 'tx1-q4',
          cardId: 'texas-day1-match',
          type: 'match',
          promptAge8: 'Match each early Texas clue to its story!',
          promptAge5: 'Match each early Texas picture!',
          matchPairs: [
            {
              id: 't1m1',
              leftEmoji: '🤝',
              leftAge8: 'Caddo "Taysha"',
              leftAge5: 'Word "Tejas"',
              rightAge8: 'Means "friend" — gave Texas its name & motto',
              rightAge5: 'Means "friend" — named Texas!',
            },
            {
              id: 't1m2',
              leftEmoji: '🌽',
              leftAge8: 'Three Sisters Crops',
              leftAge5: 'Caddo Farm Food',
              rightAge8: 'Corn, beans & squash grown together',
              rightAge5: 'Yummy corn, beans & squash',
            },
            {
              id: 't1m3',
              leftEmoji: '⭐',
              leftAge8: 'Six Flags Over Texas',
              leftAge5: 'Six Flags',
              rightAge8: 'Spain, France, Mexico, Republic of Texas, USA & more',
              rightAge5: 'Different flags that flew over Texas',
            },
          ],
          explanationAge8:
            'Awesome start to your Lone Star adventure!',
          explanationAge5:
            'Yeehaw! You earned your Tejas Friend badge!',
        },
      ],
    },
    {
      id: 'texas-day-2',
      dayNumber: 2,
      title: 'The Alamo & Lone Star Independence',
      subtitle: 'San Antonio’s famous mission & the Republic of Texas (1836)',
      estimatedMinutes: 9,
      badgeEmoji: '⭐',
      badgeName: 'Lone Star Scout',
      locationLabel: 'San Antonio & San Jacinto',
      yearLabel: 'Spring 1836',
      slides: [
        {
          id: 'tx2-s1',
          title: 'A 300-Year-Old Limestone Mission',
          illustrationId: 'texas-alamo',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-facade',
              x: 50,
              y: 34,
              emoji: '🏛️',
              label: 'Famous Curved Top!',
              detailAge8: 'Fun surprise: the Alamo’s iconic curved bell-shaped top wasn’t built until 1850 — 14 years AFTER the 1836 battle — when the U.S. Army repaired the roof!',
              detailAge5: 'Look at that famous wavy stone top — builders added that pretty curve later when fixing the roof!',
            },
            {
              id: 'hs-flag',
              x: 78,
              y: 26,
              emoji: '⭐',
              label: 'The Lone Star Flag',
              detailAge8: 'One single bright white star on blue stands for Texas’s independent spirit: Blue = Loyalty, White = Purity, Red = Bravery!',
              detailAge5: 'That one big white star is why Texas is called the Lone Star State!',
            },
          ],
          vocab: {
            term: 'Republic',
            pronunciation: 'ree-PUB-lik',
            meaningAge8: 'An independent country governed by elected leaders and citizens rather than a king or queen.',
            meaningAge5: 'An independent country where people pick their own president and leaders!',
          },
          textAge8:
            'The Alamo was built in 1718 as a church and a home. Later, Spanish soldiers lived there. They came from a town called Álamo de Parras. People called them "the Alamo company." That is most likely how the Alamo got its name. ("Álamo" is also the Spanish word for a kind of tree, the cottonwood.) In 1836, Texans wanted to be free from Mexico. Its ruler was General Santa Anna.',
          textAge5:
            'In San Antonio stands a famous old stone building called the Alamo! It got its name from soldiers who came from a town called Álamo. In 1836, Texans stood together hoping to start their own free country.',
          funFact: 'Tap the Alamo’s curved top and the Lone Star flag above for cool secrets!',
        },
        {
          id: 'tx2-s2',
          title: 'Trace the 1836 Independence Trail!',
          illustrationId: 'texas-alamo',
          cameraFocus: 'left',
          widgetId: 'texas-timeline-1836',
          textAge8:
            'For 13 days in 1836, about 200 brave fighters held the Alamo. Davy Crockett was one of them. So were William B. Travis and Juan Seguín. At the same time, Texas leaders met. On March 2, they signed a paper that said Texas was free. They called it the Texas Declaration of Independence!',
          textAge5:
            'For 13 days, brave helpers like Davy Crockett and Juan Seguín defended the Alamo, giving Texas leaders time to sign Texas Independence on March 2, 1836!',
        },
        {
          id: 'tx2-s3',
          title: '"Remember the Alamo!" at San Jacinto',
          illustrationId: 'texas-alamo',
          cameraFocus: 'right',
          textAge8:
            'The Alamo fell on March 6. But the brave fight brought Texans together. Six weeks later, Sam Houston led a surprise attack. It was April 21, 1836. The fight was near the San Jacinto River. His men shouted "Remember the Alamo!" They won freedom for Texas in just 18 minutes.',
          textAge5:
            'Six weeks later, leader Sam Houston and his team won a super fast 18-minute victory at San Jacinto shouting "Remember the Alamo!" — and Texas became free!',
        },
        {
          id: 'tx2-s4',
          title: 'President Sam Houston & The Lone Star',
          illustrationId: 'texas-alamo',
          cameraFocus: 'center-zoom',
          textAge8:
            'Texans picked Sam Houston as their first President. Their country was called the Republic of Texas. Later, the big city of Houston was named for him! In 1845, Texas joined the United States as the 28th state. Texas kept its Lone Star flag.',
          textAge5:
            'Sam Houston became the very first President of Texas — and the big city of Houston is named after him! Later in 1845, Texas became the 28th U.S. state!',
        },
      ],
      questions: [
        {
          id: 'tx2-q1',
          cardId: 'texas-alamo-city',
          type: 'multiple-choice',
          promptAge8: 'In which Texas city can you visit the historic limestone Alamo mission today?',
          promptAge5: 'Which Texas city is home to the famous Alamo?',
          options: [
            { id: 'a', labelAge8: 'San Antonio', labelAge5: 'San Antonio!', emoji: '🏛️' },
            { id: 'b', labelAge8: 'New York City', labelAge5: 'New York City', emoji: '🗽' },
            { id: 'c', labelAge8: 'Cairo', labelAge5: 'Cairo', emoji: '🔺' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Right! The Alamo stands right in the heart of downtown San Antonio, visited by millions of families every year.',
          explanationAge5:
            'Yes! You can visit the Alamo in San Antonio, Texas!',
        },
        {
          id: 'tx2-q2',
          cardId: 'texas-sam-houston',
          type: 'multiple-choice',
          promptAge8: 'Who led the 18-minute victory at San Jacinto and became the first President of the Republic of Texas?',
          promptAge5: 'Which Texas hero won at San Jacinto and had the big city of Houston named after him?',
          options: [
            { id: 'a', labelAge8: 'Howard Carter', labelAge5: 'King Tut', emoji: '👑' },
            { id: 'b', labelAge8: 'Sam Houston', labelAge5: 'Sam Houston!', emoji: '⭐' },
            { id: 'c', labelAge8: 'Captain Edward Smith', labelAge5: 'Captain Smith', emoji: '🚢' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Yes! Sam Houston served as General, President of the Republic of Texas, U.S. Senator, and Governor of Texas!',
          explanationAge5:
            'You got it! Sam Houston — first President of Texas!',
        },
        {
          id: 'tx2-q3',
          cardId: 'texas-alamo-meaning',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Alamo most likely got its name from Spanish soldiers who came from a town called Álamo de Parras.',
          promptAge5: 'Fact or Fib: Texas is nicknamed the "Lone Star State" because its flag has one big white star.',
          correctBool: true,
          explanationAge8:
            'Fact! Soldiers from Álamo de Parras were stationed there starting around 1803, and people called them "the Alamo company." Some people think cottonwood trees (álamos in Spanish) gave the name, but the soldiers are the more likely reason.',
          explanationAge5:
            'Fact! One single bright white star gives Texas the nickname "The Lone Star State"!',
        },
        {
          id: 'tx2-q4',
          cardId: 'texas-day2-match',
          type: 'match',
          promptAge8: 'Match each 1836 Texas Independence milestone to what happened!',
          promptAge5: 'Match each 1836 Texas clue!',
          matchPairs: [
            {
              id: 'a1',
              leftEmoji: '🏛️',
              leftAge8: 'The Alamo (13 Days)',
              leftAge5: 'The Alamo',
              rightAge8: 'Inspired all of Texas with brave 13-day stand',
              rightAge5: 'Famous stone mission in San Antonio',
            },
            {
              id: 'a2',
              leftEmoji: '📜',
              leftAge8: 'March 2, 1836',
              leftAge5: 'Independence Day',
              rightAge8: 'Texas Declaration of Independence signed',
              rightAge5: 'Leaders signed Texas Independence!',
            },
            {
              id: 'a3',
              leftEmoji: '⭐',
              leftAge8: 'San Jacinto (18 Minutes)',
              leftAge5: 'Sam Houston’s Victory',
              rightAge8: 'Sam Houston’s victory creating Republic of Texas',
              rightAge5: 'Won Texas freedom shouting "Remember the Alamo!"',
            },
          ],
          explanationAge8:
            'Lone Star Scout badge earned! You know the full story of 1836.',
          explanationAge5:
            'Yeehaw! Awesome matching!',
        },
      ],
    },
    {
      id: 'texas-day-3',
      dayNumber: 3,
      title: 'Vaqueros, Cowboys & Longhorn Trails',
      subtitle: 'Who invented cowboy gear & life on the Chisholm Trail',
      estimatedMinutes: 8,
      badgeEmoji: '🐎',
      badgeName: 'Trail Boss',
      locationLabel: 'The Chisholm Trail',
      yearLabel: '1860s – 1880s',
      slides: [
        {
          id: 'tx3-s1',
          title: 'The Original Cowboys Were Vaqueros!',
          illustrationId: 'texas-cowboys',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-longhorn',
              x: 42,
              y: 66,
              emoji: '🐂',
              label: '6-Foot Horn Span!',
              detailAge8: 'Texas Longhorns could grow horns stretching 6 to 7 feet from tip to tip — protecting them from coyotes and wolves on the wild prairie!',
              detailAge5: 'Whoa! Longhorn cows had giant curved horns wider than a grown-up’s stretched-out arms!',
            },
            {
              id: 'hs-wagon',
              x: 80,
              y: 58,
              emoji: '🍳',
              label: 'Charles Goodnight’s Chuckwagon',
              detailAge8: 'Texas rancher Charles Goodnight invented the rolling kitchen "chuckwagon" in 1866 — serving hot biscuits, beans, and stew to hungry trail riders!',
              detailAge5: 'The rolling chuckwagon was a kitchen on wheels that cooked warm biscuits and beans over campfires!',
            },
          ],
          vocab: {
            term: 'Vaquero',
            pronunciation: 'vah-KAIR-oh',
            meaningAge8: 'From the Spanish word "vaca" (cow) — the skilled Mexican and Spanish ranch riders who invented lassos, rodeos, saddles, and cattle herding!',
            meaningAge5: 'The super-skilled Mexican horseback riders who invented cowboy lassos, hats, and rodeos!',
          },
          textAge8:
            'Did you know cowboy life started with Mexican ranch experts? They were called vaqueros. We still use many of their words, like rodeo, lasso, lariat, ranch, mustang, and chaps. All of these words came from the vaqueros. They taught Texas ranchers how to rope and herd wild cattle!',
          textAge5:
            'Before there were American cowboys, super-skilled Mexican riders called vaqueros invented lassos, rodeos, and ranch riding — and taught Texas cowboys how to herd giant Longhorn cows!',
          funFact: 'Tap the giant Longhorn horns and the rolling chuckwagon above!',
        },
        {
          id: 'tx3-s2',
          title: 'Inspect the Cowboy Gear Locker!',
          illustrationId: 'texas-cowboys',
          cameraFocus: 'left',
          widgetId: 'texas-vaquero-gear',
          textAge8:
            'Every piece of cowboy clothing was a useful tool! Wide hats blocked the hot sun. Bandanas kept out thick dust. Leather chaps blocked cactus needles. High-heeled boots kept feet from slipping through the stirrups.',
          textAge5:
            'Cowboy hats, scarves, boots, and ropes weren’t just for looking cool — every piece helped keep riders safe from sun, dust, and prickly cacti!',
        },
        {
          id: 'tx3-s3',
          title: '1,000 Miles Up the Chisholm Trail',
          illustrationId: 'texas-cowboys',
          cameraFocus: 'right',
          textAge8:
            'After 1865, millions of wild Longhorns roamed Texas. But trains did not reach the ranches yet. So teams of 10 to 12 cowboys moved the cattle. The riders were White, Black, Tejano, and Native American. They worked side by side. They led herds of 2,500 cattle up to 1,000 miles north. They took the Chisholm Trail to train towns in Kansas!',
          textAge5:
            'Teams of cowboys rode hundreds of miles north along the Chisholm Trail guiding giant herds of Longhorns to waiting train stations!',
        },
        {
          id: 'tx3-s4',
          title: 'Singing Lullabies to Calm the Herd!',
          illustrationId: 'texas-cowboys',
          cameraFocus: 'center-zoom',
          textAge8:
            'What scared cowboys most at night? A sudden thunderstorm. It could make 2,500 Longhorns stampede! So night riders rode slowly in wide circles under the stars. They sang soft, slow songs to keep the cattle calm and sleepy.',
          textAge5:
            'At night under the bright Texas stars, cowboys actually sang gentle lullaby songs to the Longhorn cows so thunder wouldn’t scare them!',
        },
      ],
      questions: [
        {
          id: 'tx3-q1',
          cardId: 'texas-vaqueros',
          type: 'multiple-choice',
          promptAge8: 'Which skilled ranching pioneers invented lassos, rodeos, and chaps — and gave us the words "ranch" and "mustang"?',
          promptAge5: 'Who were the skilled Mexican horseback riders who invented cowboy lassos and rodeos?',
          options: [
            { id: 'a', labelAge8: 'Vaqueros', labelAge5: 'Vaqueros!', emoji: '🤠' },
            { id: 'b', labelAge8: 'Egyptian Scribes', labelAge5: 'Pyramid Builders', emoji: '🪶' },
            { id: 'c', labelAge8: 'Ocean Liner Captains', labelAge5: 'Ship Captains', emoji: '⚓' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! "Vaquero" comes from "vaca" (Spanish for cow) — and their horse-training and roping skills shaped all of Western cowboy life.',
          explanationAge5:
            'Right! Vaqueros invented lassos, rodeos, and so many cowboy skills!',
        },
        {
          id: 'tx3-q2',
          cardId: 'texas-chuckwagon',
          type: 'multiple-choice',
          promptAge8: 'What did Texas rancher Charles Goodnight invent in 1866 to feed hungry cowboys on long cattle drives?',
          promptAge5: 'What was the rolling kitchen-on-wheels that cooked biscuits and beans on the cattle trail?',
          options: [
            { id: 'a', labelAge8: 'The microwave oven', labelAge5: 'A pizza delivery drone', emoji: '🍕' },
            { id: 'b', labelAge8: 'The rolling chuckwagon kitchen', labelAge5: 'The Chuckwagon!', emoji: '🍳' },
            { id: 'c', labelAge8: 'A floating ice cream barge', labelAge5: 'An ice cream boat', emoji: '🍦' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Spot on! Goodnight modified a sturdy army wagon with a fold-down kitchen cabinet ("chuck box") at the back so cooks could feed riders anywhere on the prairie!',
          explanationAge5:
            'Yum! The chuckwagon carried flour, beans, water barrels, and cast-iron skillets across the prairie!',
        },
        {
          id: 'tx3-q3',
          cardId: 'texas-singing-cows',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Night-watch cowboys sang quiet songs while circling the herd to keep Longhorn cattle calm and prevent stampedes.',
          promptAge5: 'Fact or Fib: Cowboys sang gentle songs under the stars to keep their Longhorn cows calm at night!',
          correctBool: true,
          explanationAge8:
            'Fact! Familiar human voices reassured nervous cattle in the dark so sudden coyote howls or lightning wouldn’t spark a stampede.',
          explanationAge5:
            'Fact! Night-time cowboy lullabies kept the whole herd calm and cozy!',
        },
        {
          id: 'tx3-q4',
          cardId: 'texas-day3-match',
          type: 'match',
          promptAge8: 'Match each cowboy tool to its clever trail purpose!',
          promptAge5: 'Match each piece of cowboy gear!',
          matchPairs: [
            {
              id: 'c1',
              leftEmoji: '🧣',
              leftAge8: 'Bandana Scarf',
              leftAge5: 'Neck Scarf',
              rightAge8: 'Blocked thick prairie dust kicked up by 2,500 cattle',
              rightAge5: 'Kept dusty trail clouds out of noses',
            },
            {
              id: 'c2',
              leftEmoji: '🪢',
              leftAge8: 'Lariat (Lasso)',
              leftAge5: 'Lasso Rope',
              rightAge8: 'Braided rope invented by vaqueros to catch stray calves',
              rightAge5: 'Rope loop for catching stray calves',
            },
            {
              id: 'c3',
              leftEmoji: '🥾',
              leftAge8: 'Leather Chaps',
              leftAge5: 'Leather Leg Guards',
              rightAge8: 'Protected riders’ legs from thorny brush & cacti',
              rightAge5: 'Protected legs from prickly cacti',
            },
          ],
          explanationAge8:
            'Trail Boss badge earned! You’re ready for the open prairie!',
          explanationAge5:
            'Yeehaw! Great matching, Trail Boss!',
        },
      ],
    },
    {
      id: 'texas-day-4',
      dayNumber: 4,
      title: 'Spindletop Gusher & Boomtowns!',
      subtitle: 'January 10, 1901 — the day oil changed the modern world',
      estimatedMinutes: 8,
      badgeEmoji: '⛽',
      badgeName: 'Boomtown Engineer',
      locationLabel: 'Beaumont, Texas',
      yearLabel: 'January 10, 1901',
      slides: [
        {
          id: 'tx4-s1',
          title: 'The Dreamer Nobody Believed',
          illustrationId: 'texas-spindletop',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-gusher',
              x: 48,
              y: 26,
              emoji: '💥',
              label: '150-Foot Fountain!',
              detailAge8: 'The Lucas Gusher shot oil 150 feet into the air — taller than a 12-story building — pouring 100,000 barrels a day for 9 straight days before engineers capped it!',
              detailAge5: 'WHOOSH! The giant oil fountain shot 150 feet high — way taller than a giant oak tree!',
            },
            {
              id: 'hs-derrick',
              x: 48,
              y: 62,
              emoji: '🏗️',
              label: 'Rotary Mud-Drilling Trick',
              detailAge8: 'When quicksand kept collapsing their drill hole, the Hamill brothers pumped muddy water down the pipe to plaster the walls solid — an invention still used worldwide!',
              detailAge5: 'Clever builders used thick mud to keep their deep drill tunnel from caving in!',
            },
          ],
          vocab: {
            term: 'Boomtown',
            pronunciation: 'BOOM-town',
            meaningAge8: 'A quiet town that suddenly explodes in population and buildings almost overnight after a major discovery like oil or gold.',
            meaningAge5: 'A sleepy little town that suddenly grows super huge and busy almost overnight!',
          },
          textAge8:
            'Near Beaumont, Texas, there was a grassy mound called Spindletop Hill. Smelly sulfur gas bubbled up from springs there. Patillo Higgins made bricks for a living. He was sure an ocean of oil lay deep under the hill. Experts who study rocks laughed and told him to give up!',
          textAge5:
            'In Texas, a determined dreamer named Patillo Higgins believed giant treasure — oil — was hiding deep under Spindletop Hill, even when everyone told him to quit!',
          funFact: 'Tap the gushing oil fountain and wooden tower above to see how engineers did it!',
        },
        {
          id: 'tx4-s2',
          title: 'ROAR! January 10, 1901!',
          illustrationId: 'texas-spindletop',
          cameraFocus: 'top',
          simId: 'texas-gusher',
          textAge8:
            'Higgins teamed up with engineer Anthony Lucas. Brothers Al and Curt Hamill did the drilling. On January 10, 1901, they reached 1,139 feet down. The ground rumbled like a freight train. Six tons of iron pipe shot up! Then a roaring 150-foot fountain of oil burst into the sky.',
          textAge5:
            'On January 10, 1901, after drilling more than 1,000 feet down — WHOOSH! The ground rumbled and a 150-foot fountain of "Black Gold" oil blasted high into the sunny sky!',
        },
        {
          id: 'tx4-s3',
          title: 'How Big Is Texas Anyway?',
          illustrationId: 'texas-spindletop',
          cameraFocus: 'right',
          widgetId: 'texas-size-compare',
          textAge8:
            'Within weeks, sleepy Beaumont grew from 9,000 people to 50,000! It was a true Texas boomtown. Cheap Texas fuel helped run Henry Ford’s new cars. It also ran planes, trains, and ships. Texas went from a farm state to a modern powerhouse.',
          textAge5:
            'Thousands of people rushed to Beaumont! That Texas oil made fuel for the very first cars, trains, and airplanes — helping build huge modern Texas cities!',
        },
        {
          id: 'tx4-s4',
          title: 'From Oil Wells to Wind & Solar Energy',
          illustrationId: 'texas-spindletop',
          cameraFocus: 'left',
          textAge8:
            'Spindletop was more than 100 years ago. Today, Texas still leads the nation in energy. It leads in oil and natural gas. Texas is also #1 for wind power. Giant wind turbines spin across the West Texas plains. Big sunny solar farms are growing too!',
          textAge5:
            'Today, Texas still makes more energy than any other state — now using thousands of giant white wind turbines and sunny solar panels too!',
        },
      ],
      questions: [
        {
          id: 'tx4-q1',
          cardId: 'texas-spindletop-event',
          type: 'multiple-choice',
          promptAge8: 'What astonishing event happened on Spindletop Hill near Beaumont, Texas on January 10, 1901?',
          promptAge5: 'What blasted 150 feet into the sky at Spindletop Hill in 1901?',
          options: [
            { id: 'a', labelAge8: 'A 150-foot oil gusher launched the modern Texas energy boom', labelAge5: 'A giant 150-foot fountain of oil!', emoji: '⛽' },
            { id: 'b', labelAge8: 'The very first rocket launched to Mars', labelAge5: 'A giant dinosaur egg hatched', emoji: '🦕' },
            { id: 'c', labelAge8: 'A snowy glacier slid across the prairie', labelAge5: 'A giant waterfall of lemonade', emoji: '🍋' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! The Lucas Gusher at Spindletop produced more oil in one day than all other U.S. wells combined, sparking the age of affordable cars and planes!',
          explanationAge5:
            'WHOOSH! That giant 150-foot oil fountain turned Beaumont into a bustling boomtown!',
        },
        {
          id: 'tx4-q2',
          cardId: 'texas-size-fact',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Texas is so enormous that the entire country of France could fit inside its borders.',
          promptAge5: 'Fact or Fib: Texas is the second-biggest state in the United States — even bigger than the whole country of France!',
          correctBool: true,
          explanationAge8:
            'Fact! At 268,596 square miles, Texas is larger than France and second only to Alaska among U.S. states.',
          explanationAge5:
            'Fact! Everything really IS bigger in Texas!',
        },
        {
          id: 'tx4-q3',
          cardId: 'texas-clean-energy',
          type: 'multiple-choice',
          promptAge8: 'Besides oil, what renewable energy source does Texas produce MORE of than any other U.S. state today?',
          promptAge5: 'What giant spinning machines across sunny West Texas make clean electricity today?',
          options: [
            { id: 'a', labelAge8: 'Volcano lava turbines', labelAge5: 'Volcano machines', emoji: '🌋' },
            { id: 'b', labelAge8: 'Wind power from thousands of spinning wind turbines', labelAge5: 'Giant spinning wind turbines!', emoji: '🌬️' },
            { id: 'c', labelAge8: 'Iceberg melting generators', labelAge5: 'Snowflake fans', emoji: '❄️' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Correct! Breezy West Texas plains host more wind turbines than anywhere else in the United States, plus rapidly growing solar power.',
          explanationAge5:
            'Yes! Thousands of giant white wind turbines spin in the Texas breeze to light up homes!',
        },
        {
          id: 'tx4-q4',
          cardId: 'texas-day4-match',
          type: 'match',
          promptAge8: 'Match each Spindletop discovery to what made it famous!',
          promptAge5: 'Match each Texas boomtown clue!',
          matchPairs: [
            {
              id: 'sp1',
              leftEmoji: '💡',
              leftAge8: 'Patillo Higgins',
              leftAge5: 'Dreamer Patillo Higgins',
              rightAge8: 'Never gave up believing oil lay under Spindletop Hill',
              rightAge5: 'Believed treasure lay under the hill',
            },
            {
              id: 'sp2',
              leftEmoji: '🏘️',
              leftAge8: 'Boomtown Beaumont',
              leftAge5: 'Boomtown',
              rightAge8: 'Grew from 9,000 to 50,000 people in just weeks',
              rightAge5: 'Sleepy town that grew huge overnight',
            },
            {
              id: 'sp3',
              leftEmoji: '🌬️',
              leftAge8: 'Modern Texas Energy',
              leftAge5: 'Texas Wind Turbines',
              rightAge8: '#1 in the U.S. for spinning wind power too!',
              rightAge5: 'Makes clean electricity from the wind!',
            },
          ],
          explanationAge8:
            'Boomtown Engineer badge unlocked!',
          explanationAge5:
            'Awesome job, Boomtown Engineer!',
        },
      ],
    },
    {
      id: 'texas-day-5',
      dayNumber: 5,
      title: '"Houston, The Eagle Has Landed!"',
      subtitle: 'NASA Space City & Texas State Symbols',
      estimatedMinutes: 9,
      badgeEmoji: '🛰️',
      badgeName: 'Space City Star',
      locationLabel: 'Houston, Texas',
      yearLabel: '1961 – Today',
      slides: [
        {
          id: 'tx5-s1',
          title: 'Welcome to "Space City," Houston!',
          illustrationId: 'texas-space',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-screen',
              x: 52,
              y: 30,
              emoji: '🌕',
              label: 'Giant Trajectory Map',
              detailAge8: 'The glowing wall display tracked every astronaut’s exact speed, altitude, and orbit across 238,900 miles of space in real time!',
              detailAge5: 'This giant glowing map showed where the rocket was flying between Earth and the Moon!',
            },
            {
              id: 'hs-flight',
              x: 36,
              y: 68,
              emoji: '🎧',
              label: 'CAPCOM Radio Headset',
              detailAge8: 'Only ONE person in Mission Control — another astronaut called CAPCOM — talked directly by radio to the crew in space so instructions stayed crystal clear!',
              detailAge5: 'One special astronaut on the radio headphones talked directly to the crew flying in space!',
            },
          ],
          vocab: {
            term: 'Mission Control',
            pronunciation: 'MISH-un kun-TROL',
            meaningAge8: 'The nerve center at NASA’s Johnson Space Center in Houston where flight directors monitor spacecraft computers, oxygen, and orbits 24/7.',
            meaningAge5: 'The super-smart NASA team room in Houston that watches over astronauts and guides rockets safely!',
          },
          textAge8:
            'In 1961, NASA picked Houston, Texas, to build a big space center. Today it is called the Johnson Space Center. That is why Houston’s nickname is "Space City"! Astronauts train there in a giant pool. It helps them get ready for zero gravity. Mission Control there guides every U.S. human spaceflight.',
          textAge5:
            'In 1961, NASA built its famous Astronaut Headquarters and Mission Control right in Houston, Texas — giving Houston the cool nickname "Space City!"',
          funFact: 'Tap the glowing wall map and radio headset above to explore Mission Control!',
        },
        {
          id: 'tx5-s2',
          title: 'The First Word of the Landing Message!',
          illustrationId: 'texas-space',
          cameraFocus: 'center-zoom',
          textAge8:
            'On July 20, 1969, Apollo 11 landed on the Moon. Buzz Aldrin called out "Contact light!" as the lander touched down. Then Neil Armstrong sent the big news. His message started with one word: "Houston." He said, "Houston, Tranquility Base here. The Eagle has landed." People in Mission Control in Texas cheered.',
          textAge5:
            'When astronauts landed on the Moon in 1969, their big "We landed!" message started with the word "HOUSTON!" Everyone in Texas cheered!',
        },
        {
          id: 'tx5-s3',
          title: 'Explore Texas’s Coolest State Symbols!',
          illustrationId: 'texas-space',
          cameraFocus: 'left',
          widgetId: 'texas-symbols-explorer',
          textAge8:
            'Texas history runs from old Caddo villages to astronauts circling Earth. It mixes old frontier ways with new science. The state symbols tell that story too. Look for the bluebonnet flower. Look for the mockingbird that sings. And find the armadillo with its hard shell!',
          textAge5:
            'Texas is full of awesome symbols — bluebonnet flowers, singing mockingbirds, bouncy little armadillos, and rockets! Tap each one below!',
        },
        {
          id: 'tx5-s4',
          title: 'Next Stop: Back to the Moon & Mars!',
          illustrationId: 'texas-space',
          cameraFocus: 'right',
          textAge8:
            'Today, teams in Houston and all over Texas help guide the Space Station. They train the next Artemis Moon astronauts. They build new rockets that can fly again and again. They build these rockets on the Texas Gulf Coast. They will help us go even farther into space!',
          textAge5:
            'Today, Texas space teams are still watching over the Space Station and helping build brand-new rockets to visit the Moon and Mars!',
        },
      ],
      questions: [
        {
          id: 'tx5-q1',
          cardId: 'texas-houston-moon-word',
          type: 'multiple-choice',
          promptAge8: 'Which Texas city’s name was the first word of Neil Armstrong’s "The Eagle has landed" message in 1969?',
          promptAge5: 'Which Texas city has NASA’s famous Mission Control?',
          options: [
            { id: 'a', labelAge8: 'El Paso', labelAge5: 'El Paso', emoji: '🏜️' },
            { id: 'b', labelAge8: 'Houston', labelAge5: 'Houston!', emoji: '🛰️' },
            { id: 'c', labelAge8: 'Amarillo', labelAge5: 'Amarillo', emoji: '🌾' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Yes! "Houston, Tranquility Base here. The Eagle has landed!" made Houston famous across the entire planet.',
          explanationAge5:
            'HOUSTON! Space City guided the astronauts all the way to the Moon and back!',
        },
        {
          id: 'tx5-q2',
          cardId: 'texas-timeline-full',
          type: 'order',
          promptAge8: 'Put these big chapters of Texas History in order from OLDEST to NEWEST!',
          promptAge5: 'Put Texas History in order from 1st to 3rd!',
          orderItems: [
            { id: 'txo1', labelAge8: 'Caddo villages greet visitors with "taysha" (1500s)', labelAge5: 'Caddo villages say "Tejas" (friend)', emoji: '🌾' },
            { id: 'txo2', labelAge8: 'The Alamo & Republic of Texas independence (1836)', labelAge5: 'The Alamo & Lone Star Independence', emoji: '⭐' },
            { id: 'txo3', labelAge8: 'Houston Mission Control guides Moon landing (1969)', labelAge5: 'Houston Mission Control guides astronauts!', emoji: '🛰️' },
          ],
          explanationAge8:
            'Master Texas Historian! From Caddo "taysha" villages to 1836 independence to Houston’s 1969 Space City triumph!',
          explanationAge5:
            'Yeehaw! First Caddo friends, then the Alamo, and later Houston’s Space Control!',
        },
        {
          id: 'tx5-q3',
          cardId: 'texas-bluebonnet',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The bright blue-purple Bluebonnet is the official state flower of Texas, and the nine-banded Armadillo is the small state mammal.',
          promptAge5: 'Fact or Fib: The pretty blue Bluebonnet is the official state flower of Texas!',
          correctBool: true,
          explanationAge8:
            'Fact! Every spring, families across Texas take photos beside rolling fields of blooming bluebonnets.',
          explanationAge5:
            'Fact! Bright bluebonnets paint Texas meadows blue every spring!',
        },
        {
          id: 'tx5-q4',
          cardId: 'texas-day5-match',
          type: 'match',
          promptAge8: 'Match each iconic Texas symbol or place to its claim to fame!',
          promptAge5: 'Match each Texas favorite!',
          matchPairs: [
            {
              id: 'ts1',
              leftEmoji: '🪻',
              leftAge8: 'Bluebonnet',
              leftAge5: 'Bluebonnet Flower',
              rightAge8: 'Official state flower blooming every Texas spring',
              rightAge5: 'Bright blue state flower of Texas',
            },
            {
              id: 'ts2',
              leftEmoji: '🐦',
              leftAge8: 'Northern Mockingbird',
              leftAge5: 'Mockingbird',
              rightAge8: 'Texas state bird that mimics 200+ bird songs',
              rightAge5: 'State bird that copies other bird songs!',
            },
            {
              id: 'ts3',
              leftEmoji: '🛰️',
              leftAge8: 'Johnson Space Center',
              leftAge5: 'Houston Space Center',
              rightAge8: 'NASA’s Houston home for astronaut training & Mission Control',
              rightAge5: 'Where NASA guides rockets & astronauts!',
            },
          ],
          explanationAge8:
            'Congratulations! You’ve completed all 5 days of Texas History — ready to launch into Apollo 11 next!',
          explanationAge5:
            'Yeehaw! You earned your Space City Star badge!',
        },
      ],
    },
  ],
};
