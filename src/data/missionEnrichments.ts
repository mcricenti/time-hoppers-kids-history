import type { DeepFact, HistoricalPhoto } from '../types/history';

export interface MissionEnrichment {
  /** Only add a video after checking that the link plays the named video. */
  videoUrl?: string;
  videoTitle?: string;
  videoChannel?: string;
  historicalPhotos: HistoricalPhoto[];
  /** Newer segments keep their deep facts inside the mission itself. */
  deepFacts?: DeepFact[];
}

export const MISSION_ENRICHMENTS: Record<string, MissionEnrichment> = {
  // ================= RMS TITANIC =================
  'titanic-day-1': {
    historicalPhotos: [
      {
        src: '/photos/titanic-departing.jpg',
        year: 'April 10, 1912',
        credit: 'Francis Godolphin Osbourne Stuart / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photograph of RMS Titanic steaming out of Southampton, England on April 10, 1912 — look closely at the 4th funnel at the back with no dark coal smoke!',
        captionAge5:
          'A real photo of Titanic sailing away in 1912! Count the 4 tall chimneys on top!',
      },
    ],
    deepFacts: [
      {
        emoji: '🧼',
        title: '22 Tons of Soap & Tallow to Launch Her!',
        detailAge8:
          'When Titanic slid down the wooden slipway into the river in Belfast on May 31, 1911, workers coated the wooden tracks with 22 tons of soap, tallow, and train oil so the 26,000-ton steel hull could glide into the water in just 62 seconds!',
        detailAge5:
          'Builders smeared 22 TONS of slippery soap on the ramp so giant Titanic could slide smoothly into the water!',
      },
      {
        emoji: '🚂',
        title: '600 Tons of Coal Every Single Day!',
        detailAge8:
          'To keep Titanic moving at 22 knots (25 mph), 175 hardworking firemen shoveled 600 tons of coal into 159 roaring furnaces every day — enough coal to fill 6 entire railroad cars daily!',
        detailAge5:
          'Workers shoveled 600 tons of coal into the hot furnaces every single day to make steam!',
      },
      {
        emoji: '🐕',
        title: 'Titanic’s Giant Whistle Could Be Heard 11 Miles Away!',
        detailAge8:
          'Mounted on the front funnels were the largest brass steam whistles ever built — 4 feet tall! When Captain Smith blew them at departure, people 11 miles inland heard the deep rumble.',
        detailAge5:
          'Titanic’s giant brass horn was so loud that people 11 miles away could hear her say goodbye!',
      },
    ],
  },
  'titanic-day-2': {
    historicalPhotos: [
      {
        src: '/photos/titanic-staircase.jpg',
        year: 'c. 1911',
        credit: 'Bedford Lemere & Co. / Wikimedia Commons (Public Domain)',
        captionAge8:
          'The real Grand Staircase aboard Titanic’s identical twin sister ship RMS Olympic — no photos of Titanic’s own staircase survived, so historians study Olympic’s identical carved oak room!',
        captionAge5:
          'A real photo of the twin sister ship’s Grand Staircase — Titanic’s staircase looked just like this!',
      },
    ],
    deepFacts: [
      {
        emoji: '🐎',
        title: 'Electric Mechanical Horse in the Gym!',
        detailAge8:
          'Titanic’s gymnasium had a real exercise instructor, punching bags, stationary bicycles, and an electric "mechanical camel" and "mechanical horse" that bounced riders up and down for fun workouts!',
        detailAge5:
          'Titanic’s gym actually had an electric bumpy robot horse and camel that kids and grown-ups could ride for exercise!',
      },
      {
        emoji: '🍽️',
        title: '10-Course Dinner & 15,000 Plates!',
        detailAge8:
          'First-Class dinner lasted hours with 10 fancy courses — from oysters and roasted duck to chocolate éclairs! Even Third-Class families ate fresh oatmeal, roast beef, and plum pudding prepared by 60 chefs.',
        detailAge5:
          'Sixty busy chefs baked fresh bread, pancakes, and chocolate éclairs every day for over 2,200 hungry passengers!',
      },
      {
        emoji: '🐶',
        title: 'Three Tiny Dogs Survived!',
        detailAge8:
          'Twelve pet dogs sailed aboard Titanic (mostly in heated kennels on deck). Three tiny lapdogs — two Pomeranians and one Pekingese — were wrapped in blankets by their owners and rescued safely in lifeboats!',
        detailAge5:
          'Three tiny fluffy puppies were tucked inside warm blankets and rescued safely in the lifeboats!',
      },
    ],
  },
  'titanic-day-3': {
    historicalPhotos: [
      {
        src: '/photos/titanic-iceberg.jpg',
        year: 'April 15, 1912',
        credit: 'Steward aboard SS Prinz Adalbert / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Photographed the very next morning (April 15, 1912) near the wreck site by a steward on the ship Prinz Adalbert — notice the dark scrape mark along the waterline believed to be red hull paint from Titanic!',
        captionAge5:
          'A real 1912 photo of the giant icy mountain spotted right where Titanic sailed the night before!',
      },
    ],
    deepFacts: [
      {
        emoji: '❄️',
        title: 'An Iceberg Born 3,000 Years Earlier!',
        detailAge8:
          'Glaciologists estimate the iceberg Titanic struck broke off a massive glacier in Greenland around 1910 — made of compressed snow that had fallen on Greenland over 3,000 years ago, around the time of King Tut!',
        detailAge5:
          'That giant iceberg was made of ancient snow that fell in icy Greenland thousands of years before Titanic was even built!',
      },
      {
        emoji: '🔑',
        title: 'The Missing Locker Key Sold for $100,000+!',
        detailAge8:
          'Second Officer David Blair was reassigned to another ship right before Titanic sailed and accidentally left with the Crow’s Nest binocular locker key in his pocket — that tiny brass key sold at auction nearly 100 years later for over $130,000!',
        detailAge5:
          'The tiny lost key to the lookouts’ binocular cabinet was kept for 95 years and later sold at a museum auction!',
      },
      {
        emoji: '⏱️',
        title: 'Only 37 Seconds to Turn an 882-Foot Ship!',
        detailAge8:
          'From the moment Frederick Fleet spotted the iceberg to the grazing impact took just 37 seconds! Because a 52,000-ton ship has huge momentum, Titanic needed half a mile to come to a complete stop.',
        detailAge5:
          'Giant ships take a super long time to turn — the crew only had 37 seconds after spotting the iceberg!',
      },
    ],
  },
  'titanic-day-4': {
    historicalPhotos: [
      {
        src: '/photos/titanic-lifeboat.jpg',
        year: 'April 15, 1912',
        credit: 'Passenger aboard RMS Carpathia / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photograph snapped from the deck of rescue ship RMS Carpathia on the morning of April 15, 1912 as one of Titanic’s crowded wooden lifeboats rowed up to safety!',
        captionAge5:
          'A real 1912 photo taken from rescue ship Carpathia as a Titanic lifeboat arrived safely at sunrise!',
      },
    ],
    deepFacts: [
      {
        emoji: '🧒',
        title: 'The Youngest Survivor Was Only 2 Months Old!',
        detailAge8:
          'Millvina Dean was just 9 weeks old when her parents placed her in a mail sack to lift her safely onto Carpathia! She grew up in England and lived to age 97, sharing Titanic’s story until 2009.',
        detailAge5:
          'The tiniest baby rescued from Titanic, Millvina Dean, was only 2 months old — lifted up gently in a cozy canvas bag!',
      },
      {
        emoji: '🍞',
        title: 'Chief Baker Charles Joughin Tossed Deck Chairs!',
        detailAge8:
          'Titanic’s Chief Baker Charles Joughin helped women into lifeboats, then threw dozens of wooden deck chairs overboard so swimmers had floating wood to grab onto — and survived 2 hours in freezing water himself!',
        detailAge5:
          'Titanic’s friendly head baker tossed floating wooden chairs into the sea to help people stay afloat!',
      },
      {
        emoji: '🏅',
        title: 'Survivors Gifted Captain Rostron a Loving Cup!',
        detailAge8:
          'Grateful survivors — led by Margaret "Molly" Brown — presented Carpathia’s Captain Arthur Rostron with a gleaming silver cup and medals for every single crew member who stayed awake all night to rescue them.',
        detailAge5:
          'Thankful families gave Carpathia’s brave captain a shiny silver trophy cup and medals for his whole crew!',
      },
    ],
  },
  'titanic-day-5': {
    historicalPhotos: [
      {
        src: '/photos/titanic-wreck-real.jpg',
        year: 'June 2004',
        credit: 'NOAA / Institute for Exploration / University of Rhode Island (Public Domain)',
        captionAge8:
          'A real deep-sea photograph of RMS Titanic’s famous bow resting 12,500 feet underwater in the North Atlantic, draped in orange "rusticles" formed by iron-eating sea microbes!',
        captionAge5:
          'A real underwater robot photo of Titanic’s front bow resting peacefully two miles under the ocean!',
      },
    ],
    deepFacts: [
      {
        emoji: '🕵️',
        title: 'Ballard’s Discovery Was Actually a Top-Secret Mission!',
        detailAge8:
          'Dr. Robert Ballard used a clever trick to find Titanic: he didn’t hunt for the giant hull — he hunted for the 1-mile-long trail of lighter debris scattered by ocean currents, which led Argo straight to the ship!',
        detailAge5:
          'Smart detective trick: Dr. Ballard followed a trail of tiny scattered ship pieces on the ocean floor straight to Titanic!',
      },
      {
        emoji: '✈️',
        title: 'International Ice Patrol Has Zero Iceberg Losses!',
        detailAge8:
          'Operated by the U.S. Coast Guard since 1914, the International Ice Patrol flies radar-equipped Hercules airplanes over the North Atlantic every spring to broadcast daily iceberg maps to every ship at sea.',
        detailAge5:
          'Every spring since 1914, Coast Guard airplanes fly over the ocean spotting icebergs so ships steer safely around them!',
      },
      {
        emoji: '👞',
        title: 'Why Leather Shoes Still Rest on the Seafloor',
        detailAge8:
          'While wood and cloth dissolved decades ago, tannic acid in 1912 leather shoes kept deep-sea microbes from eating them — quiet reminders of the real people who sailed aboard Titanic.',
        detailAge5:
          'Explorers treat the deep-sea site gently like a peaceful underwater museum to remember everyone who sailed in 1912.',
      },
    ],
  },

  // ================= ANCIENT EGYPT =================
  'egypt-day-1': {
    // Checked Dec 2026: this ID is National Geographic's "Ancient Egypt 101".
    videoUrl: 'https://www.youtube.com/watch?v=hO1tzmi1V5g',
    videoTitle: 'Ancient Egypt 101',
    videoChannel: 'National Geographic',
    historicalPhotos: [
      {
        src: '/photos/egypt-nile-real.jpg',
        year: 'Modern Egypt',
        credit: 'Wikimedia Commons (CC / Public Domain)',
        captionAge8:
          'Traditional triangular-sailed felucca boats still glide down Egypt’s sparkling Nile River today, framed by lush green palm groves and golden desert hills beyond!',
        captionAge5:
          'A real photo of white sailboats gliding down the blue Nile River past green palm trees in Egypt!',
      },
    ],
    deepFacts: [
      {
        emoji: '🐊',
        title: 'Hippos & Crocodiles Shared the River!',
        detailAge8:
          'Ancient Nile boatmen had to watch out for giant 15-foot Nile crocodiles and grumpy 3,000-pound hippopotamuses snoozing in the reeds! Egyptians even honored the crocodile god Sobek for river strength.',
        detailAge5:
          'Giant splashing hippos and sneaky crocodiles lived right in the Nile River alongside the reed boats!',
      },
      {
        emoji: '🍞',
        title: 'Ancient Egyptians Invented Puffy Bread & Toothpaste!',
        detailAge8:
          'Egyptians discovered wild yeast to bake fluffy risen loaves — and because desert wind blew tiny sand grains into their flour, they invented early mint-and-rock-salt toothpaste and breath mints made of cinnamon and honey!',
        detailAge5:
          'Ancient Egyptians invented puffy baked bread AND sweet honey-and-cinnamon breath mints!',
      },
      {
        emoji: '📅',
        title: 'Egyptians Created the 365-Day Solar Calendar!',
        detailAge8:
          'By watching the bright star Sirius reappear in the dawn sky right before the yearly Nile flood, Egyptian astronomers calculated a 365-day year divided into twelve 30-day months plus 5 festival days!',
        detailAge5:
          'Watching the bright morning star helped Ancient Egyptians invent our 365-day year calendar!',
      },
    ],
  },
  'egypt-day-2': {
    historicalPhotos: [
      {
        src: '/photos/egypt-tut-mask.jpg',
        year: 'c. 1323 BCE (Found 1922)',
        credit: 'Egyptian Museum, Cairo / Wikimedia Commons',
        captionAge8:
          'The real 24-pound solid gold burial mask of boy Pharaoh Tutankhamun, inlaid with blue lapis lazuli, turquoise, quartz, and obsidian — over 3,300 years old!',
        captionAge5:
          'A real photo of King Tut’s sparkling 3,300-year-old solid gold mask!',
      },
    ],
    deepFacts: [
      {
        emoji: '☄️',
        title: 'King Tut Owned a Dagger Made From a Space Meteorite!',
        detailAge8:
          'Modern X-ray scans proved that a shiny iron dagger found wrapped beside King Tut was forged from real nickel-rich iron that fell to Earth inside a meteorite — Egyptians called it "iron from the sky"!',
        detailAge5:
          'Whoa! King Tut actually had a shiny royal dagger made out of metal from a real shooting-star space rock!',
      },
      {
        emoji: '👸',
        title: 'Cleopatra Lived Closer to iPhones Than to the Great Pyramid!',
        detailAge8:
          'Mind-blowing timeline fact: the Great Pyramid was built around 2560 BCE, Cleopatra ruled around 50 BCE (2,510 years later!), and we live ~2,075 years after Cleopatra — Ancient Egypt lasted THAT long!',
        detailAge5:
          'Ancient Egypt lasted SO long that when Queen Cleopatra lived, the Great Pyramids were already over 2,500 years old!',
      },
      {
        emoji: '🎲',
        title: 'Senet Is One of the World’s Oldest Board Games!',
        detailAge8:
          'Over 5,000 years old, Senet had 30 squares and wooden game pieces shaped like cones and spools. Both pharaohs and everyday kids loved playing Senet on sunny evenings!',
        detailAge5:
          'Egyptian kids and kings both loved playing a 30-square board game called Senet!',
      },
    ],
  },
  'egypt-day-3': {
    historicalPhotos: [
      {
        src: '/photos/egypt-giza-real.jpg',
        year: 'c. 2560 BCE',
        credit: 'Wikimedia Commons (CC / Public Domain)',
        captionAge8:
          'A real photograph of the Great Sphinx guarding the colossal Pyramids of Giza on the edge of the desert — still standing proud more than 4,500 years after Pharaoh Khufu!',
        captionAge5:
          'A real photo of the giant Great Sphinx and the tall Pyramids of Giza still standing today!',
      },
    ],
    deepFacts: [
      {
        emoji: '❄️',
        title: 'Natural Air Conditioning Inside the Pyramid!',
        detailAge8:
          'Even when scorching desert temperatures outside top 110°F, the massive 6-million-ton stone walls keep the inner chambers of the Great Pyramid at a steady, comfortable 68°F all year round!',
        detailAge5:
          'Even on super hot desert days, the super-thick pyramid stones keep the inside cool like air conditioning!',
      },
      {
        emoji: '🏗️',
        title: 'Builders Left Funny Team Nicknames on Hidden Stones!',
        detailAge8:
          'Builders at Giza painted their crew names on stones. One crew at the Great Pyramid called itself "The Friends of Khufu." At King Menkaure’s smaller pyramid nearby, another crew called itself "The Drunkards of Menkaure"!',
        detailAge5:
          'Pyramid builders painted proud team names like "The Friends of Khufu" right on the hidden stone blocks!',
      },
      {
        emoji: '🚢',
        title: 'A 143-Foot Full-Size Wooden Boat Was Buried Beside It!',
        detailAge8:
          'In 1954, archaeologists discovered a sealed stone pit beside Khufu’s pyramid holding 1,224 cedarwood puzzle pieces of a 143-foot royal solar ship — built without a single metal nail, held together entirely by ropes!',
        detailAge5:
          'Builders buried a giant 143-foot wooden ship puzzle right beside the Great Pyramid — tied together with ropes and zero nails!',
      },
    ],
  },
  'egypt-day-4': {
    historicalPhotos: [
      {
        src: '/photos/egypt-bastet-cat.jpg',
        year: 'c. 600 BCE',
        credit: 'British Museum / Wikimedia Commons',
        captionAge8:
          'The famous bronze "Gayer-Anderson Cat" statue of goddess Bastet wearing a real gold nose ring, earrings, and carved silver pectoral collar — proof of how deeply Egyptians honored cats!',
        captionAge5:
          'A real 2,600-year-old bronze statue of a royal Egyptian cat wearing fancy gold earrings!',
      },
    ],
    deepFacts: [
      {
        emoji: '🧵',
        title: 'Over 1,000 Yards of Linen Cloth Per Mummy!',
        detailAge8:
          'Wrapping a single royal mummy took 15 days and over 1,000 yards of fine woven linen — longer than TEN football fields of bandages carefully wrapped around every single finger and toe!',
        detailAge5:
          'Wrapping a royal mummy took TEN football fields of soft white cloth strips — wrapping every single toe!',
      },
      {
        emoji: '🔥',
        title: 'People Saved Cats First in a House Fire!',
        detailAge8:
          'Greek traveler Herodotus wrote that if an Egyptian house caught fire, families ran inside to rescue their pet cats FIRST — and hurting a cat was strictly against the law!',
        detailAge5:
          'Egyptians loved their pet kitties so much that there were strict laws protecting every cat in the land!',
      },
      {
        emoji: '👁️',
        title: 'Both Boys & Girls Wore Cool Eyeliner ("Kohl")!',
        detailAge8:
          'Egyptian men, women, and children painted dark green or black eyeliner around their eyes — not just for style, it blocked blinding desert sun glare (just like football players’ eye black!) and kept dust infections away!',
        detailAge5:
          'Egyptians painted dark eyeliner around their eyes like natural sunglasses to block bright desert glare!',
      },
    ],
  },
  'egypt-day-5': {
    historicalPhotos: [
      {
        src: '/photos/egypt-rosetta-real.jpg',
        year: '196 BCE (Found 1799)',
        credit: 'British Museum / Wikimedia Commons',
        captionAge8:
          'The real 1,680-pound Rosetta Stone on display in London — look closely to see the three bands of carving: Hieroglyphics at the top, Demotic in the middle, and Ancient Greek at the bottom!',
        captionAge5:
          'A real photo of the giant Rosetta Stone — the magic clue rock that unlocked secret Egyptian picture writing!',
      },
    ],
    deepFacts: [
      {
        emoji: '🦉',
        title: 'Why There Are Zero Vowels in Hieroglyphs!',
        detailAge8:
          'Like texting "C U L8R", Egyptian scribes left out most vowels — writing only consonant sounds! That’s why Egyptologists sometimes guess vowels when pronouncing 4,000-year-old names.',
        detailAge5:
          'Ancient Egyptian scribes took shortcuts by leaving out vowels — kind of like spelling "cat" as just "C-T"!',
      },
      {
        emoji: '👧',
        title: 'Did Kids Go to School in Ancient Egypt?',
        detailAge8:
          'Only about 1 in 100 people learned to read and write — mostly future scribes, doctors, and royal princesses! Scribes were respected so highly they didn’t even have to pay taxes or haul heavy rocks!',
        detailAge5:
          'Kids who mastered all 700 picture signs grew up to have one of the coolest, most respected jobs in Egypt!',
      },
      {
        emoji: '📐',
        title: 'Egyptians Used Fractions & Geometry 4,000 Years Ago!',
        detailAge8:
          'A famous 18-foot papyrus scroll called the Rhind Mathematical Papyrus is actually an ancient math textbook filled with 84 word problems about dividing bread loaves fairly and measuring pyramid slopes!',
        detailAge5:
          'Historians found an 18-foot-long ancient scroll that was literally a 3,600-year-old math homework book!',
      },
    ],
  },

  // ================= HISTORY OF TEXAS =================
  'texas-day-1': {
    historicalPhotos: [
      {
        src: '/photos/texas-bluebonnets-real.jpg',
        year: 'Texas Springtime',
        credit: 'Wikimedia Commons (CC / Public Domain)',
        captionAge8:
          'A real Texas meadow carpeted in wild bluebonnets — the beloved state flower that has bloomed across East and Central Texas since the days of Caddo villages!',
        captionAge5:
          'A real photo of a sunny Texas field covered in bright bluebonnet flowers!',
      },
    ],
    deepFacts: [
      {
        emoji: '🦕',
        title: 'Real Dinosaur Footprints Cross Texas Rivers!',
        detailAge8:
          'Long before humans arrived, giant 70-foot sauropods and meat-eating Acrocanthosaurus walked through muddy Texas lagoons! Today you can still wade beside their real fossilized footprints in Dinosaur Valley State Park near Glen Rose, Texas!',
        detailAge5:
          'You can actually visit a Texas river park today and stand right inside real giant dinosaur footprints in the rock!',
      },
      {
        emoji: '🥤',
        title: 'Dr Pepper Was Invented in Waco, Texas in 1885!',
        detailAge8:
          'Before Coca-Cola even existed, pharmacist Charles Alderton mixed 23 fruity soda-fountain flavors at Morrison’s Old Corner Drug Store in Waco, Texas in 1885 — creating Dr Pepper!',
        detailAge5:
          'Fun Texas treat: Dr Pepper soda was invented in Waco, Texas over 140 years ago — even older than Coca-Cola!',
      },
      {
        emoji: '🦇',
        title: '1.5 Million Bats Live Under One Bridge in Austin!',
        detailAge8:
          'Every summer sunset in Texas’s capital city Austin, 1.5 million Mexican free-tailed bats fly out from beneath the Congress Avenue Bridge — eating tons of flying insects like moths and beetles every single night!',
        detailAge5:
          'Every summer night in Austin, Texas, over a million friendly little bats swoop out from under a bridge to eat pesky bugs!',
      },
    ],
  },
  'texas-day-2': {
    historicalPhotos: [
      {
        src: '/photos/texas-alamo-real.jpg',
        year: 'Built 1718 • San Antonio',
        credit: 'Wikimedia Commons (CC / Public Domain)',
        captionAge8:
          'A real photograph of the historic Alamo mission chapel in San Antonio, Texas — standing over 300 years old right in the center of the city!',
        captionAge5:
          'A real photo of the famous stone Alamo in San Antonio, Texas!',
      },
    ],
    deepFacts: [
      {
        emoji: '🏛️',
        title: 'The Texas Capitol Is Taller Than the U.S. Capitol!',
        detailAge8:
          'Built out of rosy pink Texas granite in Austin in 1888, the Texas State Capitol rises 302.6 feet tall — roughly 14 feet taller than the U.S. Capitol building in Washington, D.C.!',
        detailAge5:
          'Texas’s pink stone Capitol building in Austin is actually even taller than the U.S. Capitol in Washington, D.C.!',
      },
      {
        emoji: '🇨🇱',
        title: 'Don’t Mix Up Texas’s Flag With Chile’s Flag!',
        detailAge8:
          'Texas’s Lone Star flag (1839) and the country of Chile’s flag (1817) look almost like twins! Spot the difference: Texas’s blue bar runs ALL the way down the left side, while Chile’s blue is just a top-left square.',
        detailAge5:
          'Look closely at the Texas flag: the blue stripe with the big white star goes all the way from top to bottom!',
      },
      {
        emoji: '⏰',
        title: 'The 18-Minute Battle That Won a Country!',
        detailAge8:
          'At San Jacinto on April 21, 1836, Sam Houston’s troops marched quietly across tall prairie grass at 3:30 PM while Santa Anna’s camp rested — winning one of the fastest decisive victories in world history in just 18 minutes!',
        detailAge5:
          'Sam Houston’s surprise victory at San Jacinto lasted only 18 minutes — shorter than one cartoon episode!',
      },
    ],
  },
  'texas-day-3': {
    historicalPhotos: [
      {
        src: '/photos/texas-longhorn-real.jpg',
        year: 'Texas Prairie',
        credit: 'Wikimedia Commons (CC / Public Domain)',
        captionAge8:
          'A real Texas Longhorn steer showing off its unmistakable wide curving horns — descendants of hardy Spanish cattle brought to Texas over 500 years ago!',
        captionAge5:
          'A real photo of a gentle Texas Longhorn with super-wide curved horns!',
      },
    ],
    deepFacts: [
      {
        emoji: '🤠',
        title: '1 in 4 Trail Cowboys Was Black or Mexican!',
        detailAge8:
          'Old movies often forgot this true fact: historians estimate that roughly 25% of Texas cattle-trail cowboys were Black cowboys (like legendary roper Nat Love) and another huge share were Mexican Tejano vaqueros!',
        detailAge5:
          'Cowboy teams were super diverse — Black cowboys, Mexican vaqueros, and settlers all rode and worked together as a team!',
      },
      {
        emoji: '🐎',
        title: 'How the Word "Mustang" Came From Spanish!',
        detailAge8:
          'Wild prairie horses were called "mesteño" in Spanish (meaning "ownerless/stray"), which Texas cowboys pronounced "mustang"! Mustangs were fast, tough, and needed far less water than eastern farm horses.',
        detailAge5:
          'Wild Texas prairie horses got the cool name "mustang" from a Spanish word for roaming free!',
      },
      {
        emoji: '🔔',
        title: 'The Chuckwagon Cook Was Second Only to the Trail Boss!',
        detailAge8:
          'Nicknamed "Cookie", the chuckwagon chef woke up at 3:00 AM every morning to bake sourdough biscuits in iron Dutch ovens, steer the four-mule wagon over bumpy creeks, and even act as the trail’s barber and first-aid doctor!',
        detailAge5:
          'The rolling kitchen cook — called "Cookie" — woke up before sunrise to bake warm biscuits and even patched up scraped knees!',
      },
    ],
  },
  'texas-day-4': {
    historicalPhotos: [
      {
        src: '/photos/texas-spindletop-real.jpg',
        year: 'January 10, 1901',
        credit: 'John Trost / Library of Congress (Public Domain)',
        captionAge8:
          'The REAL 1901 photograph of the Spindletop Lucas Gusher near Beaumont, Texas — blasting a 150-foot black pillar of oil high above the wooden derrick tower!',
        captionAge5:
          'A REAL photo from 1901 of the giant Spindletop oil fountain shooting way up into the Texas sky!',
      },
    ],
    deepFacts: [
      {
        emoji: '🚗',
        title: 'Oil Dropped From $2 a Barrel to 3 Cents!',
        detailAge8:
          'Spindletop gushed so much oil so fast that oil suddenly became cheaper than drinking water in Beaumont! That affordable fuel helped make Henry Ford’s Model T car affordable for everyday families across America.',
        detailAge5:
          'So much oil burst out of Spindletop that it helped power the very first family cars and airplanes!',
      },
      {
        emoji: '⚡',
        title: 'Texas Has Its Own Power Grid & #1 Wind Power!',
        detailAge8:
          'Texas generates over a quarter of ALL wind electricity in the entire United States — with some West Texas wind turbine blades stretching longer than a Boeing 747 wing!',
        detailAge5:
          'Some spinning wind turbines in West Texas have white blades longer than a giant jumbo jet’s wings!',
      },
      {
        emoji: '🗺️',
        title: 'El Paso Is Closer to California Than to Houston!',
        detailAge8:
          'Texas is so wide (nearly 800 miles across!) that El Paso in West Texas is closer to San Diego, California than it is to Beaumont or Houston on the east side of Texas!',
        detailAge5:
          'Texas is SO wide that driving from one side to the other takes more than 12 whole hours!',
      },
    ],
  },
  'texas-day-5': {
    historicalPhotos: [
      {
        src: '/photos/texas-houston-real.jpg',
        year: 'July 24, 1969',
        credit: 'NASA Johnson Space Center (Public Domain)',
        captionAge8:
          'Real NASA photograph inside Houston’s Mission Control on July 24, 1969 — flight controllers waving flags and cheering in front of the giant glowing flight map as Apollo 11 splashed down safely!',
        captionAge5:
          'A real 1969 NASA photo of Houston’s Mission Control team cheering and waving flags when the astronauts made it home!',
      },
    ],
    deepFacts: [
      {
        emoji: '🏊',
        title: 'Astronauts Train Underwater in Houston’s 6.2-Million-Gallon Pool!',
        detailAge8:
          'Inside NASA’s Neutral Buoyancy Lab in Houston sits one of the world’s largest indoor pools — holding a full-size replica of the International Space Station underwater so astronauts can practice weightless spacewalks!',
        detailAge5:
          'In Houston, astronauts actually practice spacewalks inside a gigantic indoor swimming pool with a full-size space station underwater!',
      },
      {
        emoji: '🐾',
        title: 'Armadillos Can Hold Their Breath & Walk Underwater!',
        detailAge8:
          'Texas’s state small mammal, the nine-banded armadillo, can hold its breath for up to 6 minutes to walk straight across the bottom of a creek — OR gulp air into its stomach to float like a balloon!',
        detailAge5:
          'Silly Texas armadillos can jump straight up in the air when surprised AND even swim across creeks!',
      },
      {
        emoji: '🌳',
        title: 'The Pecan Tree Is Texas’s State Tree!',
        detailAge8:
          'Governor James Hogg loved pecan trees so much he asked for a pecan tree to be planted at his grave instead of a stone monument so squirrels and kids could enjoy the nuts forever!',
        detailAge5:
          'Texas’s state tree is the yummy pecan tree — great for shade and delicious pecan pie!',
      },
    ],
  },

  // ================= APOLLO 11 =================
  'apollo-day-1': {
    historicalPhotos: [
      {
        src: '/photos/apollo-saturnv-real.jpg',
        year: 'July 16, 1969',
        credit: 'NASA Kennedy Space Center (Public Domain)',
        captionAge8:
          'Real NASA photograph of the towering 363-foot Saturn V rocket lifting off Launch Pad 39A in Florida at 9:32 AM on July 16, 1969!',
        captionAge5:
          'A REAL NASA photo of the giant Saturn V rocket blasting off with glowing golden fire in 1969!',
      },
    ],
    deepFacts: [
      {
        emoji: '🐛',
        title: 'A Giant "Crawler" Carried Saturn V at 1 MPH!',
        detailAge8:
          'Saturn V was assembled indoors inside a building so huge it had its own rain clouds near the ceiling! A 6-million-pound tracked Crawler-Transporter crept along a crushed-rock road at just 1 mile per hour to carry the rocket 3.5 miles to the launch pad.',
        detailAge5:
          'A gigantic 8-track monster truck called the Crawler carried the standing rocket super slowly — slower than you walk!',
      },
      {
        emoji: '🧮',
        title: 'Katherine Johnson Checked the Computer’s Math by Hand!',
        detailAge8:
          'Before John Glenn flew around Earth in 1962, he asked NASA mathematician Katherine Johnson to check the new electronic computer’s numbers by hand. He said that if she said the numbers were good, he was ready to go! Later she worked on the math for Apollo too.',
        detailAge5:
          'NASA math hero Katherine Johnson checked rocket trajectories by hand so astronauts knew their flight path was 100% safe!',
      },
      {
        emoji: '💧',
        title: 'A Water Shower for the Launch Pad!',
        detailAge8:
          'At liftoff, water sprayed onto the launch pad to help protect it from the rocket’s fiery blast. Later, for the Space Shuttle, NASA built a giant water tower that dumped 300,000 gallons in seconds to quiet the roar!',
        detailAge5:
          'At liftoff, water sprayed onto the launch pad to help keep it safe from the rocket’s hot fire!',
      },
    ],
  },
  'apollo-day-2': {
    historicalPhotos: [
      {
        src: '/photos/apollo-crew-real.jpg',
        year: 'May 1969',
        credit: 'NASA (Public Domain)',
        captionAge8:
          'The real official NASA portrait of the Apollo 11 crew in their white A7L spacesuits: Neil Armstrong (left), Michael Collins (center), and Buzz Aldrin (right)!',
        captionAge5:
          'A real NASA photo of our three Apollo 11 heroes: Neil Armstrong, Michael Collins, and Buzz Aldrin!',
      },
    ],
    deepFacts: [
      {
        emoji: '📱',
        title: 'Your iPad Is Millions of Times More Powerful Than Apollo’s Computer!',
        detailAge8:
          'The Apollo Guidance Computer had just 72 kilobytes of read-only memory — a single photo on your iPad takes 50 times more memory than the entire computer that flew humans to the Moon!',
        detailAge5:
          'The tablet or phone you’re holding right now is MILLIONS of times faster than the computer that flew Apollo 11 to the Moon!',
      },
      {
        emoji: '🪡',
        title: 'Spacesuits Were Hand-Sewn by Seamstresses to 1/64th of an Inch!',
        detailAge8:
          'Each 21-layer Apollo spacesuit was stitched by hand at Playtex in Delaware using heat-resistant Beta cloth, Mylar insulation, and water-cooled underwear tubes so astronauts didn’t overheat!',
        detailAge5:
          'Astronaut spacesuits had 21 protective layers AND cool-water tubes woven inside like tiny wearable air conditioners!',
      },
      {
        emoji: '🎵',
        title: 'They Brought Cassette Tapes to Listen to in Space!',
        detailAge8:
          'Buzz Aldrin brought a tiny Sony cassette player and played Frank Sinatra’s "Fly Me to the Moon" while floating through deep space toward the real Moon!',
        detailAge5:
          'Buzz Aldrin actually played the song "Fly Me to the Moon" while really flying to the Moon!',
      },
    ],
  },
  'apollo-day-3': {
    historicalPhotos: [
      {
        src: '/photos/apollo-eagle-real.jpg',
        year: 'July 21, 1969',
        credit: 'Michael Collins / NASA (Public Domain)',
        captionAge8:
          'One of the most famous photos ever taken: Michael Collins snapped Eagle soaring above the Moon with a glowing blue half-Earth rising in the black sky behind — every human alive except Michael was in this frame!',
        captionAge5:
          'A REAL NASA photo taken by Michael Collins showing the golden Eagle lander with planet Earth shining in the dark sky!',
      },
    ],
    deepFacts: [
      {
        emoji: '💓',
        title: 'Neil Armstrong’s Heartbeat Jumped to 150 BPM!',
        detailAge8:
          'Normally calm at 75 beats per minute, Neil’s medical sensors showed his heart racing at 150 beats per minute as he steered Eagle over the boulder field with less than 25 seconds of hover fuel left!',
        detailAge5:
          'As Neil dodged giant Moon boulders with seconds of fuel left, his heart beat twice as fast — just like sprinting in a race!',
      },
      {
        emoji: '✏️',
        title: 'Buzz Aldrin Fixed a Broken Switch With a Felt-Tip Pen!',
        detailAge8:
          'When a bulky spacesuit backpack accidentally snapped off the plastic circuit-breaker switch needed to fire Eagle’s liftoff engine, clever Buzz Aldrin jammed the plastic barrel of a felt-tip marker into the slot — and it worked!',
        detailAge5:
          'When a tiny button snapped off inside Eagle, smart Buzz Aldrin used the back of a marker pen to push the switch so they could blast off home!',
      },
      {
        emoji: '🪶',
        title: 'Eagle’s Walls Were as Thin as Two Soda Cans!',
        detailAge8:
          'Because there is zero wind or air resistance on the Moon, Eagle didn’t need heavy aerodynamic wings or thick metal — in some spots its aluminum skin was thinner than two stacked soda cans to save weight!',
        detailAge5:
          'Because there is no wind in space, Eagle’s shiny walls could be super thin and lightweight — like two soda cans!',
      },
    ],
  },
  'apollo-day-4': {
    historicalPhotos: [
      {
        src: '/photos/apollo-footprint-real.jpg',
        year: 'July 20, 1969',
        credit: 'Buzz Aldrin / NASA (Public Domain)',
        captionAge8:
          'Buzz Aldrin photographed his own crisp ribbed bootprint in the powdery Sea of Tranquility dust so geologists could study how tightly lunar soil packs together!',
        captionAge5:
          'A REAL NASA photo of Buzz Aldrin’s boot footprint pressed into gray powdery Moon dust in 1969!',
      },
    ],
    deepFacts: [
      {
        emoji: '👃',
        title: 'Moon Dust Smelled Like Wet Fireplace Ashes!',
        detailAge8:
          'When Neil and Buzz climbed back inside Eagle and took off their helmets, gray Moon dust clinging to their boots smelled strongly like damp fireplace ashes or spent sparklers!',
        detailAge5:
          'When the astronauts took off their helmets inside Eagle, they noticed Moon dust smelled just like campfire ashes!',
      },
      {
        emoji: '🌕',
        title: 'The Moon’s Daytime Sky Is Pitch Black!',
        detailAge8:
          'Even though the Sun shone blindingly bright on the gray Moon ground, the sky overhead stayed completely black because the Moon has no air atmosphere to scatter blue sunlight like Earth does!',
        detailAge5:
          'Even in bright daytime on the Moon, the sky looks pitch-black because there’s no air to turn the sky blue!',
      },
      {
        emoji: '🦘',
        title: 'Later Apollo Astronauts Actually Drove Electric Moon Cars!',
        detailAge8:
          'Apollo 15, 16, and 17 packed foldable battery-powered Lunar Rovers on the side of the lander — driving up to 22 miles across craters and hills at 8 mph!',
        detailAge5:
          'On later Moon trips, astronauts folded out real electric Moon buggies and drove right across the dusty craters!',
      },
    ],
  },
  'apollo-day-5': {
    historicalPhotos: [
      {
        src: '/photos/apollo-splashdown-real.jpg',
        year: 'July 24, 1969',
        credit: 'NASA (Public Domain)',
        captionAge8:
          'Real NASA photograph of Navy divers in yellow rafts helping Neil, Buzz, and Michael out of Command Module Columbia right after splashing down in the Pacific Ocean on July 24, 1969!',
        captionAge5:
          'A REAL NASA photo of Navy helpers greeting Neil, Buzz, and Michael right after splashing down in the Pacific Ocean!',
      },
    ],
    deepFacts: [
      {
        emoji: '🛂',
        title: 'The Astronauts Had to Fill Out a Customs Form for Moon Rocks!',
        detailAge8:
          'As a playful joke when landing back in Hawaii, U.S. Customs asked Neil, Buzz, and Michael to sign an official travel form: Departed from "Moon", Arriving at "Honolulu", Cargo Declared: "Moon rock and Moon dust samples"!',
        detailAge5:
          'Funny joke: when the astronauts returned to Earth, airport officers had them sign a travel form saying they flew in from "THE MOON" carrying "Moon rocks"!',
      },
      {
        emoji: '🚐',
        title: 'Three Weeks Inside a Shiny Silver Airstream Trailer!',
        detailAge8:
          'Just in case unknown Moon germs existed (there weren’t any!), the three heroes spent 21 days quarantined inside a custom silver Airstream camper aboard USS Hornet and then in Houston — waving to cheering crowds through the glass window!',
        detailAge5:
          'Just to be extra safe from imaginary "Moon germs", the astronauts hung out in a shiny silver camper for 3 weeks while doctors checked them!',
      },
      {
        emoji: '🏛️',
        title: 'You Can See the Real Columbia Capsule Today!',
        detailAge8:
          'The actual scorched Command Module Columbia that flew around the Moon and plunged through 5,000°F reentry heat is preserved on display at the Smithsonian National Air and Space Museum in Washington, D.C.!',
        detailAge5:
          'You can still see the real Apollo 11 spaceship Columbia up close at the Smithsonian museum in Washington, D.C.!',
      },
    ],
  },
  // ================= VIKINGS =================
  'vikings-day-1': {
    historicalPhotos: [
      {
        src: '/photos/vikings-oseberg-real.jpg',
        year: 'Built about 820 CE',
        credit: 'Vassia Atanassova (Spiritia) / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The real Oseberg ship in Oslo, Norway. It is more than 1,100 years old! Look at the tall curly prow and the long rows of overlapping wooden planks.',
        captionAge5:
          'A real Viking ship! It is more than 1,100 years old. See the curly front?',
      },
    ],
  },
  'vikings-day-2': {
    historicalPhotos: [
      {
        src: '/photos/vikings-longhouse-real.jpg',
        year: 'Modern rebuild',
        credit: 'Carroll Pierce / geograph.org.uk via Wikimedia Commons (CC BY-SA 2.0)',
        captionAge8:
          'Inside a rebuilt Viking-style longhouse. Families sat, worked, and slept on the long benches along the stone and wood walls.',
        captionAge5:
          'Inside a rebuilt Viking house. Families sat and slept on these long benches!',
      },
    ],
  },
  'vikings-day-3': {
    historicalPhotos: [
      {
        src: '/photos/vikings-jelling-real.jpg',
        year: 'About 950–970 CE',
        credit: 'Charlotteshj / Wikimedia Commons (CC0)',
        captionAge8:
          'The real Jelling runestones in Denmark. Today glass cases protect them from the weather. The big stone was carved for King Harald Bluetooth.',
        captionAge5:
          'Real Viking rune stones in Denmark! Glass boxes keep them safe from rain.',
      },
    ],
  },
  'vikings-day-4': {
    historicalPhotos: [
      {
        src: '/photos/vikings-lanse-real.jpg',
        year: 'Site from about 1021 CE',
        credit: 'Magicpiano / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'L’Anse aux Meadows in Newfoundland, Canada. The grassy humps on the shore are rebuilt sod houses, standing near the spot where Norse explorers camped.',
        captionAge5:
          'This is the shore in Canada where Viking explorers once camped. See the grassy houses?',
      },
    ],
  },
  'vikings-day-5': {
    historicalPhotos: [
      {
        src: '/photos/vikings-hoard-real.jpg',
        year: 'Buried after 919 CE',
        credit: 'Wolfmann / Wikimedia Commons (CC BY-SA 4.0)',
        captionAge8:
          'A real Viking silver hoard found in Oslo, Norway. It has twisted arm rings, chopped-up silver bits, and coins from Arab and Persian lands far away.',
        captionAge5:
          'Real Viking treasure! Shiny arm rings and coins from faraway lands.',
      },
    ],
  },
  // ================= ANCIENT CHINA =================
  'china-day-1': {
    historicalPhotos: [
      {
        src: '/photos/china-terracotta-real.jpg',
        year: 'Made about 210 BCE',
        credit: 'Jmhullot / Wikimedia Commons (CC BY 3.0)',
        captionAge8:
          'Pit 1 of the Terracotta Army near Xi’an, China. Rows of life-size clay soldiers stand in the long dirt trenches where they were found.',
        captionAge5:
          'Real clay soldiers in China! Rows and rows of them, all standing in lines.',
      },
    ],
  },
  'china-day-2': {
    historicalPhotos: [
      {
        src: '/photos/china-greatwall-real.jpg',
        year: 'Ming dynasty wall',
        credit: 'Severin.stalder / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The Great Wall at Jinshanling, north of Beijing. This Ming dynasty section climbs over green mountains, with square watchtowers along the top.',
        captionAge5:
          'The real Great Wall! It climbs up and down the green mountains.',
      },
    ],
  },
  'china-day-3': {
    historicalPhotos: [
      {
        src: '/photos/china-silkworms-real.jpg',
        year: 'About 1200s CE',
        credit: 'Attributed to Liang Kai / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real old Chinese painting from the 1200s. Workers spread silkworms on trays with mulberry leaves so the worms can eat and grow.',
        captionAge5:
          'A very old painting! People are feeding mulberry leaves to hungry silkworms.',
      },
    ],
  },
  'china-day-4': {
    historicalPhotos: [
      {
        src: '/photos/china-diamond-sutra-real.jpg',
        year: '868 CE',
        credit: 'British Library / Wikimedia Commons (Public Domain)',
        captionAge8:
          'The Diamond Sutra, printed in 868 CE with carved wooden blocks. It is the oldest printed book that has a date on it. Today it is kept at the British Library.',
        captionAge5:
          'The oldest printed book with a date! It was printed with carved wooden blocks.',
      },
    ],
  },
  'china-day-5': {
    historicalPhotos: [
      {
        src: '/photos/china-forbidden-city-real.jpg',
        year: 'Built about 1406–1420',
        credit: 'Kallgan / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The north gate of the Forbidden City in Beijing. Look for the red walls and the golden-yellow roof tiles. The sign over the door says Palace Museum.',
        captionAge5:
          'The real Forbidden City gate! Red walls and a shiny yellow roof.',
      },
    ],
  },
  // ================= INCA EMPIRE =================
  'inca-day-1': {
    historicalPhotos: [
      {
        src: '/photos/inca-sacsayhuaman-real.jpg',
        year: '1400s CE',
        credit: 'Wolfgangbeyer / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The giant zigzag stone walls of Sacsayhuamán above Cusco, Peru. Inca builders fit huge stones together without any mortar.',
        captionAge5:
          'Real Inca walls made of giant stones that fit together like a puzzle!',
      },
    ],
  },
  'inca-day-2': {
    historicalPhotos: [
      {
        src: '/photos/inca-rope-bridge-real.jpg',
        year: 'Rebuilt every year',
        credit: 'Rutahsa Adventures / Wikimedia Commons (CC BY-SA 1.0)',
        captionAge8:
          'A woven grass rope bridge over a rushing river in the Andes of Peru. Local people still build bridges like this the Inca way.',
        captionAge5:
          'A real bridge made of woven grass, high over a fast river!',
      },
    ],
  },
  'inca-day-3': {
    historicalPhotos: [
      {
        src: '/photos/inca-quipu-real.jpg',
        year: '1400s–1500s CE',
        credit: 'bobistraveling / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'Real Inca quipus at the Larco Museum in Lima, Peru. Each hanging cord has knots that stood for numbers.',
        captionAge5:
          'Real Inca knot strings in a museum! The knots stood for numbers.',
      },
    ],
  },
  'inca-day-4': {
    historicalPhotos: [
      {
        src: '/photos/inca-moray-real.jpg',
        year: '1400s CE',
        credit: 'Laslovarga / Wikimedia Commons (CC BY-SA 4.0)',
        captionAge8:
          'The round terraces at Moray in Peru. They look like a giant green bowl made of steps.',
        captionAge5:
          'Giant round steps in a hill! The Inca built them for growing plants.',
      },
    ],
  },
  'inca-day-5': {
    historicalPhotos: [
      {
        src: '/photos/inca-machu-picchu-real.jpg',
        year: 'Built about 1450 CE',
        credit: 'Pedro Szekely / Wikimedia Commons (CC BY-SA 2.0)',
        captionAge8:
          'Machu Picchu in Peru, high on a mountain ridge. Its stone houses, temples, and grassy terraces sit about 8,000 feet up.',
        captionAge5:
          'The real Machu Picchu! A stone city way up high in the green mountains.',
      },
    ],
  },
  // ================= ANCIENT GREECE =================
  'greece-day-1': {
    historicalPhotos: [
      {
        src: '/photos/greece-parthenon-real.jpg',
        year: 'Built 447–432 BCE',
        credit: 'Steve Swayne / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'The real Parthenon on the Acropolis in Athens, Greece. It was built for the goddess Athena about 2,450 years ago. Count the tall marble columns!',
        captionAge5:
          'The real Parthenon temple! It is made of white marble and is very, very old.',
      },
    ],
  },
  'greece-day-2': {
    historicalPhotos: [
      {
        src: '/photos/greece-olympia-real.jpg',
        year: 'Stadium from about 350 BCE',
        credit: 'Erik Drost / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'The real running track at Olympia, Greece. Look for the long stone starting line where runners stood with their toes in the grooves.',
        captionAge5:
          'The real Olympic racetrack in Greece! Runners lined up on the stone line.',
      },
    ],
  },
  'greece-day-3': {
    historicalPhotos: [
      {
        src: '/photos/greece-dionysus-cup-real.jpg',
        year: 'About 530 BCE',
        credit: 'Painted by Exekias; photo Matthias Kabel / Wikimedia Commons (CC BY 2.5)',
        captionAge8:
          'A real Greek drinking cup painted by an artist named Exekias. It shows a myth: the god Dionysus sails a ship while grapevines grow up the mast and dolphins leap around.',
        captionAge5:
          'A very old Greek cup! It shows a god on a ship with jumping dolphins.',
      },
    ],
  },
  'greece-day-4': {
    historicalPhotos: [
      {
        src: '/photos/greece-socrates-real.jpg',
        year: 'Roman copy of a Greek statue',
        credit: 'Louvre Museum / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A marble head of the thinker Socrates in the Louvre Museum in Paris. Romans carved copies like this because they admired Greek thinkers.',
        captionAge5:
          'A stone head of Socrates, a Greek man who loved asking questions!',
      },
    ],
  },
  'greece-day-5': {
    historicalPhotos: [
      {
        src: '/photos/greece-stoa-real.jpg',
        year: 'First built about 150 BCE',
        credit: 'Юкатан / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The Stoa of Attalos in the agora, the old market of Athens. People shopped and talked in long covered walkways like this. This one was rebuilt in the 1950s to look like the original.',
        captionAge5:
          'A long walkway with columns at the old market in Athens. People shopped and chatted here!',
      },
    ],
  },
  // ================= WRIGHT BROTHERS =================
  'wright-day-1': {
    historicalPhotos: [
      {
        src: '/photos/wright-cycle-shop-real.jpg',
        year: 'Used by the Wrights 1895–1897',
        credit: 'Cory Hartman / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The Wright Cycle Company building in Dayton, Ohio. Wilbur and Orville ran their bicycle shop here in the 1890s. Today it is part of a national park.',
        captionAge5:
          'The real bicycle shop building of the Wright brothers in Ohio!',
      },
    ],
  },
  'wright-day-2': {
    historicalPhotos: [
      {
        src: '/photos/wright-1902-glider-real.jpg',
        year: '1902',
        credit: 'Wright brothers / NASA via Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photo of the Wrights’ 1902 glider flying over the sand at Kitty Hawk, North Carolina. The pilot lies flat on the bottom wing while helpers run alongside.',
        captionAge5:
          'A real glider flying low over the sand! The pilot is lying down on the wing.',
      },
    ],
  },
  'wright-day-3': {
    historicalPhotos: [
      {
        src: '/photos/wright-wind-tunnel-real.jpg',
        year: 'Copy of the 1901 tunnel',
        credit: 'MLWatts / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'A museum copy of the Wright brothers’ 1901 wind tunnel. A fan blew air through the wooden box so they could test small wing shapes inside.',
        captionAge5:
          'A copy of the Wright brothers’ wind box. A fan blew air inside to test tiny wings!',
      },
    ],
  },
  'wright-day-4': {
    historicalPhotos: [
      {
        src: '/photos/wright-first-flight-real.jpg',
        year: 'December 17, 1903',
        credit: 'John T. Daniels / Wikimedia Commons (Public Domain)',
        captionAge8:
          'The famous real photo of the first Wright Flyer flight on December 17, 1903. Orville is flying, and Wilbur is running beside the wing.',
        captionAge5:
          'The real first airplane flight! Orville flies while Wilbur runs to watch.',
      },
    ],
  },
  'wright-day-5': {
    historicalPhotos: [
      {
        src: '/photos/wright-flyer-museum-real.jpg',
        year: 'Built 1903, photo 2015',
        credit: 'Vintage Fan 5678 / Wikimedia Commons (CC BY 4.0)',
        captionAge8:
          'The real 1903 Wright Flyer at the Smithsonian’s National Air and Space Museum in Washington, D.C. Millions of visitors come to see it.',
        captionAge5:
          'The real first airplane, in a museum where you can visit it!',
      },
    ],
  },
  // ================= ROME & POMPEII =================
  'rome-day-1': {
    historicalPhotos: [
      {
        src: '/photos/rome-colosseum-real.jpg',
        year: 'Opened 80 CE',
        credit: 'Diliff / Wikimedia Commons (CC BY-SA 2.5)',
        captionAge8:
          'The real Colosseum in Rome, Italy, lit up in the evening. It opened in the year 80 and could hold about 50,000 people.',
        captionAge5:
          'The real Colosseum in Rome! It is a giant round stone stadium.',
      },
    ],
  },
  'rome-day-2': {
    historicalPhotos: [
      {
        src: '/photos/rome-pont-du-gard-real.jpg',
        year: '1st century CE',
        credit: 'Benh Lieu Song / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The Pont du Gard in southern France. The water channel ran along the very top row of arches, carrying water to a Roman city.',
        captionAge5:
          'A real Roman water bridge in France! Water flowed along the very top.',
      },
    ],
  },
  'rome-day-3': {
    historicalPhotos: [
      {
        src: '/photos/rome-stepping-stones-real.jpg',
        year: 'Before 79 CE',
        credit: 'Gary Todd / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Real stepping stones on a street in Pompeii, Italy. People walked across on the big stones, and cart wheels rolled through the gaps.',
        captionAge5:
          'Real stepping stones in a Pompeii street, so feet stayed out of the mud!',
      },
    ],
  },
  'rome-day-4': {
    historicalPhotos: [
      {
        src: '/photos/rome-vesuvius-forum-real.jpg',
        year: 'Volcano erupted in 79 CE',
        credit: 'Sarahhoa / Wikimedia Commons (CC BY-SA 2.0)',
        captionAge8:
          'The forum of Pompeii today, with Mount Vesuvius rising behind it. The volcano is still active, and scientists watch it closely.',
        captionAge5:
          'Pompeii’s old town square, with the big volcano Vesuvius behind it.',
      },
    ],
  },
  'rome-day-5': {
    historicalPhotos: [
      {
        src: '/photos/rome-cave-canem-real.jpg',
        year: 'Before 79 CE',
        credit: 'Argo Navis / Wikimedia Commons (CC BY-SA 4.0)',
        captionAge8:
          'The real “Cave canem” mosaic at the House of the Tragic Poet in Pompeii. The Latin words mean “Beware of the dog!” Today glass protects it.',
        captionAge5:
          'A real floor picture of a dog made of tiny stones! It says “Beware of the dog!”',
      },
    ],
  },
  // ================= SIX NEW WORLDS (DEC 2026) =================
  'dino-day-1': {
    historicalPhotos: [
      {
        src: '/photos/dino-paluxy-river-real.jpg',
        year: 'Tracks over 100 million years old',
        credit: 'Gordon Reid / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'The Paluxy River at Dinosaur Valley State Park in Texas. Real dinosaur footprints are pressed into the rock riverbed here. Dinosaurs walked through soft mud more than 100 million years ago.',
        captionAge5:
          'A real river in Texas. Dinosaur footprints are hiding in the rocks!',
      },
    ],
  },
  'dino-day-2': {
    historicalPhotos: [
      {
        src: '/photos/dino-giraffatitan-real.jpg',
        year: 'About 150 million years old',
        credit: 'Axel Mauruszat / Wikimedia Commons (Attribution)',
        captionAge8:
          'A real Giraffatitan skeleton at the natural history museum in Berlin, Germany. It is one of the tallest dinosaur skeletons in any museum. Look how small the people are!',
        captionAge5:
          'A giant long-neck dinosaur skeleton in a museum. It is taller than a house!',
      },
    ],
  },
  'dino-day-3': {
    historicalPhotos: [
      {
        src: '/photos/dino-sue-real.jpg',
        year: 'Found in 1990',
        credit: 'Evolutionnumber9 / Wikimedia Commons (CC BY-SA 4.0)',
        captionAge8:
          'Sue the T. rex at the Field Museum in Chicago. Sue is one of the biggest and most complete T. rex skeletons ever found. Look at all those sharp teeth!',
        captionAge5:
          'This is Sue, a real T. rex skeleton in Chicago. Look at the big teeth!',
      },
    ],
  },
  'dino-day-4': {
    historicalPhotos: [
      {
        src: '/photos/dino-mary-anning-real.jpg',
        year: 'Painted before 1842',
        credit: 'Credited to Mr. Grey / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A painting of Mary Anning on the beach with her hammer, her fossil basket, and her dog Tray. It was painted while she was alive.',
        captionAge5:
          'This is Mary Anning with her hammer, her basket, and her dog!',
      },
    ],
  },
  'dino-day-5': {
    historicalPhotos: [
      {
        src: '/photos/dino-archaeopteryx-real.jpg',
        year: 'About 150 million years old',
        credit: 'H. Raab / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'A real Archaeopteryx fossil in Berlin, Germany, found in the 1870s. It had feathers and wings like a bird, but teeth and a long bony tail like a dinosaur.',
        captionAge5:
          'A real fossil of a dinosaur with feathers! Can you see the wings?',
      },
    ],
  },
  'knight-day-1': {
    historicalPhotos: [
      {
        src: '/photos/knight-bodiam-real.jpg',
        year: 'Built in the 1380s',
        credit: 'Paul Gillett / Wikimedia Commons (CC BY-SA 2.0)',
        captionAge8:
          'Bodiam Castle in England was built in the 1380s. It has tall stone towers, battlements on top, and a wide moat of water all the way around.',
        captionAge5:
          'A real stone castle with water all around it!',
      },
    ],
  },
  'knight-day-2': {
    historicalPhotos: [
      {
        src: '/photos/knight-bayeux-real.jpg',
        year: 'Made in the 1070s',
        credit: 'Myrabella / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Part of the Bayeux Tapestry, made in the 1070s. It shows knights on horseback at the Battle of Hastings in 1066. It is not a painting. The whole picture is stitched with wool thread!',
        captionAge5:
          'Knights on horses, sewn with thread more than 900 years ago!',
      },
    ],
  },
  'knight-day-3': {
    historicalPhotos: [
      {
        src: '/photos/knight-armor-real.jpg',
        year: '1544',
        credit: 'The Metropolitan Museum of Art / Wikimedia Commons (CC0)',
        captionAge8:
          'Real steel armor made for King Henry VIII of England in 1544. You can see it at the Metropolitan Museum of Art in New York City. Every plate was shaped to fit his body.',
        captionAge5:
          'Real shiny armor made for a king!',
      },
    ],
  },
  'knight-day-4': {
    historicalPhotos: [
      {
        src: '/photos/knight-feast-real.jpg',
        year: 'About 1412 to 1416',
        credit: 'Limbourg brothers / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A painting from a famous French book made around 1412 to 1416. It shows the Duke of Berry at a big feast, with servants, dogs, and fancy plates of food.',
        captionAge5:
          'An old painting of a big castle feast. Can you find the little dogs?',
      },
    ],
  },
  'knight-day-5': {
    historicalPhotos: [
      {
        src: '/photos/knight-joust-real.jpg',
        year: 'About 1300 to 1340',
        credit: 'Codex Manesse / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A painting of a joust from a book called the Codex Manesse, made in Zurich about 700 years ago. Ladies watch from above as two knights charge with long lances.',
        captionAge5:
          'Two knights jousting in an old, old book. Ladies watch from the wall!',
      },
    ],
  },
  'tubman-day-1': {
    historicalPhotos: [
      {
        src: '/photos/tubman-marsh-real.jpg',
        year: 'Today',
        credit: 'U.S. Fish and Wildlife Service / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Marshes and pine woods at Blackwater National Wildlife Refuge in Dorchester County, Maryland, near where Harriet grew up. She learned to find her way in places like this.',
        captionAge5:
          'Woods and water in Maryland, near where Harriet grew up.',
      },
    ],
  },
  'tubman-day-2': {
    historicalPhotos: [
      {
        src: '/photos/tubman-ride-liberty-real.jpg',
        year: 'About 1862',
        credit: 'Eastman Johnson / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A painting by Eastman Johnson from about 1862 called A Ride for Liberty. It shows a family escaping slavery on horseback at dawn. Many people risked everything to reach freedom.',
        captionAge5:
          'A family riding a horse toward freedom.',
      },
    ],
  },
  'tubman-day-3': {
    historicalPhotos: [
      {
        src: '/photos/tubman-portrait-real.jpg',
        year: 'About 1868 to 1869',
        credit: 'Benjamin F. Powelson / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photograph of Harriet Tubman taken in Auburn, New York, around 1868 or 1869. Her name is written at the bottom.',
        captionAge5:
          'A real photo of Harriet Tubman!',
      },
    ],
  },
  'tubman-day-4': {
    historicalPhotos: [
      {
        src: '/photos/tubman-woodcut-real.jpg',
        year: '1869',
        credit: 'John G. Darby / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A picture of Harriet Tubman in her Civil War clothes, printed in a book about her life in 1869. Look for the army tents behind her.',
        captionAge5:
          'Harriet Tubman during the Civil War. Can you see the tents?',
      },
    ],
  },
  'tubman-day-5': {
    historicalPhotos: [
      {
        src: '/photos/tubman-home-real.jpg',
        year: 'Today',
        credit: 'NPS Photo / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Harriet Tubman’s brick house in Auburn, New York. Today it is part of a national historical park, so visitors can learn about her life.',
        captionAge5:
          'Harriet Tubman’s house in New York. You can visit it today!',
      },
    ],
  },
  'lc-day-1': {
    historicalPhotos: [
      {
        src: '/photos/lc-lewis-real.jpg',
        year: 'About 1807',
        credit: 'Charles Willson Peale / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Meriwether Lewis, painted by Charles Willson Peale around 1807, right after the trip. President Jefferson picked Lewis to lead the journey west.',
        captionAge5:
          'This is Meriwether Lewis, the leader of the trip!',
      },
    ],
  },
  'lc-day-2': {
    historicalPhotos: [
      {
        src: '/photos/lc-prairie-dog-real.jpg',
        year: 'Today',
        credit: 'chadh / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'A black-tailed prairie dog standing up to look around. Lewis and Clark had never seen one before. They sent a live one all the way back to President Jefferson!',
        captionAge5:
          'A prairie dog standing up tall to look around!',
      },
    ],
  },
  'lc-day-3': {
    historicalPhotos: [
      {
        src: '/photos/lc-mandan-real.jpg',
        year: 'Drawn 1833 to 1834',
        credit: 'Karl Bodmer / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A Mandan village on the Missouri River, drawn by Karl Bodmer about 30 years after Lewis and Clark visited. Look for the round earth lodges on the cliff and the round bull boats in the water.',
        captionAge5:
          'A Mandan village by the river. Look for the round boats!',
      },
    ],
  },
  'lc-day-4': {
    historicalPhotos: [
      {
        src: '/photos/lc-lemhi-pass-real.jpg',
        year: 'Today',
        credit: 'U.S. Forest Service / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Lemhi Pass, high on the border of Montana and Idaho. Lewis crossed the mountains here in August 1805 and saw even more mountains ahead.',
        captionAge5:
          'A high mountain trail the explorers walked over.',
      },
    ],
  },
  'lc-day-5': {
    historicalPhotos: [
      {
        src: '/photos/lc-fort-clatsop-real.jpg',
        year: 'Rebuilt copy, 2007 photo',
        credit: 'Glenn Scofield Williams / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'A copy of Fort Clatsop in Oregon, built to look like the log fort where the explorers spent the rainy winter of 1805 to 1806.',
        captionAge5:
          'A log fort like the one where the explorers spent the rainy winter.',
      },
    ],
  },
  'gold-day-1': {
    historicalPhotos: [
      {
        src: '/photos/gold-sutters-mill-real.jpg',
        year: 'About 1850',
        credit: 'R. H. Vance / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photo of Sutter’s Mill, taken around 1850. The man standing in front is said to be James Marshall, who found the first gold flakes here.',
        captionAge5:
          'A real photo of the mill where gold was found!',
      },
    ],
  },
  'gold-day-2': {
    historicalPhotos: [
      {
        src: '/photos/gold-clipper-card-real.jpg',
        year: '1850s',
        credit: 'G. F. Nesbitt & Co. / Wikimedia Commons (Public Domain)',
        captionAge8:
          'An old ad card for a fast clipper ship sailing from New York to San Francisco. Ads like this made people dream of getting rich in California.',
        captionAge5:
          'An old ad for a ship to California. It shows people digging for gold!',
      },
    ],
  },
  'gold-day-3': {
    historicalPhotos: [
      {
        src: '/photos/gold-long-tom-real.jpg',
        year: 'About 1852',
        credit: 'George H. Johnson / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Real gold miners in California around 1852, standing by a long tom. A long tom was a long wooden box that washed gold out of dirt. One man on the right holds a gold pan.',
        captionAge5:
          'Real gold miners with a long wooden box for washing dirt!',
      },
    ],
  },
  'gold-day-4': {
    historicalPhotos: [
      {
        src: '/photos/gold-sf-1851-real.jpg',
        year: '1851',
        credit: 'Unknown photographer / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photo of San Francisco in 1851. Just three years earlier it was a tiny town. Gold Rush shops lined the street, and houses climbed the hill behind them.',
        captionAge5:
          'San Francisco grew fast! Here are the shops in 1851.',
      },
    ],
  },
  'gold-day-5': {
    historicalPhotos: [
      {
        src: '/photos/gold-capitol-real.jpg',
        year: 'Today',
        credit: 'Steven Pavlov / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'California’s State Capitol building in Sacramento. Sacramento grew fast during the Gold Rush and became the state capital in 1854.',
        captionAge5:
          'California’s big capitol building, where state leaders meet.',
      },
    ],
  },
  'rail-day-1': {
    historicalPhotos: [
      {
        src: '/photos/rail-gov-stanford-real.jpg',
        year: 'Built in 1862',
        credit: 'Loco Steve / Wikimedia Commons (CC BY-SA 2.0)',
        captionAge8:
          'The Governor Stanford, the Central Pacific Railroad’s first engine. It came by ship around South America to Sacramento. You can see it today at the California State Railroad Museum.',
        captionAge5:
          'A real old train engine in a museum. It came all the way by ship!',
      },
    ],
  },
  'rail-day-2': {
    historicalPhotos: [
      {
        src: '/photos/rail-sierra-workers-real.jpg',
        year: 'About 1869 to 1870',
        credit: 'Joseph Becker / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A drawing by Joseph Becker of Chinese workers waving as a train passes through the snowy Sierra Nevada. Look for the snow shed on the left and a tunnel on the right.',
        captionAge5:
          'Workers wave as a train goes through the snowy mountains!',
      },
    ],
  },
  'rail-day-3': {
    historicalPhotos: [
      {
        src: '/photos/rail-end-of-track-real.jpg',
        year: '1868',
        credit: 'Alfred A. Hart / National Archives / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real 1868 photo of a railroad camp at the end of the track in Nevada. Workers lived in tents and train cars that moved forward as the track grew.',
        captionAge5:
          'Workers lived in tents right next to the new train track!',
      },
    ],
  },
  'rail-day-4': {
    historicalPhotos: [
      {
        src: '/photos/rail-ten-miles-real.jpg',
        year: 'April 1869',
        credit: 'Alfred A. Hart / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photo from April 1869 at the railroad camp near Victory, Utah, where crews laid ten miles of track in one day. Look for the stacks of wooden ties.',
        captionAge5:
          'A real photo from the day workers built ten miles of track!',
      },
    ],
  },
  'rail-day-5': {
    historicalPhotos: [
      {
        src: '/photos/rail-golden-spike-real.jpg',
        year: 'May 10, 1869',
        credit: 'Andrew J. Russell / Wikimedia Commons (Public Domain)',
        captionAge8:
          'The famous photo from Promontory Summit, Utah, on May 10, 1869. Jupiter is on the left and No. 119 is on the right. The two chief engineers shake hands in the middle.',
        captionAge5:
          'The real photo from the Golden Spike day! Two trains meet nose to nose.',
      },
    ],
  },
  'rev-day-1': {
    historicalPhotos: [
      {
        src: '/photos/rev-king-george-real.jpg',
        year: 'About 1765',
        credit: 'Allan Ramsay / Art Gallery of South Australia / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A painting of King George III in his royal robes, made around 1765, the same year as the Stamp Act. He was king of Britain and its 13 American colonies.',
        captionAge5:
          'A painting of King George III in fancy royal robes.',
      },
    ],
  },
  'rev-day-2': {
    historicalPhotos: [
      {
        src: '/photos/rev-tea-party-real.jpg',
        year: '1846',
        credit: 'Nathaniel Currier / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A print called The Destruction of Tea at Boston Harbor, made in 1846, more than 70 years after the event. Many of the men wore disguises, and a crowd cheered from the dock.',
        captionAge5:
          'An old picture of the Boston Tea Party. Splash goes the tea!',
      },
    ],
  },
  'rev-day-3': {
    historicalPhotos: [
      {
        src: '/photos/rev-paul-revere-real.jpg',
        year: '1768',
        credit: 'John Singleton Copley / Museum of Fine Arts, Boston / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real painting of Paul Revere made in 1768, seven years before his midnight ride. He is holding a silver teapot he made, with his tools on the table.',
        captionAge5:
          'A painting of Paul Revere holding a shiny teapot he made!',
      },
    ],
  },
  'rev-day-4': {
    historicalPhotos: [
      {
        src: '/photos/rev-declaration-real.jpg',
        year: '1819',
        credit: 'John Trumbull / U.S. Capitol / Wikimedia Commons (Public Domain)',
        captionAge8:
          'John Trumbull’s painting shows the writing team handing the Declaration to Congress. Thomas Jefferson is the tall man in the middle holding the paper. It hangs in the U.S. Capitol and is on the back of the $2 bill.',
        captionAge5:
          'A famous painting of the leaders with the Declaration. Can you find Thomas Jefferson holding it?',
      },
    ],
  },
  'rev-day-5': {
    historicalPhotos: [
      {
        src: '/photos/rev-delaware-real.jpg',
        year: '1851',
        credit: 'Emanuel Leutze / Metropolitan Museum of Art / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Washington Crossing the Delaware, painted in 1851, 75 years after the crossing. The painting is huge, about 21 feet wide. The artist added some things that were not quite true, like the flag, which was not made yet.',
        captionAge5:
          'A famous painting of George Washington crossing the icy river in a boat.',
      },
    ],
  },
  'cw-day-1': {
    historicalPhotos: [
      {
        src: '/photos/cw-lincoln-real.jpg',
        year: 'November 8, 1863',
        credit: 'Alexander Gardner / Library of Congress / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photograph of President Abraham Lincoln taken in Washington, D.C., on November 8, 1863, less than two weeks before his Gettysburg Address.',
        captionAge5:
          'A real photo of President Abraham Lincoln!',
      },
    ],
  },
  'cw-day-2': {
    historicalPhotos: [
      {
        src: '/photos/cw-barton-real.jpg',
        year: 'About 1865',
        credit: 'Mathew Brady / National Archives / Wikimedia Commons (Public Domain)',
        captionAge8:
          'A real photograph of Clara Barton, taken around 1865. She brought food, bandages, and care to hurt soldiers, and later she started the American Red Cross.',
        captionAge5:
          'A real photo of Clara Barton, the brave helper of hurt soldiers.',
      },
    ],
  },
  'cw-day-3': {
    historicalPhotos: [
      {
        src: '/photos/cw-usct-real.jpg',
        year: 'About 1864',
        credit: 'William Morris Smith / Library of Congress; colorized by Julius Jääskeläinen / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'A real photo of Company E of the 4th U.S. Colored Infantry at Fort Lincoln, near Washington, D.C., around 1864. The photo was black and white. Someone added colors later, so the colors are a guess.',
        captionAge5:
          'A real photo of brave Black soldiers in the Union army.',
      },
    ],
  },
  'cw-day-4': {
    historicalPhotos: [
      {
        src: '/photos/cw-address-real.jpg',
        year: 'March 1864',
        credit: 'Abraham Lincoln / White House collection / Wikimedia Commons (Public Domain)',
        captionAge8:
          'The Gettysburg Address in Lincoln’s own handwriting. He wrote this copy in March 1864 and signed it. It is the version carved on the wall of the Lincoln Memorial, and it is kept at the White House.',
        captionAge5:
          'Lincoln’s famous speech, written in his own hand!',
      },
    ],
  },
  'cw-day-5': {
    historicalPhotos: [
      {
        src: '/photos/cw-mclean-real.jpg',
        year: '1865',
        credit: 'Timothy H. O’Sullivan / Library of Congress / Wikimedia Commons (Public Domain)',
        captionAge8:
          'The McLean House in Appomattox Court House, Virginia, photographed in 1865. In a room inside this house, General Lee surrendered to General Grant on April 9, 1865.',
        captionAge5:
          'The real house where the big war started to end.',
      },
    ],
  },
  'maya-day-1': {
    historicalPhotos: [
      {
        src: '/photos/maya-tikal-real.jpg',
        year: 'Built around 700 CE, photo 2007',
        credit: 'Dennis G. Jarvis / Wikimedia Commons (CC BY-SA 2.0)',
        captionAge8:
          'Temple I, called the Temple of the Great Jaguar, at Tikal in Guatemala. It is about 148 feet tall and was built around the year 700 as a king’s tomb. Look how small the people are!',
        captionAge5:
          'A real Maya temple in the jungle at Tikal. Can you find the tiny people?',
      },
    ],
  },
  'maya-day-2': {
    historicalPhotos: [
      {
        src: '/photos/maya-castillo-real.jpg',
        year: 'Built around 1000 CE, photo 2014',
        credit: 'Stacey MacNaught / Wikimedia Commons (CC BY 2.0)',
        captionAge8:
          'El Castillo at Chichén Itzá in Mexico. You can see two of its four stairways. Each one has 91 steps.',
        captionAge5:
          'The real El Castillo pyramid, with steps going all the way up!',
      },
    ],
  },
  'maya-day-3': {
    historicalPhotos: [
      {
        src: '/photos/maya-dresden-real.jpg',
        year: 'Book from about 1200s CE, copy printed 1880',
        credit: 'Ernst Förstemann edition / Wikimedia Commons (Public Domain)',
        captionAge8:
          'Page 9 of the Dresden Codex, one of only four old Maya books left. Look for glyphs, painted people, and rows of red and black dots and bars. Those are Maya numbers!',
        captionAge5:
          'A page from a real Maya book. Can you spot the dots and bars?',
      },
    ],
  },
  'maya-day-4': {
    historicalPhotos: [
      {
        src: '/photos/maya-caracol-real.jpg',
        year: 'Built around 900 CE, photo 2011',
        credit: 'Mario Roberto Durán Ortiz / Wikimedia Commons (CC BY-SA 4.0)',
        captionAge8:
          'El Caracol at Chichén Itzá. The round tower on top has small windows that may have helped Maya sky watchers track Venus and the sun.',
        captionAge5:
          'The real round tower where the Maya watched the sky!',
      },
    ],
  },
  'maya-day-5': {
    historicalPhotos: [
      {
        src: '/photos/maya-ballcourt-real.jpg',
        year: 'Built around 900 CE, photo 2011',
        credit: 'Mario Roberto Durán Ortiz / Wikimedia Commons (CC BY-SA 4.0)',
        captionAge8:
          'A stone ring high on the wall of the Great Ball Court at Chichén Itzá, the biggest ball court the Maya built. Imagine bumping a heavy rubber ball through it with your hips!',
        captionAge5:
          'A real stone ring on a ball court wall. It is way up high!',
      },
    ],
  },
  'meso-day-1': {
    historicalPhotos: [
      {
        src: '/photos/meso-reed-house-real.jpg',
        year: '2012',
        credit: 'Mohamad.bagher.nasery / Wikimedia Commons (CC BY-SA 3.0)',
        captionAge8:
          'A real reed guest house by the water in southern Iraq, called a mudhif. The walls and roof are bundles of reeds tied together. People here have built this way for at least 5,000 years.',
        captionAge5:
          'A real house made of reeds, next to the water!',
      },
    ],
  },
  'meso-day-2': {
    historicalPhotos: [
      {
        src: '/photos/meso-ziggurat-real.jpg',
        year: 'Built around 2100 BCE, photo 2005',
        credit: 'Hardnfast / Wikimedia Commons (CC BY 3.0)',
        captionAge8:
          'The real ziggurat of Ur in Iraq. The bottom part was fixed up in the 1980s. The top levels wore away long ago. Can you spot the tiny people on top?',
        captionAge5:
          'The real ziggurat! Can you find the tiny people on top?',
      },
    ],
  },
  'meso-day-3': {
    historicalPhotos: [
      {
        src: '/photos/meso-tablet-real.jpg',
        year: 'About 3100 – 2900 BCE',
        credit: 'The Metropolitan Museum of Art / Wikimedia Commons (CC0, Public Domain)',
        captionAge8:
          'A real clay tablet, about 5,000 years old. It is only about 2 inches tall. The marks keep track of barley. Look for the plants that look like barley, and the round dots for numbers!',
        captionAge5:
          'A real clay tablet! Can you find the little plants?',
      },
    ],
  },
  'meso-day-4': {
    historicalPhotos: [
      {
        src: '/photos/meso-hammurabi-real.jpg',
        year: 'About 1750 BCE, photo 2016',
        credit: 'Mbzt / Wikimedia Commons (CC BY 3.0)',
        captionAge8:
          'The top of the real stone with Hammurabi’s laws. The king stands on the left. Shamash, the god of the sun and of justice, sits on the right. The stone is in the Louvre, a museum in Paris.',
        captionAge5:
          'The real stone! The king is standing, and the sun god is sitting.',
      },
    ],
  },
  'meso-day-5': {
    historicalPhotos: [
      {
        src: '/photos/meso-ishtar-gate-real.jpg',
        year: 'Built around 570 BCE, photo 2004',
        credit: '© Raimond Spekking / CC BY-SA 4.0 (via Wikimedia Commons)',
        captionAge8:
          'Part of the real Ishtar Gate, put back together in a museum in Berlin, Germany. Many of its blue bricks were dug up in Babylon. Look how small the visitors are!',
        captionAge5:
          'The real blue gate! Look for the gold bulls and dragons.',
      },
    ],
  },
};
