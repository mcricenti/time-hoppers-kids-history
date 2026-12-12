import type { HistorySegment } from '../../types/history';

export const titanicSegment: HistorySegment = {
  id: 'titanic',
  title: 'RMS Titanic',
  era: 'April 1912',
  subtitle: 'The Giant Ship of Dreams & Ocean Discovery',
  emoji: '🚢',
  themeColor: '#0f3d75',
  accentColor: '#38bdf8',
  gradient: 'linear-gradient(135deg, #0b2545 0%, #1d4e89 55%, #0284c7 100%)',
  heroIllustrationId: 'titanic-shipyard',
  descriptionAge8:
    'Climb aboard the biggest, fanciest ocean liner of 1912! Explore how engineers built her, what life was like inside, the icy night of April 14, brave rescues, and how explorers found her underwater.',
  descriptionAge5:
    'Hop on a giant ship as big as a city block! See the fancy rooms, learn about a chilly iceberg, meet brave helpers, and dive deep under the ocean to find it!',
  missions: [
    {
      id: 'titanic-day-1',
      dayNumber: 1,
      title: 'The Giant Ship of Dreams',
      subtitle: 'Building the biggest ship in the world',
      estimatedMinutes: 8,
      badgeEmoji: '⚓',
      badgeName: 'Shipyard Builder',
      slides: [
        {
          id: 't1-s1',
          title: 'Bigger Than Three Football Fields!',
          illustrationId: 'titanic-shipyard',
          textAge8:
            'In 1909, thousands of workers in Belfast, Northern Ireland began building RMS Titanic. When she was finished, she stretched 882 feet long — almost as long as three American football fields lined up end to end!',
          textAge5:
            'Long ago in 1909, thousands of builders made a super giant ship named Titanic. She was as long as THREE football fields in a row!',
          funFact: 'Titanic’s huge anchors weighed as much as two full-grown elephants!',
        },
        {
          id: 't1-s2',
          title: 'The Secret of the Fourth Funnel',
          illustrationId: 'titanic-shipyard',
          textAge8:
            'Titanic had four towering black-and-yellow smokestacks called funnels. Believe it or not, only three of them carried smoke from the coal engines! The fourth funnel was mostly a giant air vent — added to make the ship look even grander.',
          textAge5:
            'Titanic had FOUR big tall chimneys on top! Here is a silly secret: only three let out smoke. The fourth chimney was mostly for fresh air and to look super cool!',
          funFact: 'People could actually climb inside the dummy fourth funnel on ladders!',
        },
        {
          id: 't1-s3',
          title: 'Setting Sail in 1912',
          illustrationId: 'titanic-shipyard',
          textAge8:
            'On April 10, 1912, Captain Edward Smith waved from the bridge as Titanic left Southampton, England, bound for New York City. Crowds cheered from the dock, waving handkerchiefs as tugboats guided the floating giant out to sea.',
          textAge5:
            'On April 10, 1912, crowds waved goodbye as Captain Smith steered Titanic out into the big blue ocean toward New York City!',
        },
      ],
      questions: [
        {
          id: 't1-q1',
          cardId: 'titanic-length',
          type: 'multiple-choice',
          promptAge8: 'About how long was the Titanic compared to football fields?',
          promptAge5: 'How long was the giant Titanic ship?',
          options: [
            { id: 'a', labelAge8: 'About 1 school bus long', labelAge5: 'As long as 1 school bus', emoji: '🚌' },
            { id: 'b', labelAge8: 'Almost 3 football fields long', labelAge5: 'As long as 3 football fields', emoji: '🏈' },
            { id: 'c', labelAge8: 'As tall as a giraffe', labelAge5: 'As tall as 1 giraffe', emoji: '🦒' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Spot on! At 882 feet long, Titanic was nearly the length of three football fields and the largest moving object on Earth in 1912.',
          explanationAge5:
            'Yay! Titanic was super huge — almost as long as THREE football fields!',
        },
        {
          id: 't1-q2',
          cardId: 'titanic-fourth-funnel',
          type: 'true-false',
          promptAge8: 'Fact or Fib: All four of Titanic’s tall funnels pumped out dark coal smoke from the engines.',
          promptAge5: 'Fact or Fib: All four big chimneys on Titanic blew out engine smoke.',
          correctBool: false,
          explanationAge8:
            'Good catch — that is a Fib! Only the first three funnels carried engine smoke. The fourth funnel was mainly an air vent and gave the ship a mighty silhouette.',
          explanationAge5:
            'Tricky! That is a Fib! Only three chimneys blew smoke — the fourth one was mostly an air vent!',
        },
        {
          id: 't1-q3',
          cardId: 'titanic-destination',
          type: 'multiple-choice',
          promptAge8: 'Where was Titanic sailing TO when she left England in April 1912?',
          promptAge5: 'Where was Titanic sailing to across the ocean?',
          options: [
            { id: 'a', labelAge8: 'New York City', labelAge5: 'New York City', emoji: '🗽' },
            { id: 'b', labelAge8: 'Ancient Egypt', labelAge5: 'Egypt', emoji: '🐪' },
            { id: 'c', labelAge8: 'Tokyo, Japan', labelAge5: 'Japan', emoji: '🗾' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Correct! Titanic was on her maiden voyage across the Atlantic Ocean from Southampton, England to New York City.',
          explanationAge5:
            'You got it! Titanic was sailing across the Atlantic to New York City!',
        },
      ],
    },
    {
      id: 'titanic-day-2',
      dayNumber: 2,
      title: 'A Floating Palace',
      subtitle: 'Inside the grand rooms & radio shack',
      estimatedMinutes: 8,
      badgeEmoji: '👑',
      badgeName: 'Palace Explorer',
      slides: [
        {
          id: 't2-s1',
          title: 'The Grand Staircase & Indoor Pool',
          illustrationId: 'titanic-palace',
          textAge8:
            'First-class passengers walked beneath a sparkling glass dome down a carved oak Grand Staircase. The ship even had an indoor saltwater swimming pool, a squash court, a barber shop, and cozy cafés!',
          textAge5:
            'Inside Titanic, fancy rooms looked like a castle! There was a giant wooden staircase under a glass roof and even an indoor swimming pool!',
          funFact: 'Titanic carried 40,000 fresh eggs and 1,000 bottles of milk for the trip!',
        },
        {
          id: 't2-s2',
          title: 'Not Every Cabin Was the Same',
          illustrationId: 'titanic-palace',
          textAge8:
            'Titanic had three ticket classes. Wealthy First-Class guests stayed in spacious suites, Second-Class cabins felt like a nice hotel, and Third-Class families traveling to start new lives in America stayed lower in the ship — still cleaner and nicer than most ships of that time.',
          textAge5:
            'Different families stayed in different rooms. Rich guests had huge suites, while many hopeful families traveling to a new home stayed in smaller cozy rooms downstairs.',
        },
        {
          id: 't2-s3',
          title: 'Dots, Dashes & Marconi Radio',
          illustrationId: 'titanic-palace',
          textAge8:
            'High on the boat deck sat the Marconi wireless telegraph room. Two young radio operators tapped out Morse code messages — beeps of dots and dashes — sending greetings home and receiving weather warnings from nearby ships.',
          textAge5:
            'Up high in a tiny radio room, operators tapped "beep-beep-boop" in Morse code to send secret radio messages to other ships across the waves!',
          funFact: 'Titanic’s newspaper, the Atlantic Daily Bulletin, was printed right on board every morning!',
        },
      ],
      questions: [
        {
          id: 't2-q1',
          cardId: 'titanic-pool',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Titanic was so fancy that she even had an indoor saltwater swimming pool on board.',
          promptAge5: 'Fact or Fib: Titanic actually had an indoor swimming pool inside the ship!',
          correctBool: true,
          explanationAge8:
            'Fact! Titanic was one of the very first ocean liners to feature a heated indoor saltwater pool, plus a gymnasium with electric exercise bikes!',
          explanationAge5:
            'Fact! Yes! Kids and grown-ups could actually swim in an indoor pool right inside the ship!',
        },
        {
          id: 't2-q2',
          cardId: 'titanic-morse',
          type: 'multiple-choice',
          promptAge8: 'How did Titanic’s radio operators send messages to other ships in 1912?',
          promptAge5: 'How did the ship send messages across the ocean back in 1912?',
          options: [
            { id: 'a', labelAge8: 'Texting on smartphones', labelAge5: 'Texting on a phone', emoji: '📱' },
            { id: 'b', labelAge8: 'Morse code dots and dashes by wireless radio', labelAge5: 'Tapping dots & dashes on a wireless radio', emoji: '📡' },
            { id: 'c', labelAge8: 'Carrier seagulls', labelAge5: 'Flying seagulls', emoji: '🐦' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Right! Wireless telegraphy used Morse code — short dots and long dashes — decades before smartphones or voice radios were common.',
          explanationAge5:
            'Beep-boop! They tapped Morse code dots and dashes on a wireless radio!',
        },
        {
          id: 't2-q3',
          cardId: 'titanic-passengers',
          type: 'multiple-choice',
          promptAge8: 'Why were many Third-Class families sailing on Titanic?',
          promptAge5: 'Why were many families in Third Class sailing to America?',
          options: [
            { id: 'a', labelAge8: 'To move to America and start a new life', labelAge5: 'To move to a brand-new home in America', emoji: '🏡' },
            { id: 'b', labelAge8: 'To go ice skating on the ocean', labelAge5: 'To go ice skating', emoji: '⛸️' },
            { id: 'c', labelAge8: 'To search for sunken treasure', labelAge5: 'To find pirate gold', emoji: '🪙' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! Hundreds of immigrants booked Third-Class tickets hoping to build new lives, jobs, and homes in the United States.',
          explanationAge5:
            'Yes! Many families packed their bags to start a brand-new home in America!',
        },
      ],
    },
    {
      id: 'titanic-day-3',
      dayNumber: 3,
      title: 'Iceberg Ahead!',
      subtitle: 'A freezing starry night in the North Atlantic',
      estimatedMinutes: 9,
      badgeEmoji: '🧊',
      badgeName: 'Crow’s Nest Lookout',
      slides: [
        {
          id: 't3-s1',
          title: 'A Cold, Calm, Starry Night',
          illustrationId: 'titanic-iceberg',
          textAge8:
            'On the night of April 14, 1912, the North Atlantic Ocean was as flat and dark as black glass, and the air was freezing cold. Because there was no moon and no waves breaking against icebergs, spotting ice in the dark was extra hard.',
          textAge5:
            'On a super cold night with no moon, the dark ocean was flat like a mirror. Lookouts sat high up in a basket called the crow’s nest watching for ice!',
        },
        {
          id: 't3-s2',
          title: 'Three Rings of the Bell',
          illustrationId: 'titanic-iceberg',
          textAge8:
            'At 11:40 PM, lookout Frederick Fleet spotted a towering dark iceberg dead ahead! He rang the lookout bell three times and shouted into the phone: "Iceberg, right ahead!" First Officer Murdoch ordered the ship hard to port and reversed the engines.',
          textAge5:
            'Suddenly, lookout Frederick saw a giant floating mountain of ice! He rang the bell "DING-DING-DING!" and shouted, "Iceberg, right ahead!"',
          funFact: 'About 90% of an iceberg is hidden underwater — only the tip sticks up!',
        },
        {
          id: 't3-s3',
          title: 'Why Water Poured In',
          illustrationId: 'titanic-iceberg',
          textAge8:
            'The ship almost dodged it, but the underwater shelf of ice scraped along the right side, opening small gaps across 6 watertight compartments. Titanic could stay afloat with 4 compartments flooded, not 6 — so the bow began slowly dipping down.',
          textAge5:
            'Titanic turned fast, but the hidden ice underwater bumped the side of the ship and made holes. Too much icy ocean water started rushing inside.',
        },
      ],
      questions: [
        {
          id: 't3-q1',
          cardId: 'titanic-iceberg-hidden',
          type: 'multiple-choice',
          promptAge8: 'Why are icebergs extra dangerous for ships?',
          promptAge5: 'What is sneaky about an iceberg in the ocean?',
          options: [
            { id: 'a', labelAge8: 'Most of an iceberg is hidden underwater', labelAge5: 'Most of the ice hides underwater!', emoji: '🧊' },
            { id: 'b', labelAge8: 'Icebergs glow bright neon green', labelAge5: 'Icebergs glow bright green', emoji: '🟢' },
            { id: 'c', labelAge8: 'Icebergs are made of hot lava', labelAge5: 'Icebergs are hot like lava', emoji: '🌋' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Exactly! Roughly 90% of an iceberg sits beneath the surface, so a ship can hit underwater ice shelves even if it tries to steer clear.',
          explanationAge5:
            'You got it! Almost all of an iceberg hides underneath the water where you can’t see it!',
        },
        {
          id: 't3-q2',
          cardId: 'titanic-crows-nest',
          type: 'multiple-choice',
          promptAge8: 'Where did lookouts stand high on the mast to watch for danger?',
          promptAge5: 'What was the high-up lookout basket on the ship called?',
          options: [
            { id: 'a', labelAge8: 'The Crow’s Nest', labelAge5: 'The Crow’s Nest', emoji: '🔭' },
            { id: 'b', labelAge8: 'The Engine Basement', labelAge5: 'The Basement', emoji: '⚙️' },
            { id: 'c', labelAge8: 'The Swimming Pool', labelAge5: 'The Pool', emoji: '🏊' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! Lookouts climbed inside the Crow’s Nest high on the front mast so they could see miles across the dark sea.',
          explanationAge5:
            'Right! It was called the Crow’s Nest, high up near the stars!',
        },
        {
          id: 't3-q3',
          cardId: 'titanic-compartments',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Titanic stayed completely fine because only 1 watertight compartment flooded.',
          promptAge5: 'Fact or Fib: Only one tiny room got water inside Titanic.',
          correctBool: false,
          explanationAge8:
            'That is a Fib. The iceberg damaged 6 front compartments, and Titanic could only float safely with up to 4 flooded.',
          explanationAge5:
            'Fib! Water poured into 6 front compartments — too many for the ship to stay floating.',
        },
      ],
    },
    {
      id: 'titanic-day-4',
      dayNumber: 4,
      title: 'Heroes & Rescue at Sea',
      subtitle: 'Distress rockets, lifeboats & RMS Carpathia',
      estimatedMinutes: 8,
      badgeEmoji: '🛟',
      badgeName: 'Ocean Rescuer',
      slides: [
        {
          id: 't4-s1',
          title: 'Calling for Help in the Dark',
          illustrationId: 'titanic-rescue',
          textAge8:
            'Radio operators Jack Phillips and Harold Bride stayed at their posts sending "CQD" and the brand-new distress call "SOS" across the night sky. Crew members also fired bright white rockets to catch the eye of distant ships.',
          textAge5:
            'Brave helpers on the radio sent out "SOS — please help!" while sailors launched bright starry rockets into the night sky!',
        },
        {
          id: 't4-s2',
          title: 'Too Few Lifeboats',
          illustrationId: 'titanic-rescue',
          textAge8:
            'Titanic carried over 2,200 people, yet she only had 20 lifeboats — enough for roughly half the passengers. Because old laws were outdated, many people did not have a seat, and over 1,500 people sadly lost their lives that cold night.',
          textAge5:
            'Titanic only had 20 lifeboats, which was not nearly enough for everyone on board. It was a very sad night, and helpers worked as hard as they could to get families into boats.',
        },
        {
          id: 't4-s3',
          title: 'Carpathia Races Through the Ice',
          illustrationId: 'titanic-rescue',
          textAge8:
            'Fifty-eight miles away, Captain Arthur Rostron of the ship RMS Carpathia heard Titanic’s SOS! He turned off his own ship’s heaters to give the engines extra steam and dodged icebergs at top speed, rescuing 705 survivors at dawn.',
          textAge5:
            'Another ship named Carpathia heard the SOS call! Her brave captain zoomed through icy waters as fast as possible and rescued over 700 people in the morning!',
          funFact: 'The Titanic’s band musicians kept playing cheerful music on deck to help calm scared passengers.',
        },
      ],
      questions: [
        {
          id: 't4-q1',
          cardId: 'titanic-sos',
          type: 'multiple-choice',
          promptAge8: 'What three-letter distress signal did Titanic’s radio operators tap out for help?',
          promptAge5: 'What famous 3-letter help signal did the radio send out?',
          options: [
            { id: 'a', labelAge8: 'SOS', labelAge5: 'SOS', emoji: '🆘' },
            { id: 'b', labelAge8: 'LOL', labelAge5: 'LOL', emoji: '😄' },
            { id: 'c', labelAge8: 'ABC', labelAge5: 'ABC', emoji: '🔤' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! Titanic was one of the first major ships to send the international SOS distress signal (`... --- ...`).',
          explanationAge5:
            'Yes! S-O-S! It means "Send help right away!"',
        },
        {
          id: 't4-q2',
          cardId: 'titanic-carpathia',
          type: 'multiple-choice',
          promptAge8: 'Which brave rescue ship raced through the ice to save over 700 survivors?',
          promptAge5: 'Which friendly ship raced to rescue people from the lifeboats?',
          options: [
            { id: 'a', labelAge8: 'RMS Carpathia', labelAge5: 'Carpathia', emoji: '🚢' },
            { id: 'b', labelAge8: 'The Mayflower', labelAge5: 'A pirate ship', emoji: '🏴‍☠️' },
            { id: 'c', labelAge8: 'Apollo 11', labelAge5: 'A rocket ship', emoji: '🚀' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Captain Rostron and the crew of RMS Carpathia pushed their ship to maximum speed and picked up every lifeboat survivor at sunrise.',
          explanationAge5:
            'Hooray for RMS Carpathia! She arrived at sunrise and pulled everyone safely aboard!',
        },
        {
          id: 't4-q3',
          cardId: 'titanic-lifeboats-lesson',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Titanic carried enough lifeboats for every single passenger on board.',
          promptAge5: 'Fact or Fib: Titanic had plenty of lifeboats for every person.',
          correctBool: false,
          explanationAge8:
            'Fib! Titanic had 20 lifeboats for over 2,200 people. After this tragedy, world laws changed immediately so ships MUST carry lifeboats for everyone.',
          explanationAge5:
            'Fib! There were not enough boats. Because of that, a new rule was made: every ship MUST have a lifeboat seat for every person!',
        },
      ],
    },
    {
      id: 'titanic-day-5',
      dayNumber: 5,
      title: 'Found on the Ocean Floor!',
      subtitle: '1985 deep-sea robots & safer oceans today',
      estimatedMinutes: 9,
      badgeEmoji: '🤿',
      badgeName: 'Deep-Sea Detective',
      slides: [
        {
          id: 't5-s1',
          title: 'Two Miles Down in the Dark',
          illustrationId: 'titanic-wreck',
          textAge8:
            'For 73 years, nobody knew the exact spot where Titanic rested. She lay 12,500 feet — more than two miles — beneath the icy Atlantic Ocean, where crushing water pressure and pitch darkness hid her from view.',
          textAge5:
            'For 73 whole years, Titanic was a deep-sea mystery! She rested over TWO MILES underwater where it is super dark and freezing cold.',
        },
        {
          id: 't5-s2',
          title: 'A Robot Camera Spots a Boiler!',
          illustrationId: 'titanic-wreck',
          textAge8:
            'In September 1985, ocean explorer Dr. Robert Ballard and his team towed an underwater camera sled named Argo across the seabed. Suddenly, on the video screen appeared a giant round ship boiler — they had found Titanic!',
          textAge5:
            'In 1985, scientist Dr. Robert Ballard sent an underwater robot camera named Argo down deep. Suddenly — BINGO! — the camera spotted Titanic on the sandy floor!',
          funFact: 'Today, the International Ice Patrol watches icebergs from satellites and planes so ships stay safe!',
        },
        {
          id: 't5-s3',
          title: 'What Titanic Taught the World',
          illustrationId: 'titanic-wreck',
          textAge8:
            'Because of Titanic, ships everywhere must now carry enough lifeboats for 100% of passengers, keep radios turned on 24 hours a day, and watch iceberg warnings from the International Ice Patrol.',
          textAge5:
            'Titanic taught the world big safety rules: every ship now carries enough lifeboats for ALL people, keeps its radio listening all night, and watches out for icebergs!',
        },
      ],
      questions: [
        {
          id: 't5-q1',
          cardId: 'titanic-ballard',
          type: 'multiple-choice',
          promptAge8: 'Who led the team that discovered the sunken Titanic in 1985 using robot cameras?',
          promptAge5: 'Who sent an underwater robot camera to find Titanic in 1985?',
          options: [
            { id: 'a', labelAge8: 'Dr. Robert Ballard', labelAge5: 'Dr. Robert Ballard', emoji: '🔬' },
            { id: 'b', labelAge8: 'King Tut', labelAge5: 'King Tut', emoji: '👑' },
            { id: 'c', labelAge8: 'Captain Hook', labelAge5: 'Captain Hook', emoji: '🪝' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Dr. Robert Ballard and French scientist Jean-Louis Michel found the wreck on September 1, 1985 — 73 years after the sinking!',
          explanationAge5:
            'Yes! Explorer Dr. Robert Ballard and his robot Argo found Titanic resting deep under the sea!',
        },
        {
          id: 't5-q2',
          cardId: 'titanic-timeline',
          type: 'order',
          promptAge8: 'Put the Titanic story in order from FIRST to LAST!',
          promptAge5: 'Put the Titanic story in order from 1st to 3rd!',
          orderItems: [
            { id: 'o1', labelAge8: 'Titanic sails from England (1912)', labelAge5: 'Titanic sails out to sea', emoji: '⚓' },
            { id: 'o2', labelAge8: 'Carpathia rescues lifeboat survivors', labelAge5: 'Carpathia rescues people', emoji: '🛟' },
            { id: 'o3', labelAge8: 'Dr. Ballard finds the wreck (1985)', labelAge5: 'Robot finds Titanic underwater', emoji: '🤿' },
          ],
          explanationAge8:
            'Awesome timeline work! First she sailed in April 1912, Carpathia rescued survivors the next morning, and Dr. Ballard found the wreck in 1985.',
          explanationAge5:
            'Way to go! First the ship sailed, then Carpathia helped, and years later the robot found it!',
        },
        {
          id: 't5-q3',
          cardId: 'titanic-safety-today',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Today, ocean ships are required to have lifeboats for every person on board and 24-hour radio watch.',
          promptAge5: 'Fact or Fib: Today, every big ship must have enough lifeboats for everybody.',
          correctBool: true,
          explanationAge8:
            'Fact! Safety rules created right after Titanic (SOLAS — Safety of Life at Sea) still protect ship passengers around the globe today.',
          explanationAge5:
            'Fact! Thanks to those safety rules, ships today keep everyone safe with enough lifeboats and iceberg watches!',
        },
      ],
    },
  ],
};
