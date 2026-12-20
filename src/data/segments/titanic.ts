import type { HistorySegment } from '../../types/history';

export const titanicSegment: HistorySegment = {
  id: 'titanic',
  title: 'RMS Titanic',
  era: 'April 1912',
  yearsAgoLabel: 'Over 110 years ago',
  regionLabel: 'Belfast • England • North Atlantic',
  subtitle: 'The Giant Ship of Dreams & Deep-Sea Discovery',
  emoji: '🚢',
  themeColor: '#0f3d75',
  accentColor: '#38bdf8',
  gradient: 'linear-gradient(135deg, #0b2545 0%, #1d4e89 55%, #0284c7 100%)',
  heroIllustrationId: 'titanic-shipyard',
  descriptionAge8:
    'Climb aboard the largest, grandest ocean liner of 1912! Discover how 15,000 shipbuilders constructed her, explore her decks and wireless radio room, trace the icy night of April 14, meet the heroes of RMS Carpathia, and dive 2.4 miles underwater with robot cameras.',
  descriptionAge5:
    'Hop on a giant ship as long as three football fields! Peek inside fancy rooms, tap Morse code beeps, learn about a sneaky iceberg, cheer for rescue helpers, and dive deep under the sea!',
  missions: [
    {
      id: 'titanic-day-1',
      dayNumber: 1,
      title: 'The Giant Ship of Dreams',
      subtitle: 'Building the biggest moving object on Earth',
      estimatedMinutes: 9,
      badgeEmoji: '⚓',
      badgeName: 'Shipyard Builder',
      locationLabel: 'Belfast & Southampton',
      yearLabel: '1909 – April 10, 1912',
      slides: [
        {
          id: 't1-s1',
          title: 'Bigger Than Three Football Fields!',
          illustrationId: 'titanic-shipyard',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-bow',
              x: 24,
              y: 58,
              emoji: '⚓',
              label: '15-Ton Anchor',
              detailAge8: 'It took a team of 20 mighty Shire horses just to haul Titanic’s main anchor wagon through the streets of Belfast!',
              detailAge5: 'Twenty big strong horses had to pull Titanic’s giant heavy anchor!',
            },
            {
              id: 'hs-hull',
              x: 52,
              y: 66,
              emoji: '🔩',
              label: '3 Million Rivets',
              detailAge8: 'Workers heated glowing red iron and steel rivets and hammered 3 million of them by hand to hold the steel plates together.',
              detailAge5: 'Builders hammered THREE MILLION metal pins to hold the giant ship together!',
            },
            {
              id: 'hs-funnel4',
              x: 68,
              y: 28,
              emoji: '🌬️',
              label: '4th Funnel Secret',
              detailAge8: 'Look closely — no dark coal smoke comes out of the back funnel! It ventilated the kitchens and engine rooms.',
              detailAge5: 'Psst! Look at the last chimney — no dark smoke! It let fresh air in and yummy kitchen smells out!',
            },
          ],
          vocab: {
            term: 'Maiden Voyage',
            pronunciation: 'MAY-den VOY-ij',
            meaningAge8: 'The very first official ocean journey made by a brand-new ship.',
            meaningAge5: 'A brand-new ship’s very first big trip across the ocean!',
          },
          textAge8:
            'In 1909, work began on a huge ship. Her name was RMS Titanic. Chief designer Thomas Andrews and 15,000 workers built her. They worked at the Harland & Wolff shipyard in Belfast. She was done in 1912. She was 882 feet long. That is almost three football fields!',
          textAge5:
            'Long ago in 1909, thousands of builders made a super giant ship named Titanic. She was almost as long as THREE football fields in a row!',
          funFact: 'Tap the glowing pins on the picture above to inspect Titanic’s secrets!',
        },
        {
          id: 't1-s2',
          title: 'How Big Was Titanic Really?',
          illustrationId: 'titanic-shipyard',
          cameraFocus: 'left',
          widgetId: 'titanic-size-compare',
          textAge8:
            'The ship stood 175 feet tall, from the bottom of her keel to the tops of her funnels. That is taller than a 15-story building! Her three bronze propellers were as big as windmills. Power came from 29 giant steam boilers that burned coal.',
          textAge5:
            'Titanic stood taller than a 15-story apartment building! Three giant spinning propellers under the water pushed her forward.',
        },
        {
          id: 't1-s3',
          title: 'The Secret of the Fourth Funnel',
          illustrationId: 'titanic-shipyard',
          cameraFocus: 'top',
          widgetId: 'titanic-funnels-cutaway',
          textAge8:
            'In 1912, people thought four funnels made a ship fast and safe. But Titanic’s boilers only needed three. So engineers added a fourth "dummy" funnel. It did not blow smoke. It was a big air chimney for the kitchens and fireplaces!',
          textAge5:
            'Titanic had FOUR tall yellow-and-black chimneys! Only three blew engine smoke — the fourth one was a giant air vent that made the ship look extra grand!',
        },
        {
          id: 't1-s4',
          title: 'All Aboard for New York City!',
          illustrationId: 'titanic-shipyard',
          cameraFocus: 'right',
          widgetId: 'titanic-voyage-map',
          textAge8:
            'On April 10, 1912, Captain Edward Smith steered the ship out of Southampton, England. It was her first trip, or maiden voyage. First she made a quick stop in Cherbourg, France. Next she stopped in Queenstown, Ireland. Then she sailed west across the Atlantic toward New York City.',
          textAge5:
            'On April 10, 1912, crowds cheered and waved as Captain Smith steered Titanic out to sea toward New York City!',
          funFact: 'The "RMS" in RMS Titanic stood for "Royal Mail Steamer" because she carried over 3,000 sacks of letters!',
        },
      ],
      questions: [
        {
          id: 't1-q1',
          cardId: 'titanic-length',
          type: 'multiple-choice',
          promptAge8: 'At 882 feet from bow to stern, how long was RMS Titanic?',
          promptAge5: 'How long was the giant Titanic ship?',
          hintAge8: 'Think about the Interactive Size Lab — how many sports fields fit along her deck?',
          hintAge5: 'Remember the green football fields in our size game!',
          options: [
            { id: 'a', labelAge8: 'Almost 3 football fields long', labelAge5: 'As long as 3 football fields', emoji: '🏈' },
            { id: 'b', labelAge8: 'The exact length of 2 school buses', labelAge5: 'As long as 2 school buses', emoji: '🚌' },
            { id: 'c', labelAge8: 'Slightly shorter than a blue whale', labelAge5: 'Smaller than a whale', emoji: '🐋' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Spot on! At 882 feet (269 meters), Titanic stretched nearly the length of three football fields and was the largest movable object ever built in 1912.',
          explanationAge5:
            'Yay! Titanic was super huge — almost as long as THREE football fields!',
        },
        {
          id: 't1-q2',
          cardId: 'titanic-fourth-funnel',
          type: 'true-false',
          promptAge8: 'Fact or Fib: All four of Titanic’s tall funnels pumped out dark coal smoke from the steam boilers.',
          promptAge5: 'Fact or Fib: All four big chimneys on Titanic blew out engine smoke.',
          hintAge8: 'Remember what happened when you tapped Funnel #4!',
          hintAge5: 'Think about the secret 4th chimney!',
          correctBool: false,
          explanationAge8:
            'Good catch — that is a Fib! Only Funnels 1, 2, and 3 connected to the coal furnaces. Funnel 4 ventilated the kitchens and engine rooms.',
          explanationAge5:
            'That is a Fib! Only three chimneys blew smoke — the fourth one was a fresh-air vent!',
        },
        {
          id: 't1-q3',
          cardId: 'titanic-destination',
          type: 'multiple-choice',
          promptAge8: 'Which city was Titanic’s final destination on her April 1912 maiden voyage?',
          promptAge5: 'Which big city was Titanic sailing TO across the ocean?',
          options: [
            { id: 'a', labelAge8: 'Southampton, England', labelAge5: 'London, England', emoji: '🇬🇧' },
            { id: 'b', labelAge8: 'New York City, USA', labelAge5: 'New York City', emoji: '🗽' },
            { id: 'c', labelAge8: 'Belfast, Northern Ireland', labelAge5: 'Cairo, Egypt', emoji: '🐪' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Correct! She was built in Belfast, departed from Southampton, England, and was sailing west to New York City.',
          explanationAge5:
            'You got it! Titanic was sailing across the ocean to New York City!',
        },
        {
          id: 't1-q4',
          cardId: 'titanic-day1-match',
          type: 'match',
          promptAge8: 'Match each Titanic clue on the left to its true fact on the right!',
          promptAge5: 'Match each picture to its Titanic job!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🔨',
              leftAge8: 'Belfast, Northern Ireland',
              leftAge5: 'Belfast Shipyard',
              rightAge8: 'Where 15,000 workers built Titanic',
              rightAge5: 'Where builders made the ship',
            },
            {
              id: 'm2',
              leftEmoji: '✉️',
              leftAge8: 'RMS ("Royal Mail Steamer")',
              leftAge5: 'RMS Letters',
              rightAge8: 'Carried 3,000+ sacks of mail across the sea',
              rightAge5: 'Carried bags of mail & letters',
            },
            {
              id: 'm3',
              leftEmoji: '🌬️',
              leftAge8: 'Fourth Funnel',
              leftAge5: '4th Chimney',
              rightAge8: 'Fresh-air vent instead of boiler smoke',
              rightAge5: 'Secret air vent with no smoke',
            },
          ],
          explanationAge8:
            'Master shipbuilder! Built in Belfast, carrying Royal Mail, with her famous dummy fourth funnel.',
          explanationAge5:
            'Awesome matching! You know how Titanic was built from top to bottom!',
        },
      ],
    },
    {
      id: 'titanic-day-2',
      dayNumber: 2,
      title: 'A Floating Palace',
      subtitle: 'Grand rooms, three classes & wireless Morse radio',
      estimatedMinutes: 9,
      badgeEmoji: '👑',
      badgeName: 'Palace Explorer',
      locationLabel: 'Aboard RMS Titanic',
      yearLabel: 'April 11–13, 1912',
      slides: [
        {
          id: 't2-s1',
          title: 'The Grand Staircase & Heated Pool',
          illustrationId: 'titanic-palace',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-dome',
              x: 50,
              y: 16,
              emoji: '☀️',
              label: 'Wrought-Iron Glass Dome',
              detailAge8: 'Sunlight streamed through a gleaming white glass dome by day, and crystal electric lights lit it up at night!',
              detailAge5: 'A giant sparkling glass ceiling let sunshine pour down onto the stairs!',
            },
            {
              id: 'hs-clock',
              x: 50,
              y: 44,
              emoji: '🕰️',
              label: 'Honor & Glory Clock',
              detailAge8: 'The carved oak centerpiece held a famous master clock wired to update 48 clocks across the ship automatically!',
              detailAge5: 'This fancy wooden clock kept time for 48 other clocks all over the ship!',
            },
            {
              id: 'hs-radio',
              x: 82,
              y: 62,
              emoji: '📡',
              label: 'Marconi Wireless Desk',
              detailAge8: 'Titanic’s 5-kilowatt wireless transmitter could beam Morse code signals hundreds of miles over the ocean.',
              detailAge5: 'From this radio desk, operators tapped secret dot-and-dash messages across the sea!',
            },
          ],
          textAge8:
            'Stepping into First Class felt like walking into a royal hotel! People walked down a Grand Staircase made of hand-carved oak. A glass dome sat above it. They worked out on rowing machines in the gym. They swam in a warm saltwater pool indoors.',
          textAge5:
            'Inside Titanic, fancy rooms looked like a palace! There was a giant wooden staircase under a glass roof, an exercise gym, and even a warm indoor swimming pool!',
          funFact: 'Tap the glowing pins on the staircase and radio desk to peek closer!',
        },
        {
          id: 't2-s2',
          title: 'Exploring All Decks of the Ship',
          illustrationId: 'titanic-palace',
          cameraFocus: 'bottom',
          widgetId: 'titanic-decks-cutaway',
          textAge8:
            'The ship had three classes. First-Class tickets could cost more than a house! Second Class was like a nice hotel. Lower down, over 700 Third-Class guests shared clean bunk rooms. Most were families on their way to start new lives in America.',
          textAge5:
            'Different families stayed on different decks! Rich guests had giant upstairs suites, while families moving to new homes in America stayed in clean bunk beds downstairs.',
          funFact: 'Titanic’s kitchens stocked 40,000 fresh eggs, 75,000 pounds of meat, and 1,500 gallons of milk!',
        },
        {
          id: 't2-s3',
          title: 'Try the Marconi Morse Code Radio!',
          illustrationId: 'titanic-palace',
          cameraFocus: 'right',
          widgetId: 'titanic-morse-sos',
          vocab: {
            term: 'Morse Code',
            pronunciation: 'MORS KOHD',
            meaningAge8: 'A code of short beeps ("dots") and long beeps ("dashes") used to send letters over telegraph wires or radio waves.',
            meaningAge5: 'A secret code of short "beep" dots and long "boop" dashes that spells out words!',
          },
          textAge8:
            'There were no smartphones in 1912! Jack Phillips and Harold Bride were young radio men for Marconi. They wore headphones and tapped a brass key. It sent Morse code dots and dashes through radio waves you can’t see.',
          textAge5:
            'Back in 1912 there were no cell phones! Radio helpers tapped short DOTS and long DASHES to beep messages to other ships. Try tapping SOS below!',
        },
        {
          id: 't2-s4',
          title: 'Dogs, Newspapers & Music Aboard',
          illustrationId: 'titanic-palace',
          cameraFocus: 'center-zoom',
          textAge8:
            'Life on board was busy, like a small town. A printing press made a daily newspaper from radio news. An eight-piece band played lively ragtime and waltzes. And 12 pet dogs rode along in the ship’s kennels!',
          textAge5:
            'Titanic even had her own daily newspaper, cheerful violin music, and 12 pet puppies riding on board with their families!',
        },
      ],
      questions: [
        {
          id: 't2-q1',
          cardId: 'titanic-pool',
          type: 'true-false',
          promptAge8: 'Fact or Fib: RMS Titanic was one of the first ocean liners in history to have a heated indoor swimming pool.',
          promptAge5: 'Fact or Fib: Titanic actually had a warm indoor swimming pool right inside the ship!',
          correctBool: true,
          explanationAge8:
            'Fact! Located on F-Deck, Titanic’s heated saltwater pool cost First-Class swimmers 25 cents (1 shilling) to visit — a marvel in 1912!',
          explanationAge5:
            'Fact! Yes! Swimmers could splash in warm ocean water right inside the ship!',
        },
        {
          id: 't2-q2',
          cardId: 'titanic-morse',
          type: 'multiple-choice',
          promptAge8: 'How did Marconi operators Jack Phillips and Harold Bride transmit messages across the Atlantic?',
          promptAge5: 'How did Titanic’s radio room send messages to other ships in 1912?',
          hintAge8: 'Think about the short and long beeps you tapped in the Wireless Lab!',
          hintAge5: 'Remember tapping short DOTS and long DASHES!',
          options: [
            { id: 'a', labelAge8: 'Speaking into satellite walkie-talkies', labelAge5: 'Talking on cell phones', emoji: '📱' },
            { id: 'b', labelAge8: 'Tapping Morse code dots and dashes by wireless radio', labelAge5: 'Tapping Morse code dots & dashes', emoji: '📡' },
            { id: 'c', labelAge8: 'Flashing colored laser beams off clouds', labelAge5: 'Shining giant laser beams', emoji: '🔦' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Right! Marconi wireless telegraphy tapped Morse code dots and dashes over radio waves up to 400+ miles across the sea at night.',
          explanationAge5:
            'Beep-beep-boop! They tapped Morse code dots and dashes on the wireless radio!',
        },
        {
          id: 't2-q3',
          cardId: 'titanic-passengers',
          type: 'multiple-choice',
          promptAge8: 'Who made up the largest group of passengers aboard Titanic — over 700 people in Third Class?',
          promptAge5: 'Why were so many families riding in Third Class on Titanic?',
          options: [
            { id: 'a', labelAge8: 'Royal kings and queens visiting castles', labelAge5: 'Kings and queens', emoji: '👑' },
            { id: 'b', labelAge8: 'Navy sailors testing underwater submarines', labelAge5: 'Submarine divers', emoji: '🤿' },
            { id: 'c', labelAge8: 'Immigrant families moving to start new lives in America', labelAge5: 'Families moving to new homes in America', emoji: '🏡' },
          ],
          correctOptionId: 'c',
          explanationAge8:
            'Yes! More than 700 Third-Class passengers came from Ireland, England, Sweden, Syria, and across Europe hoping to build new lives in America.',
          explanationAge5:
            'Yes! Hundreds of hopeful families packed suitcases to start brand-new homes in America!',
        },
        {
          id: 't2-q4',
          cardId: 'titanic-day2-match',
          type: 'match',
          promptAge8: 'Match each part of Titanic to what happened there!',
          promptAge5: 'Match each room on Titanic to what was inside!',
          matchPairs: [
            {
              id: 'p1',
              leftEmoji: '🕰️',
              leftAge8: 'Grand Staircase',
              leftAge5: 'Grand Staircase',
              rightAge8: 'Carved oak stairs under a glass dome',
              rightAge5: 'Fancy wooden stairs & glass roof',
            },
            {
              id: 'p2',
              leftEmoji: '🔥',
              leftAge8: 'Bottom Boiler Rooms',
              leftAge5: 'Boiler Basement',
              rightAge8: '29 boilers with 159 coal furnaces making steam',
              rightAge5: 'Hot furnaces making steam go!',
            },
            {
              id: 'p3',
              leftEmoji: '📡',
              leftAge8: 'Marconi Wireless Shack',
              leftAge5: 'Radio Room',
              rightAge8: 'Sent Morse code messages across the waves',
              rightAge5: 'Tapped dot-and-dash beeps',
            },
          ],
          explanationAge8:
            'You know Titanic’s decks like Captain Smith himself!',
          explanationAge5:
            'Hooray! You explored Titanic from the top radio room down to the boilers!',
        },
      ],
    },
    {
      id: 'titanic-day-3',
      dayNumber: 3,
      title: 'Iceberg Ahead!',
      subtitle: 'A moonless starry night & underwater physics',
      estimatedMinutes: 9,
      badgeEmoji: '🧊',
      badgeName: 'Crow’s Nest Lookout',
      locationLabel: 'North Atlantic Ocean',
      yearLabel: 'April 14, 1912 • 11:40 PM',
      slides: [
        {
          id: 't3-s1',
          title: 'A Freezing, Mirror-Flat Sea',
          illustrationId: 'titanic-iceberg',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-nest',
              x: 22,
              y: 34,
              emoji: '🔭',
              label: 'Missing Binoculars!',
              detailAge8: 'Lookouts Frederick Fleet and Reginald Lee had NO binoculars — the officer who held the locker key had been transferred before departure!',
              detailAge5: 'Oops! The lookouts’ binoculars were locked in a cabinet and the key was left behind on land!',
            },
            {
              id: 'hs-tip',
              x: 68,
              y: 26,
              emoji: '🏔️',
              label: 'Top 10% Tip',
              detailAge8: 'With no moon and dead-calm water, there were no white foamy waves splashing the base of the iceberg to make it visible early.',
              detailAge5: 'With no moon and zero splashy waves, the dark ice was super sneaky in the night!',
            },
            {
              id: 'hs-under',
              x: 68,
              y: 72,
              emoji: '🧊',
              label: '90% Underwater Shelf',
              detailAge8: 'Ice is slightly lighter than liquid seawater, so 9/10ths of an iceberg floats beneath the surface like a hidden mountain.',
              detailAge5: 'Nine-tenths of the giant iceberg hid below the water like an underwater mountain!',
            },
          ],
          textAge8:
            'All day on Sunday, April 14, nearby ships sent radio warnings. Icebergs from Greenland were floating in the area. That night, the air dropped below freezing. There was no moon. The sea was also very flat. So no white waves splashed on icebergs to show them.',
          textAge5:
            'On Sunday night, April 14, the air turned freezing cold and there was no moon. High up in the Crow’s Nest basket, two lookouts squinted into the dark!',
          funFact: 'Tap the glowing pins on the ship and iceberg to discover why the ice was so hard to spot!',
        },
        {
          id: 't3-s2',
          title: '90% Hidden Under the Waves',
          illustrationId: 'titanic-iceberg',
          cameraFocus: 'right',
          widgetId: 'titanic-iceberg-depth',
          textAge8:
            'At 11:40 PM, lookout Frederick Fleet saw a dark shape blocking the stars. He rang the warning bell three times. Then he called the bridge on the phone: "Iceberg, right ahead!" Most of an iceberg, 90%, sits underwater. So a sharp shelf of ice stuck out below.',
          textAge5:
            'At 11:40 at night, lookout Frederick spotted a giant mountain of ice! He rang the bell "DING-DING-DING!" and yelled, "Iceberg, right ahead!"',
        },
        {
          id: 't3-s3',
          title: 'Six Watertight Compartments',
          illustrationId: 'titanic-iceberg',
          cameraFocus: 'bottom',
          widgetId: 'titanic-compartments',
          vocab: {
            term: 'Watertight Compartment',
            pronunciation: 'WAW-ter-tyt kum-PART-ment',
            meaningAge8: 'Divided lower rooms in a ship’s hull with heavy steel doors designed to trap water if the hull is damaged.',
            meaningAge5: 'Special rooms in the bottom of a ship with strong doors meant to keep ocean water from spreading!',
          },
          textAge8:
            'First Officer Murdoch told the crew to turn hard to port. That means left. The ship almost missed the iceberg. But ice under the water popped rivets along 300 feet of the hull. Water rushed into 6 front watertight rooms. She could stay afloat with 4 rooms flooded, but not 6!',
          textAge5:
            'Titanic steered fast, but the underwater ice bumped the hull and popped tiny openings across 6 bottom rooms. Titanic could float with 4 rooms wet, not 6!',
        },
        {
          id: 't3-s4',
          title: 'Why Water Spilled Over Like an Ice-Cube Tray',
          illustrationId: 'titanic-iceberg',
          cameraFocus: 'left',
          textAge8:
            'Why did newspapers call Titanic "practically unsinkable"? She had 16 big rooms with electric steel doors. But the walls did not go all the way up to the top decks. They were open at the top, like an ice-cube tray! The 6 front rooms filled and pulled the bow down. Then water spilled over each wall into the next room.',
          textAge5:
            'The walls between the bottom rooms were open at the top, just like an ice-cube tray in your freezer! When the front tipped down, water spilled from one room to the next.',
        },
      ],
      questions: [
        {
          id: 't3-q1',
          cardId: 'titanic-iceberg-hidden',
          type: 'multiple-choice',
          promptAge8: 'Roughly how much of an iceberg’s mass hides beneath the ocean surface?',
          promptAge5: 'How much of an iceberg hides underneath the water?',
          hintAge8: 'Use your Iceberg X-Ray Vision — only 10% sticks up into the air!',
          hintAge5: 'Almost ALL of it hides underwater!',
          options: [
            { id: 'a', labelAge8: 'Only about 10% is underwater', labelAge5: 'Only a tiny bit at the bottom', emoji: '💧' },
            { id: 'b', labelAge8: 'Exactly half above and half below (50%)', labelAge5: 'Half above, half below', emoji: '⚖️' },
            { id: 'c', labelAge8: 'About 90% is hidden underwater', labelAge5: 'Almost all of it (90%) hides underwater!', emoji: '🧊' },
          ],
          correctOptionId: 'c',
          explanationAge8:
            'Exactly! About 90% of an iceberg floats underwater, creating wide hidden ledges of rock-hard glacier ice.',
          explanationAge5:
            'You got it! Nine-tenths (90%) of an iceberg hides underneath the waves!',
        },
        {
          id: 't3-q2',
          cardId: 'titanic-crows-nest',
          type: 'multiple-choice',
          promptAge8: 'Where were lookouts Frederick Fleet and Reginald Lee stationed — without binoculars — to watch for ice?',
          promptAge5: 'What was the high-up lookout basket on Titanic’s mast called?',
          options: [
            { id: 'a', labelAge8: 'The Crow’s Nest high on the forward mast', labelAge5: 'The Crow’s Nest', emoji: '🔭' },
            { id: 'b', labelAge8: 'The underwater propeller tunnel', labelAge5: 'The bottom engine room', emoji: '⚙️' },
            { id: 'c', labelAge8: 'Inside the dummy fourth funnel', labelAge5: 'Inside the 4th chimney', emoji: '🏭' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! They stood 95 feet above the water in the Crow’s Nest on the foremast, scanning with their bare eyes because the binocular locker key was missing.',
          explanationAge5:
            'Right! It was called the Crow’s Nest, way up high on the front mast!',
        },
        {
          id: 't3-q3',
          cardId: 'titanic-compartments',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Titanic could float safely with up to 4 front compartments flooded, but the iceberg opened 6.',
          promptAge5: 'Fact or Fib: Titanic could float with 4 wet bottom rooms, but the iceberg let water into 6 rooms.',
          correctBool: true,
          explanationAge8:
            'Fact! Designer Thomas Andrews inspected the hull and realized 6 flooded compartments would pull the bow low enough for water to spill over the bulkheads.',
          explanationAge5:
            'Fact! Four wet rooms would have been okay, but 6 was too heavy for the front of the ship.',
        },
        {
          id: 't3-q4',
          cardId: 'titanic-day3-match',
          type: 'match',
          promptAge8: 'Match each April 14 clue to why it mattered that night!',
          promptAge5: 'Match each clue from the icy night!',
          matchPairs: [
            {
              id: 'i1',
              leftEmoji: '🌑',
              leftAge8: 'Moonless, Calm Sea',
              leftAge5: 'No Moon or Waves',
              rightAge8: 'No white wave foam splashed the iceberg base',
              rightAge5: 'Made the dark iceberg super hard to see',
            },
            {
              id: 'i2',
              leftEmoji: '🔔',
              leftAge8: 'Three Bell Rings',
              leftAge5: 'Ding-Ding-Ding!',
              rightAge8: 'Warning signal for "Object dead ahead!"',
              rightAge5: 'Lookout’s bell warning Captain’s bridge',
            },
            {
              id: 'i3',
              leftEmoji: '🧊',
              leftAge8: 'Ice-Cube Tray Walls',
              leftAge5: 'Open-Top Walls',
              rightAge8: 'Water spilled from compartment 6 into 7',
              rightAge5: 'Let water spill over into the next room',
            },
          ],
          explanationAge8:
            'Sharp detective reasoning! Every one of those factors shaped what happened on April 14.',
          explanationAge5:
            'Great job! You solved all three clues from that chilly starry night!',
        },
      ],
    },
    {
      id: 'titanic-day-4',
      dayNumber: 4,
      title: 'Heroes & Rescue at Sea',
      subtitle: 'SOS signals, brave helpers & RMS Carpathia',
      estimatedMinutes: 9,
      badgeEmoji: '🛟',
      badgeName: 'Ocean Rescuer',
      locationLabel: '58 Miles Across the Ice',
      yearLabel: 'April 15, 1912 • Dawn',
      slides: [
        {
          id: 't4-s1',
          title: 'Beaming SOS Into the Night',
          illustrationId: 'titanic-rescue',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-boats',
              x: 34,
              y: 68,
              emoji: '🚣',
              label: '"Unsinkable" Molly Brown',
              detailAge8: 'In Lifeboat No. 6, brave passenger Margaret "Molly" Brown took an oar, wrapped shivering passengers in furs, and encouraged everyone to keep rowing to stay warm!',
              detailAge5: 'Brave helper Molly Brown handed out warm coats in Lifeboat 6 and helped row the oars all night!',
            },
            {
              id: 'hs-carpathia',
              x: 68,
              y: 44,
              emoji: '🚢',
              label: 'RMS Carpathia',
              detailAge8: 'Carpathia normally sailed at 14 knots, yet her crew pushed her engines to 17.5 knots — faster than she had ever gone in her life!',
              detailAge5: 'Rescue ship Carpathia zoomed faster than she had EVER gone before to reach the lifeboats!',
            },
          ],
          vocab: {
            term: 'SOS',
            pronunciation: 'ess-oh-ess',
            meaningAge8: 'The universal Morse code distress call (... --- ...), chosen because 3 dots, 3 dashes, and 3 dots is unmistakable in an emergency.',
            meaningAge5: 'A special 3-letter radio call that tells every ship nearby: "Please come help right now!"',
          },
          textAge8:
            'Captain Smith told the radio men to call for help right away. Jack Phillips and Harold Bride tapped out the old signal "CQD." They also sent the new signal used around the world, "SOS." Officers fired bright white rockets high above the sea.',
          textAge5:
            'Brave helpers in the radio room tapped out "SOS — come help!" while sailors launched bright white rockets like fireworks to signal nearby ships!',
          funFact: 'Tap the lifeboat and rescue ship pins above to meet two real-life heroes!',
        },
        {
          id: 't4-s2',
          title: 'Why Were There Only 20 Lifeboats?',
          illustrationId: 'titanic-rescue',
          cameraFocus: 'left',
          widgetId: 'titanic-lifeboats-math',
          textAge8:
            'Shipbuilder Alexander Carlisle once planned room for 64 lifeboats. But old British rules from 1894 asked for just 16! The ship had 20 boats. That was more than the law said. But it was not enough. The boats had room for 1,178 of the 2,224 people on board. Sadly, over 1,500 people died before help came.',
          textAge5:
            'Old ship rules were way out of date, so Titanic only carried 20 lifeboats — only enough seats for about half the people. Crew members helped mothers and children climb safely into the wooden boats.',
        },
        {
          id: 't4-s3',
          title: 'Captain Rostron’s Full-Speed Dash',
          illustrationId: 'titanic-rescue',
          cameraFocus: 'right',
          textAge8:
            'A ship called RMS Carpathia was 58 miles away. Its radio man, Harold Cottam, was untying his shoes for bed. He kept his headphones on one more minute. Then he heard Titanic’s SOS! Captain Arthur Rostron shut off the hot water and heat on his ship. That sent all the steam to the engines.',
          textAge5:
            'On a ship 58 miles away named Carpathia, the radio helper was about to go to bed when he heard Titanic’s SOS! Captain Rostron sent all his steam power to the engines and zoomed through the ice!',
          funFact: 'Bandleader Wallace Hartley and Titanic’s eight musicians bravely played music on deck to keep everyone calm.',
        },
        {
          id: 't4-s4',
          title: 'Sunrise Rescue of 705 Survivors',
          illustrationId: 'titanic-rescue',
          cameraFocus: 'center-zoom',
          textAge8:
            'Carpathia dodged six giant icebergs in the dark. She got there at 4:00 AM, as pink dawn lit the sky. The crew let down rope ladders and canvas swings for little kids. They gave out warm blankets and soup. They saved 705 people and brought them safely to New York.',
          textAge5:
            'At sunrise, Carpathia arrived! Sailors lifted little kids up in cozy canvas swings, shared warm blankets and hot soup, and brought 705 people safely to New York!',
        },
      ],
      questions: [
        {
          id: 't4-q1',
          cardId: 'titanic-sos',
          type: 'multiple-choice',
          promptAge8: 'Why was "SOS" chosen by world radio operators as the international distress signal?',
          promptAge5: 'What famous 3-letter help call did Titanic tap on the radio?',
          options: [
            { id: 'a', labelAge8: 'Because 3 dots, 3 dashes, 3 dots is super clear & easy to recognize', labelAge5: 'SOS (3 dots, 3 dashes, 3 dots!)', emoji: '🆘' },
            { id: 'b', labelAge8: 'Because it stood for Captain Smith’s middle name', labelAge5: 'CAT (Meow!)', emoji: '🐱' },
            { id: 'c', labelAge8: 'Because only submarines were allowed to use it', labelAge5: 'BUS (Honk-honk!)', emoji: '🚌' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Yes! Contrary to myths, SOS doesn’t actually stand for words — its unmistakable Morse rhythm (... --- ...) made it impossible to miss!',
          explanationAge5:
            'Yes! S-O-S! Three short beeps, three long beeps, three short beeps!',
        },
        {
          id: 't4-q2',
          cardId: 'titanic-carpathia',
          type: 'multiple-choice',
          promptAge8: 'How did Captain Arthur Rostron make RMS Carpathia go faster than her normal top speed during the rescue?',
          promptAge5: 'Which brave ship zoomed 58 miles through icebergs to rescue 705 people at dawn?',
          options: [
            { id: 'a', labelAge8: 'He attached giant kites to the ship’s funnels', labelAge5: 'A Viking dragon boat', emoji: '⛵' },
            { id: 'b', labelAge8: 'He turned off ship heating so RMS Carpathia’s engines got maximum steam', labelAge5: 'RMS Carpathia!', emoji: '🚢' },
            { id: 'c', labelAge8: 'He waited two days until the ocean warmed up', labelAge5: 'A yellow submarine', emoji: '🤿' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Brilliant leadership! Captain Rostron routed every bit of boiler steam to the engines, posted extra lookouts, and reached the lifeboats in just 3.5 hours.',
          explanationAge5:
            'Hooray for RMS Carpathia! She raced through the ice and rescued everyone in the lifeboats at sunrise!',
        },
        {
          id: 't4-q3',
          cardId: 'titanic-lifeboats-lesson',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Titanic’s 20 lifeboats had enough seats for every single one of the 2,224 people on board.',
          promptAge5: 'Fact or Fib: Titanic had enough lifeboat seats for every single person on board.',
          correctBool: false,
          explanationAge8:
            'Fib! Outdated 1894 laws only required 16 boats, and Titanic’s 20 boats held 1,178 people — just over half. Laws were rewritten immediately so every ship must carry seats for 100%+ of people aboard.',
          explanationAge5:
            'Fib! Twenty boats was only enough for about half the ship. Right afterward, a new rule made sure EVERY person gets a lifeboat seat!',
        },
        {
          id: 't4-q4',
          cardId: 'titanic-day4-match',
          type: 'match',
          promptAge8: 'Match each real person from April 15 to their brave act!',
          promptAge5: 'Match each helper to how they helped!',
          matchPairs: [
            {
              id: 'h1',
              leftEmoji: '🎧',
              leftAge8: 'Harold Cottam (Carpathia Radio)',
              leftAge5: 'Radio Helper Harold',
              rightAge8: 'Listened one extra minute before bed & caught SOS',
              rightAge5: 'Heard the SOS call on his headphones!',
            },
            {
              id: 'h2',
              leftEmoji: '🚣‍♀️',
              leftAge8: 'Margaret "Molly" Brown',
              leftAge5: 'Brave Molly Brown',
              rightAge8: 'Helped row Lifeboat 6 & shared warm coats',
              rightAge5: 'Rowed oars & shared warm coats',
            },
            {
              id: 'h3',
              leftEmoji: '🎻',
              leftAge8: 'Wallace Hartley’s Band',
              leftAge5: 'Ship Musicians',
              rightAge8: 'Played music on deck to calm passengers',
              rightAge5: 'Played calming music on deck',
            },
          ],
          explanationAge8:
            'Incredible! Remembering real helpers keeps history human and inspiring.',
          explanationAge5:
            'Yay! So many brave helpers worked together on that hard night!',
        },
      ],
    },
    {
      id: 'titanic-day-5',
      dayNumber: 5,
      title: 'Found on the Ocean Floor!',
      subtitle: '1985 deep-sea robots & how Titanic keeps ships safe today',
      estimatedMinutes: 9,
      badgeEmoji: '🤿',
      badgeName: 'Deep-Sea Detective',
      locationLabel: '12,500 Feet Underwater',
      yearLabel: 'September 1, 1985 – Today',
      slides: [
        {
          id: 't5-s1',
          title: 'A 73-Year Deep-Sea Mystery',
          illustrationId: 'titanic-wreck',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-sub',
              x: 24,
              y: 42,
              emoji: '🤖',
              label: 'Submersible & Robot Cameras',
              detailAge8: 'At 12,500 feet deep, water presses with 6,000 pounds per square inch — enough to crush a regular submarine flat! Only special titanium spheres and robots can dive here.',
              detailAge5: 'Way down deep, only super-strong robot cameras and special round submarines can visit!',
            },
            {
              id: 'hs-bowwreck',
              x: 68,
              y: 56,
              emoji: '🦠',
              label: 'Iron-Eating Microbes!',
              detailAge8: 'Scientists discovered a brand-new microscopic bacteria on the wreck named Halomonas titanicae that slowly nibbles iron into icicle shapes called "rusticles"!',
              detailAge5: 'Tiny invisible sea bugs live on the wreck and make orange icicles out of rust called "rusticles"!',
            },
          ],
          vocab: {
            term: 'Submersible',
            pronunciation: 'sub-MER-sih-bul',
            meaningAge8: 'A small, thick-walled deep-sea craft built to dive miles underwater under extreme ocean pressure.',
            meaningAge5: 'A super-strong mini submarine built to dive miles down to the dark ocean floor!',
          },
          textAge8:
            'For 73 years, explorers tried and failed to find Titanic. She lay 12,500 feet down, nearly 2.4 miles! That deep place is called the Midnight Zone. No sunlight reaches it, and the water is just above freezing. The pressure is 380 times stronger than at the beach.',
          textAge5:
            'For 73 whole years, nobody could find where Titanic rested! She lay over TWO MILES underwater where zero sunshine reaches.',
          funFact: 'Tap the yellow submersible and the ship’s bow above to uncover deep-sea secrets!',
        },
        {
          id: 't5-s2',
          title: 'Dive 2.4 Miles Into the Midnight Zone!',
          illustrationId: 'titanic-wreck',
          cameraFocus: 'left',
          widgetId: 'titanic-ocean-zones',
          textAge8:
            'On September 1, 1985, two scientists towed a camera sled named Argo. They were Dr. Robert Ballard and Jean-Louis Michel from France. Argo glided just above the seafloor. At 1:05 AM, a giant round steam boiler showed up on their screen. They had found Titanic!',
          textAge5:
            'In 1985, explorer Dr. Robert Ballard lowered a robot camera named Argo two miles down. Suddenly on his TV screen — BINGO! — Argo’s flashlight shone right onto Titanic!',
        },
        {
          id: 't5-s3',
          title: 'Respecting an Underwater Museum',
          illustrationId: 'titanic-wreck',
          cameraFocus: 'right',
          textAge8:
            'The next summer, Dr. Ballard went down inside Alvin, a small sub for three people. He brought a tiny robot named Jason Jr. on a cable. They took photos of the Grand Staircase opening and the bow railings. Ballard left a bronze memorial plaque behind. He did not take any treasures.',
          textAge5:
            'Dr. Ballard rode down in a tiny submarine named Alvin to take photos and leave a thank-you plaque, treating the ship gently like an underwater museum!',
        },
        {
          id: 't5-s4',
          title: 'How Titanic Protects Every Traveler Today',
          illustrationId: 'titanic-wreck',
          cameraFocus: 'center-zoom',
          textAge8:
            'Titanic changed sea travel for good. Countries signed a treaty called SOLAS. That stands for Safety of Life at Sea. Now ships must have a lifeboat seat for each person. They must hold drills, too. Someone must listen to the radio 24 hours a day. And the International Ice Patrol tracks icebergs by plane and satellite!',
          textAge5:
            'Because of Titanic, ships everywhere follow big safety rules today: lifeboat seats for EVERY person, practice drills, 24-hour radios, and airplanes & satellites watching for icebergs!',
        },
      ],
      questions: [
        {
          id: 't5-q1',
          cardId: 'titanic-ballard',
          type: 'multiple-choice',
          promptAge8: 'How did Dr. Robert Ballard and Jean-Louis Michel finally locate Titanic 2.4 miles underwater in 1985?',
          promptAge5: 'What did Dr. Robert Ballard use in 1985 to find Titanic deep under the sea?',
          options: [
            { id: 'a', labelAge8: 'Scuba divers swimming down with flashlights', labelAge5: 'Swimmers with goggles', emoji: '🏊' },
            { id: 'b', labelAge8: 'Towing the deep-sea robot camera sled Argo across the seabed', labelAge5: 'An underwater robot camera named Argo!', emoji: '🤖' },
            { id: 'c', labelAge8: 'Draining the water out of the North Atlantic', labelAge5: 'A giant fishing net', emoji: '🎣' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Yes! At 12,500 feet deep, human divers cannot survive the pressure — unmanned robot camera sled Argo spotted Titanic’s boiler on live video.',
          explanationAge5:
            'BINGO! Robot camera Argo shone bright lights on the ocean floor and found Titanic!',
        },
        {
          id: 't5-q2',
          cardId: 'titanic-timeline',
          type: 'order',
          promptAge8: 'Put these four milestones of the Titanic story in chronological order from FIRST to LAST!',
          promptAge5: 'Put the Titanic story in order from 1st to 3rd!',
          orderItems: [
            { id: 'o1', labelAge8: 'Workers build Titanic in Belfast (1909–1912)', labelAge5: 'Builders make Titanic', emoji: '🔨' },
            { id: 'o2', labelAge8: 'Carpathia rescues 705 survivors & SOLAS safety laws pass', labelAge5: 'Carpathia rescues people at sunrise', emoji: '🛟' },
            { id: 'o3', labelAge8: 'Dr. Ballard’s robot Argo discovers the wreck (1985)', labelAge5: 'Robot Argo finds Titanic underwater', emoji: '🤿' },
          ],
          explanationAge8:
            'Master timeline builder! Built 1909–1912, Carpathia rescue & SOLAS safety laws in 1912–1914, and deep-sea discovery in 1985.',
          explanationAge5:
            'Awesome order! First built, then Carpathia’s rescue, and years later found by robot Argo!',
        },
        {
          id: 't5-q3',
          cardId: 'titanic-safety-today',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Thanks to the SOLAS treaty and International Ice Patrol created after Titanic, ships today must carry lifeboats for everyone and track icebergs.',
          promptAge5: 'Fact or Fib: Today, every passenger ship MUST carry enough lifeboats for every single person on board.',
          correctBool: true,
          explanationAge8:
            'Fact! Since the International Ice Patrol began in 1914, no vessel following its iceberg warnings has been lost to an iceberg.',
          explanationAge5:
            'Fact! Every ship today carries lifeboats for everyone and listens to iceberg reports!',
        },
        {
          id: 't5-q4',
          cardId: 'titanic-day5-match',
          type: 'match',
          promptAge8: 'Match each modern ocean discovery or safety rule to its role!',
          promptAge5: 'Match each deep-sea helper to its job!',
          matchPairs: [
            {
              id: 'w1',
              leftEmoji: '📹',
              leftAge8: 'Argo Camera Sled',
              leftAge5: 'Robot Argo',
              rightAge8: 'Spotted Titanic’s boiler on Sept 1, 1985',
              rightAge5: 'Spotted Titanic with underwater cameras',
            },
            {
              id: 'w2',
              leftEmoji: '🛰️',
              leftAge8: 'International Ice Patrol',
              leftAge5: 'Ice Patrol Planes',
              rightAge8: 'Tracks Atlantic icebergs via plane & satellite',
              rightAge5: 'Watches icebergs from the sky to warn ships',
            },
            {
              id: 'w3',
              leftEmoji: '📜',
              leftAge8: 'SOLAS Treaty',
              leftAge5: 'New Ship Safety Rule',
              rightAge8: 'Requires 100%+ lifeboat seats & 24/7 radio',
              rightAge5: 'Lifeboat seat for every person!',
            },
          ],
          explanationAge8:
            'Congratulations! You have completed all 5 days of RMS Titanic!',
          explanationAge5:
            'Hooray! You are officially a Deep-Sea Titanic Detective!',
        },
      ],
    },
  ],
};
