import type { HistorySegment } from '../../types/history';

export const apollo11Segment: HistorySegment = {
  id: 'apollo-11',
  title: 'Apollo 11: Moon Landing',
  era: 'July 1969',
  yearsAgoLabel: 'Nearly 60 years ago',
  regionLabel: 'Florida • Houston • The Moon',
  subtitle: 'Giant Saturn V Rockets, Moon Gravity & One Giant Leap',
  emoji: '🚀',
  themeColor: '#312e81',
  accentColor: '#38bdf8',
  gradient: 'linear-gradient(135deg, #0f172a 0%, #312e81 55%, #4f46e5 100%)',
  heroIllustrationId: 'apollo-moonwalk',
  descriptionAge8:
    'Countdown 3-2-1-LIFTOFF! Climb inside the 363-foot Saturn V rocket, float weightlessly toward the Moon with Armstrong, Aldrin, and Collins, land the golden Eagle with seconds of fuel left, test 1/6th Moon gravity, and splash down under giant parachutes!',
  descriptionAge5:
    'Blast off on a giant moon rocket! Float upside-down in space, bounce super high in silly Moon gravity, leave a footprint in dusty gray Moon dirt, and splash down into the ocean under three giant parachutes!',
  missions: [
    {
      id: 'apollo-day-1',
      dayNumber: 1,
      title: 'The Giant Saturn V Rocket',
      subtitle: '363 feet tall, 3 stages & 400,000 Earth helpers',
      estimatedMinutes: 8,
      badgeEmoji: '🔥',
      badgeName: 'Rocket Builder',
      locationLabel: 'Kennedy Space Center, Florida',
      yearLabel: 'July 16, 1969 • 9:32 AM',
      slides: [
        {
          id: 'ap1-s1',
          title: 'Taller Than the Statue of Liberty!',
          illustrationId: 'apollo-saturnv',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-engines',
              x: 48,
              y: 78,
              emoji: '🔥',
              label: '5 Giant F-1 Engines',
              detailAge8: 'Each F-1 engine was big enough for a grown-up to stand inside the nozzle! Together they produced 7.5 million pounds of thrust — louder than a thousand jet planes!',
              detailAge5: 'Five gigantic rocket engines roared with bright golden fire to push the heavy rocket off Earth!',
            },
            {
              id: 'hs-topcone',
              x: 49,
              y: 16,
              emoji: '🧑‍🚀',
              label: 'Tiny Crew Cabin at Top!',
              detailAge8: 'Out of 363 feet of rocket, the astronauts rode inside a tiny cone at the very tip — about the size of a family minivan!',
              detailAge5: 'Way up at the pointy tip was the cozy little cabin where the three astronauts sat!',
            },
          ],
          vocab: {
            term: 'Thrust',
            pronunciation: 'THRUST',
            meaningAge8: 'The powerful pushing force created by shooting hot rocket exhaust downward, propelling a rocket upward against Earth’s gravity.',
            meaningAge5: 'The super-strong rocket push that lifts a spaceship off the ground into the sky!',
          },
          textAge8:
            'In 1961, President John F. Kennedy challenged America to land humans on the Moon and bring them safely home before 1970. Over 400,000 engineers, scientists, seamstresses, and mathematicians — including NASA math genius Katherine Johnson — worked together to build the mighty 363-foot Saturn V rocket!',
          textAge5:
            'Hundreds of thousands of smart builders worked together to create the Saturn V — a giant white moon rocket even taller than the Statue of Liberty!',
          funFact: 'Tap the fiery rocket engines and the tiny top cabin above to explore!',
        },
        {
          id: 'ap1-s2',
          title: 'How a 3-Stage Rocket Drops Weight!',
          illustrationId: 'apollo-saturnv',
          cameraFocus: 'center-zoom',
          widgetId: 'apollo-rocket-stages',
          textAge8:
            'Why was Saturn V stacked in three separate sections called stages? Once the huge bottom fuel tank ran empty, it popped off and fell into the ocean so the rocket didn’t waste energy hauling dead weight to the Moon!',
          textAge5:
            'Saturn V was built in 3 stacked pieces! Whenever a bottom fuel tank ran empty, it dropped away so the spaceship stayed light and speedy!',
        },
        {
          id: 'ap1-s3',
          title: '3... 2... 1... LIFTOFF!',
          illustrationId: 'apollo-saturnv',
          cameraFocus: 'bottom',
          textAge8:
            'On July 16, 1969, over ONE MILLION spectators lined Florida beaches as Saturn V ignited! The rumble shook camera lenses three miles away, and in just 11 minutes, the astronauts zoomed from 0 to 17,500 miles per hour into Earth orbit!',
          textAge5:
            'On July 16, 1969, a million cheering people watched from Florida beaches as Saturn V blasted off with a giant ROAR into the blue sky!',
        },
        {
          id: 'ap1-s4',
          title: 'Escaping Earth’s Gravity',
          illustrationId: 'apollo-saturnv',
          cameraFocus: 'top',
          textAge8:
            'After circling Earth one and a half times to check every switch, Stage 3 fired again — boosting Apollo 11 to 24,200 mph (more than 30 times faster than a passenger jet!) to escape Earth’s gravity and coast 238,900 miles toward the Moon.',
          textAge5:
            'One more rocket boost zipped Apollo 11 faster than 30 airplanes combined — aiming straight for the glowing silver Moon!',
        },
      ],
      questions: [
        {
          id: 'ap1-q1',
          cardId: 'apollo-saturnv-stages',
          type: 'multiple-choice',
          promptAge8: 'Why did the 363-foot Saturn V rocket drop its empty lower stages during the climb to space?',
          promptAge5: 'Why did the giant Saturn V rocket drop off empty bottom tanks as it flew up?',
          hintAge8: 'Think about running uphill with a heavy empty backpack!',
          hintAge5: 'Dropping empty tanks made the spaceship much lighter!',
          options: [
            { id: 'a', labelAge8: 'So the spacecraft didn’t waste fuel carrying heavy empty tanks', labelAge5: 'To stay light and fast without carrying empty tanks!', emoji: '🚀' },
            { id: 'b', labelAge8: 'Because the glue melted in the Florida sunshine', labelAge5: 'Because they forgot to screw them on', emoji: '🔧' },
            { id: 'c', labelAge8: 'To leave stepping stones floating in the clouds', labelAge5: 'To make cloud ladders', emoji: '☁️' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Smart rocket science! Shedding empty stages meant each smaller upper engine only had to push the remaining spacecraft.',
          explanationAge5:
            'Blast off! Dropping empty tanks kept the rocket super light and fast!',
        },
        {
          id: 'ap1-q2',
          cardId: 'apollo-team-size',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Roughly 400,000 engineers, scientists, mathematicians, and technicians on Earth worked together to send Apollo 11 to the Moon.',
          promptAge5: 'Fact or Fib: Hundreds of thousands of helpers on Earth worked together to build Apollo 11’s giant rocket!',
          correctBool: true,
          explanationAge8:
            'Fact! Three astronauts flew the mission, backed by 400,000 brilliant people — including NASA mathematicians like Katherine Johnson and spacesuit seamstresses!',
          explanationAge5:
            'Fact! It took a gigantic team of helpers on Earth to reach the Moon!',
        },
        {
          id: 'ap1-q3',
          cardId: 'apollo-saturnv-height',
          type: 'multiple-choice',
          promptAge8: 'How tall was the Saturn V moon rocket standing on its Florida launch pad?',
          promptAge5: 'How tall was the giant Saturn V moon rocket?',
          options: [
            { id: 'a', labelAge8: 'About 20 feet — the height of a giraffe', labelAge5: 'As tall as a giraffe', emoji: '🦒' },
            { id: 'b', labelAge8: '363 feet — taller than the Statue of Liberty!', labelAge5: 'Taller than the Statue of Liberty!', emoji: '🗽' },
            { id: 'c', labelAge8: '10 feet — shorter than a school bus', labelAge5: 'Shorter than a school bus', emoji: '🚌' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Towering! At 363 feet tall and 6.5 million pounds fully fueled, Saturn V remains one of the mightiest machines ever built.',
          explanationAge5:
            'WHOA! Taller than the Statue of Liberty — 363 feet tall!',
        },
        {
          id: 'ap1-q4',
          cardId: 'apollo-day1-match',
          type: 'match',
          promptAge8: 'Match each part of the Saturn V launch to its job!',
          promptAge5: 'Match each rocket part!',
          matchPairs: [
            {
              id: 'r1',
              leftEmoji: '🔥',
              leftAge8: '5 Bottom F-1 Engines',
              leftAge5: '5 Giant Engines',
              rightAge8: 'Created 7.5 million pounds of liftoff thrust',
              rightAge5: 'Lifted the heavy rocket off Earth',
            },
            {
              id: 'r2',
              leftEmoji: '🧮',
              leftAge8: 'Katherine Johnson',
              leftAge5: 'NASA Math Helpers',
              rightAge8: 'Calculated precise orbital paths to reach the Moon',
              rightAge5: 'Did super-smart math to aim for the Moon',
            },
            {
              id: 'r3',
              leftEmoji: '🧑‍🚀',
              leftAge8: 'Pointy Top Cabin',
              leftAge5: 'Tiny Top Cabin',
              rightAge8: 'Minivan-sized capsule where the 3 astronauts rode',
              rightAge5: 'Cozy cabin where the 3 astronauts sat',
            },
          ],
          explanationAge8:
            'Rocket Builder badge earned! Next stop: floating in zero gravity!',
          explanationAge5:
            '3-2-1 LIFTOFF! You earned your Rocket Builder badge!',
        },
      ],
    },
    {
      id: 'apollo-day-2',
      dayNumber: 2,
      title: 'Meet the Crew & Zero Gravity!',
      subtitle: 'Neil, Buzz, Michael & life floating inside Columbia',
      estimatedMinutes: 8,
      badgeEmoji: '👨‍🚀',
      badgeName: 'Zero-G Flyer',
      locationLabel: 'En Route to the Moon',
      yearLabel: 'July 17–19, 1969',
      slides: [
        {
          id: 'ap2-s1',
          title: 'Three Friends in a Minivan-Sized Spaceship',
          illustrationId: 'apollo-crew',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-earthwin',
              x: 78,
              y: 28,
              emoji: '🌍',
              label: 'Shrinking Blue Marble',
              detailAge8: 'Looking out the round window, the astronauts watched Earth shrink until they could cover the entire planet with one thumb!',
              detailAge5: 'Look out the window! Earth looked like a tiny glowing blue-and-white marble in the dark!',
            },
            {
              id: 'hs-food',
              x: 34,
              y: 52,
              emoji: '🧃',
              label: 'Squeeze-Tube Space Food',
              detailAge8: 'Because crumbs could float into switches and eyes, Apollo food was freeze-dried — astronauts squirted water into pouches of beef stew, bacon squares, and orange Tang!',
              detailAge5: 'Astronauts squeezed yummy stew and fruit juice right out of special floating pouches so crumbs wouldn’t fly away!',
            },
          ],
          vocab: {
            term: 'Weightlessness (Zero-G)',
            pronunciation: 'WAYT-less-ness',
            meaningAge8: 'The floating feeling astronauts experience while coasting freely through space, where pencils, water drops, and people drift in mid-air!',
            meaningAge5: 'Floating around in mid-air inside a spaceship — even upside down!',
          },
          textAge8:
            'Inside the Command Module named Columbia traveled three courageous astronauts: Commander Neil Armstrong, Lunar Module Pilot Buzz Aldrin, and Command Module Pilot Michael Collins. For three days they floated weightlessly — sleeping zipped into floating sleeping bags tethered to the walls!',
          textAge5:
            'Three astronauts — Neil Armstrong, Buzz Aldrin, and Michael Collins — floated inside their cozy spaceship Columbia for three whole days on the way to the Moon!',
          funFact: 'Tap the Earth window and floating space food pouch above!',
        },
        {
          id: 'ap2-s2',
          title: 'Meet the Apollo 11 Dream Team!',
          illustrationId: 'apollo-crew',
          cameraFocus: 'left',
          widgetId: 'apollo-crew-roles',
          textAge8:
            'Every single crew member had a vital job — AND back on Earth, software pioneer Margaret Hamilton led the MIT team that wrote the Apollo Guidance Computer code! (The Moon computer had LESS memory than a modern musical greeting card!)',
          textAge5:
            'Neil and Buzz would land on the Moon while Michael drove the main ship in circles waiting to pick them up! Tap each hero below!',
        },
        {
          id: 'ap2-s3',
          title: 'Two Spaceships Hooked Nose-to-Nose',
          illustrationId: 'apollo-crew',
          cameraFocus: 'right',
          textAge8:
            'Apollo 11 actually had TWO linked spacecraft: the sleek cone-shaped Command Module "Columbia" (built for flying home through Earth’s sky) and the spidery four-legged Lunar Module "Eagle" (built ONLY to fly in airless space and land on the Moon!).',
          textAge5:
            'Apollo 11 carried TWO spaceships hooked together: "Columbia" for the trip home, and a golden spider-legged lander named "Eagle" for landing on the Moon!',
        },
        {
          id: 'ap2-s4',
          title: 'Entering Lunar Orbit!',
          illustrationId: 'apollo-crew',
          cameraFocus: 'center-zoom',
          textAge8:
            'On July 19, Columbia fired its engine behind the dark far side of the Moon — out of radio contact with Earth — to slow down and slip into Moon orbit! Suddenly, giant craters and sunlit mountains rolled beneath their windows just 69 miles below.',
          textAge5:
            'On Day 4, Apollo 11 zoomed right up to the Moon and began circling it! Giant craters and dusty gray mountains passed right outside their windows!',
        },
      ],
      questions: [
        {
          id: 'ap2-q1',
          cardId: 'apollo-collins-job',
          type: 'multiple-choice',
          promptAge8: 'While Neil Armstrong and Buzz Aldrin descended to the Moon in Eagle, what crucial job did Michael Collins do?',
          promptAge5: 'What super important job did astronaut Michael Collins do while Neil and Buzz visited the Moon?',
          options: [
            { id: 'a', labelAge8: 'He piloted Columbia solo around the Moon so they had a ride home', labelAge5: 'He flew Columbia in circles so his friends had a ride home!', emoji: '🛰️' },
            { id: 'b', labelAge8: 'He stayed back at the beach in Florida', labelAge5: 'He waited at the beach in Florida', emoji: '🏖️' },
            { id: 'c', labelAge8: 'He drove a rover to Mars', labelAge5: 'He flew to Mars', emoji: '🪐' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Without Michael Collins keeping Columbia safely orbiting and ready to dock, Neil and Buzz could never have returned to Earth!',
          explanationAge5:
            'Teamwork! Michael Collins kept the main spaceship flying safely until his friends blasted back up!',
        },
        {
          id: 'ap2-q2',
          cardId: 'apollo-space-food',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Astronauts ate freeze-dried meals from sealed squeeze pouches so crumbs wouldn’t float into sensitive switches.',
          promptAge5: 'Fact or Fib: In space, astronauts squeezed food out of special pouches so crumbs wouldn’t float away!',
          correctBool: true,
          explanationAge8:
            'Fact! In zero gravity, stray bread crumbs float forever and could jam air filters or drift into astronauts’ eyes.',
          explanationAge5:
            'Fact! Floating crumbs are super messy in space, so pouches kept everything neat!',
        },
        {
          id: 'ap2-q3',
          cardId: 'apollo-two-ships',
          type: 'multiple-choice',
          promptAge8: 'What were the nicknames of Apollo 11’s Command Module and its spider-legged Lunar Lander?',
          promptAge5: 'What was the name of the golden spider-legged spaceship that landed on the Moon?',
          options: [
            { id: 'a', labelAge8: 'Titanic and Carpathia', labelAge5: 'Carpathia', emoji: '🚢' },
            { id: 'b', labelAge8: 'Columbia and Eagle', labelAge5: 'Eagle!', emoji: '🦅' },
            { id: 'c', labelAge8: 'Sphinx and Pharaoh', labelAge5: 'Pyramid', emoji: '🔺' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Correct! Command Module Columbia orbited overhead while Lunar Module Eagle flew down to the Sea of Tranquility.',
          explanationAge5:
            'Yes! The golden lander was named Eagle!',
        },
        {
          id: 'ap2-q4',
          cardId: 'apollo-day2-match',
          type: 'match',
          promptAge8: 'Match each Apollo 11 pioneer to their role!',
          promptAge5: 'Match each space hero to their job!',
          matchPairs: [
            {
              id: 'ac1',
              leftEmoji: '👨‍🚀',
              leftAge8: 'Neil Armstrong',
              leftAge5: 'Neil Armstrong',
              rightAge8: 'Mission Commander who piloted Eagle to touchdown',
              rightAge5: 'Commander & first person on the Moon',
            },
            {
              id: 'ac2',
              leftEmoji: '🛰️',
              leftAge8: 'Michael Collins',
              leftAge5: 'Michael Collins',
              rightAge8: 'Piloted Columbia solo in lunar orbit',
              rightAge5: 'Flew the main ship Columbia around the Moon',
            },
            {
              id: 'ac3',
              leftEmoji: '💻',
              leftAge8: 'Margaret Hamilton',
              leftAge5: 'Software Engineers',
              rightAge8: 'Led the team that built crash-proof landing software',
              rightAge5: 'Wrote the smart computer code for landing!',
            },
          ],
          explanationAge8:
            'Zero-G Flyer badge unlocked!',
          explanationAge5:
            'Floating high-five! You earned your Zero-G Flyer badge!',
        },
      ],
    },
    {
      id: 'apollo-day-3',
      dayNumber: 3,
      title: '"The Eagle Has Landed!"',
      subtitle: 'Alarm bells, boulder dodging & 25 seconds of fuel left',
      estimatedMinutes: 9,
      badgeEmoji: '🦅',
      badgeName: 'Eagle Pilot',
      locationLabel: 'Sea of Tranquility, Moon',
      yearLabel: 'July 20, 1969 • 3:17 PM CDT',
      slides: [
        {
          id: 'ap3-s1',
          title: '"The Eagle Has Wings!"',
          illustrationId: 'apollo-lander',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-foil',
              x: 48,
              y: 36,
              emoji: '✨',
              label: 'Golden Thermal Foil',
              detailAge8: 'Eagle’s crinkled gold blanket (Kapton foil) protected the delicate craft from blazing 250°F Moon sunlight and freezing -250°F shadows!',
              detailAge5: 'That shiny crinkly gold blanket kept Eagle safe from super-hot sun and super-cold space!',
            },
            {
              id: 'hs-legs',
              x: 50,
              y: 62,
              emoji: '🦵',
              label: '4 Spider Legs & Contact Probes',
              detailAge8: 'Thin metal rods hung below Eagle’s footpads — the instant a rod touched Moon dust, a blue "CONTACT LIGHT" flashed inside the cockpit!',
              detailAge5: 'Four bouncy spider legs had little feelers that lit up a blue lamp the second they touched Moon dirt!',
            },
          ],
          vocab: {
            term: 'Sea of Tranquility',
            pronunciation: 'SEE uv tran-KWIL-ih-tee',
            meaningAge8: 'A wide, dark, mostly flat plain of ancient hardened lunar lava — NOT real water! — chosen as Apollo 11’s smooth landing target.',
            meaningAge5: 'A big flat dusty plain on the Moon — even though it’s called a "Sea", there is zero water there!',
          },
          textAge8:
            'On Sunday, July 20, 1969, Neil Armstrong and Buzz Aldrin crawled through the tunnel into the golden spider-legged lander Eagle, undocked from Columbia, and began their thrilling descent toward the Sea of Tranquility.',
          textAge5:
            'On July 20, 1969, Neil and Buzz climbed into the golden spider-legged lander Eagle and fired its rocket downward toward the dusty Moon!',
          funFact: 'Tap Eagle’s shiny golden foil and spider legs above!',
        },
        {
          id: 'ap3-s2',
          title: 'Track the 238,900-Mile Journey!',
          illustrationId: 'apollo-lander',
          cameraFocus: 'top',
          widgetId: 'apollo-moon-distance',
          textAge8:
            'Just minutes above the Moon, a yellow "1202 Program Alarm" beeped! The landing computer was overloaded with radar data — yet thanks to Margaret Hamilton’s smart software (which automatically paused low-priority tasks and kept flying!) and 26-year-old Houston engineer Steve Bales yelling "GO!", the landing stayed on track!',
          textAge5:
            'Beep-beep! A yellow computer alarm went off while landing, but smart NASA software and Houston engineers kept Eagle flying smoothly!',
        },
        {
          id: 'ap3-s3',
          title: 'Dodging House-Sized Boulders!',
          illustrationId: 'apollo-lander',
          cameraFocus: 'bottom',
          textAge8:
            'Peering out his tiny triangular window, Neil Armstrong saw the autopilot was steering straight toward a football-field-sized crater strewn with boulders as big as cars! Staying cool as ice, Neil switched to manual control and hovered sideways hunting for a flat spot while fuel ticked down: "60 seconds... 30 seconds!"',
          textAge5:
            'Uh-oh! Neil looked out the window and saw giant rocks right under them! He steered Eagle sideways like a superhero pilot until he spotted a smooth flat patch of dust!',
        },
        {
          id: 'ap3-s4',
          title: '"Houston, Tranquility Base Here!"',
          illustrationId: 'apollo-lander',
          cameraFocus: 'center-zoom',
          textAge8:
            'With less than 25 seconds of landing fuel remaining, the blue "CONTACT LIGHT" flickered on! Dust swirled away as Eagle settled gently on the Moon. Neil radioed across 238,900 miles: "Houston, Tranquility Base here. The Eagle has landed!"',
          textAge5:
            'BLUE LIGHT! Touchdown! With just seconds of fuel left, Eagle landed softly on the Moon! Neil radioed back: "Houston, The Eagle has landed!"',
        },
      ],
      questions: [
        {
          id: 'ap3-q1',
          cardId: 'apollo-sea-tranquility',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Even though it is called the "Sea of Tranquility", Apollo 11 landed on dry, dusty ancient lava plains with zero liquid water.',
          promptAge5: 'Fact or Fib: The "Sea of Tranquility" on the Moon is actually dry gray dust, NOT a real ocean of water!',
          correctBool: true,
          explanationAge8:
            'Fact! Early astronomers using telescopes centuries ago mistook the Moon’s dark flat lava plains for oceans ("maria") — the poetic name stuck!',
          explanationAge5:
            'Fact! There is no swimming water on the Moon — just flat gray Moon dust!',
        },
        {
          id: 'ap3-q2',
          cardId: 'apollo-boulder-dodge',
          type: 'multiple-choice',
          promptAge8: 'Why did Neil Armstrong switch Eagle to manual control right before touchdown?',
          promptAge5: 'Why did Neil Armstrong steer Eagle sideways right before landing?',
          options: [
            { id: 'a', labelAge8: 'To dodge a crater filled with car-sized boulders and find flat ground', labelAge5: 'To dodge giant rocks and find a smooth flat spot!', emoji: '🪨' },
            { id: 'b', labelAge8: 'To chase a flock of Moon birds', labelAge5: 'To chase Moon bunnies', emoji: '🐇' },
            { id: 'c', labelAge8: 'Because he wanted to land in a deep ocean wave', labelAge5: 'To splash into a swimming pool', emoji: '🏊' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Calm under pressure! Neil flew Eagle past the rocky West Crater and touched down smoothly with fewer than 25 seconds of hover fuel left.',
          explanationAge5:
            'Great flying, Neil! Steering past those big boulders kept Eagle safe and upright!',
        },
        {
          id: 'ap3-q3',
          cardId: 'apollo-gold-foil',
          type: 'multiple-choice',
          promptAge8: 'Why was the Eagle Lunar Module wrapped in crinkled shiny gold foil?',
          promptAge5: 'Why did the Eagle Moon lander wear a shiny crinkly gold blanket?',
          options: [
            { id: 'a', labelAge8: 'To protect the spacecraft from extreme space heat and freezing cold', labelAge5: 'To protect it from super-hot sun and freezing space cold!', emoji: '✨' },
            { id: 'b', labelAge8: 'Because it was wrapped like a giant candy bar', labelAge5: 'Because it was made of chocolate', emoji: '🍫' },
            { id: 'c', labelAge8: 'To help it float like a rubber ducky on rivers', labelAge5: 'To help it swim underwater', emoji: '🦆' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Right! With no air to moderate temperatures, Moon sunlight hits +250°F while shadows plunge to -250°F — gold Kapton foil insulated Eagle.',
          explanationAge5:
            'Smart! That shiny gold space blanket kept the lander from getting too hot or too cold!',
        },
        {
          id: 'ap3-q4',
          cardId: 'apollo-day3-match',
          type: 'match',
          promptAge8: 'Match each dramatic landing moment to what happened!',
          promptAge5: 'Match each Moon landing clue!',
          matchPairs: [
            {
              id: 'l1',
              leftEmoji: '🚨',
              leftAge8: '1202 Computer Alarm',
              leftAge5: 'Yellow Alarm Beep',
              rightAge8: 'Smart software skipped extra work & kept Eagle flying',
              rightAge5: 'Smart code & Houston kept the ship safe!',
            },
            {
              id: 'l2',
              leftEmoji: '💡',
              leftAge8: 'Blue Contact Light',
              leftAge5: 'Blue Light Flash',
              rightAge8: 'Signaled Eagle’s footpad probes touched Moon dust',
              rightAge5: 'Showed the spider legs touched the Moon!',
            },
            {
              id: 'l3',
              leftEmoji: '🦅',
              leftAge8: '"The Eagle Has Landed!"',
              leftAge5: 'Famous Radio Message',
              rightAge8: 'Neil’s radio call to Houston on July 20, 1969',
              rightAge5: 'Told Earth they landed safely on the Moon!',
            },
          ],
          explanationAge8:
            'Eagle Pilot badge earned! Next up: stepping out onto the Moon!',
          explanationAge5:
            'Touchdown! You earned your Eagle Pilot badge!',
        },
      ],
    },
    {
      id: 'apollo-day-4',
      dayNumber: 4,
      title: 'One Small Step & Moon Gravity!',
      subtitle: '600 million TV viewers, kangaroo hops & forever footprints',
      estimatedMinutes: 8,
      badgeEmoji: '👣',
      badgeName: 'Moon Walker',
      locationLabel: 'Tranquility Base, Moon',
      yearLabel: 'July 20, 1969 • 9:56 PM CDT',
      slides: [
        {
          id: 'ap4-s1',
          title: '"One Small Step for Man..."',
          illustrationId: 'apollo-moonwalk',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-footprint',
              x: 48,
              y: 80,
              emoji: '👣',
              label: 'A Million-Year Footprint!',
              detailAge8: 'Because the Moon has NO wind, NO rain, and NO flowing rivers, Neil and Buzz’s boot prints in the powdery gray dust could stay crisp for millions of years!',
              detailAge5: 'There is NO wind or rain on the Moon — so that footprint is STILL sitting there today!',
            },
            {
              id: 'hs-visor',
              x: 34,
              y: 36,
              emoji: '🕶️',
              label: 'Real Gold Sun Visor!',
              detailAge8: 'Astronaut helmets were coated with a razor-thin layer of real 24-karat gold to shield their eyes from blinding unfiltered sunlight in space!',
              detailAge5: 'Astronauts wore shiny golden sunglasses visors to protect their eyes from super bright space sunshine!',
            },
          ],
          vocab: {
            term: 'Gravity',
            pronunciation: 'GRAV-ih-tee',
            meaningAge8: 'The invisible pulling force of a planet or moon that keeps your feet on the ground. Smaller worlds like the Moon pull much more gently!',
            meaningAge5: 'The invisible hug from Earth or the Moon that pulls you back down when you jump!',
          },
          textAge8:
            'Six hours after landing, Neil Armstrong climbed down Eagle’s 9-rung ladder while a tiny TV camera beamed live pictures to over 600 MILLION amazed people on Earth! Pressing his ribbed boot into powdery gray dust, Neil spoke the immortal words: "That’s one small step for [a] man, one giant leap for mankind."',
          textAge5:
            'Hundreds of millions of families watched on TV as Neil Armstrong climbed down the ladder and took humanity’s VERY FIRST step on the Moon!',
          funFact: 'Tap the Moon footprint and the shiny gold helmet visor above!',
        },
        {
          id: 'ap4-s2',
          title: 'Test 1/6th Moon Gravity!',
          illustrationId: 'apollo-moonwalk',
          cameraFocus: 'left',
          widgetId: 'apollo-moon-weight',
          textAge8:
            'Nineteen minutes later, Buzz Aldrin hopped down the ladder too! Because the Moon is much smaller than Earth, its gravity is only 1/6th as strong — so even wearing 180-pound backpack spacesuits, Neil and Buzz bounded effortlessly like joyful kangaroos!',
          textAge5:
            'Moon gravity is 6 times gentler than Earth’s! Even wearing giant puffy spacesuits, Neil and Buzz bounced like playful kangaroos! Test your Moon weight below!',
        },
        {
          id: 'ap4-s3',
          title: 'Why Did the Moon Flag Stand Straight Out?',
          illustrationId: 'apollo-moonwalk',
          cameraFocus: 'right',
          textAge8:
            'Wait — if there’s zero wind on the Moon, why did the American flag look like it was waving in photos? Clever NASA engineers sewed a telescoping horizontal metal rod along the top edge so the flag stood proudly open in airless space!',
          textAge5:
            'Since there is NO wind on the Moon, NASA put a hidden top bar inside the flag so it stayed stretched out nice and proud for pictures!',
        },
        {
          id: 'ap4-s4',
          title: '47.5 Pounds of Moon Rocks & A Peace Plaque',
          illustrationId: 'apollo-moonwalk',
          cameraFocus: 'center-zoom',
          textAge8:
            'During their 2.5-hour moonwalk, Neil and Buzz scooped up 47.5 pounds of Moon rocks and dust for scientists, set up a laser mirror (still used from Earth today to measure the Moon’s exact distance!), and left a plaque reading: "We came in peace for all mankind."',
          textAge5:
            'Neil and Buzz scooped up 47 pounds of real Moon rocks to bring back to scientists, placed a special mirror, and left a friendship sign: "We came in peace for all mankind."',
        },
      ],
      questions: [
        {
          id: 'ap4-q1',
          cardId: 'apollo-forever-footprint',
          type: 'multiple-choice',
          promptAge8: 'Why will Neil Armstrong’s and Buzz Aldrin’s footprints on the Moon stay crisp for millions of years?',
          promptAge5: 'Why haven’t the astronauts’ footprints on the Moon washed or blown away?',
          options: [
            { id: 'a', labelAge8: 'Because the Moon has no wind, rain, or flowing water to erase them', labelAge5: 'Because there is NO wind or rain on the Moon!', emoji: '👣' },
            { id: 'b', labelAge8: 'Because they poured wet concrete into every footprint', labelAge5: 'Because they glued them down', emoji: '🧱' },
            { id: 'c', labelAge8: 'Because giant glass domes cover every crater', labelAge5: 'Because a glass roof covers the Moon', emoji: '🔮' },
          ],
          correctOptionId: 'a',
          explanationAge8:
            'Amazing, right? With no atmosphere, no wind, and no rain, only tiny micrometeorites over millions of years can slowly fade those historic boot prints.',
          explanationAge5:
            'Yes! With zero wind and zero rain, those footprints are STILL right there on the Moon!',
        },
        {
          id: 'ap4-q2',
          cardId: 'apollo-moon-gravity',
          type: 'multiple-choice',
          promptAge8: 'Because Moon gravity is 1/6th of Earth’s, how much would a 60-pound 8-year-old feel like they weighed on the Moon?',
          promptAge5: 'What happens when you jump on the Moon where gravity is 6 times gentler?',
          options: [
            { id: 'a', labelAge8: 'About 360 pounds — six times heavier!', labelAge5: 'You get stuck to the ground', emoji: '⚓' },
            { id: 'b', labelAge8: 'Only about 10 pounds — super light & bouncy!', labelAge5: 'You bounce super high like a kangaroo!', emoji: '🦘' },
            { id: 'c', labelAge8: 'Exactly 60 pounds — identical to Earth', labelAge5: 'Nothing changes at all', emoji: '⚖️' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            '60 ÷ 6 = 10 pounds! That gentle 1/6th gravity let astronauts hop smoothly even in bulky 180-pound spacesuits.',
          explanationAge5:
            'BOING! Gentle Moon gravity makes you feel 6 times lighter and bounce super high!',
        },
        {
          id: 'ap4-q3',
          cardId: 'apollo-flag-rod',
          type: 'true-false',
          promptAge8: 'Fact or Fib: NASA put a horizontal metal rod along the top of the Apollo 11 flag so it would stand out straight even with zero wind on the Moon.',
          promptAge5: 'Fact or Fib: NASA put a hidden top bar inside the Moon flag because there is no wind in space to blow it!',
          correctBool: true,
          explanationAge8:
            'Fact! Without that horizontal crossbar, the cloth flag would have simply drooped straight down against the pole.',
          explanationAge5:
            'Fact! That clever crossbar held the flag stretched out nicely!',
        },
        {
          id: 'ap4-q4',
          cardId: 'apollo-day4-match',
          type: 'match',
          promptAge8: 'Match each Moonwalk science tool or gear piece to its purpose!',
          promptAge5: 'Match each Moonwalk item!',
          matchPairs: [
            {
              id: 'mw1',
              leftEmoji: '🕶️',
              leftAge8: 'Gold-Coated Visor',
              leftAge5: 'Golden Visor',
              rightAge8: 'Shielded astronauts’ eyes from blazing unfiltered space sun',
              rightAge5: 'Protected eyes from super bright sunshine',
            },
            {
              id: 'mw2',
              leftEmoji: '🪞',
              leftAge8: 'Lunar Laser Mirror',
              leftAge5: 'Moon Mirror',
              rightAge8: 'Still bounces Earth laser beams to measure Moon distance',
              rightAge5: 'Helps Earth scientists measure the Moon!',
            },
            {
              id: 'mw3',
              leftEmoji: '🪨',
              leftAge8: '47.5 lbs of Moon Rocks',
              leftAge5: 'Bag of Moon Rocks',
              rightAge8: 'Brought home to teach scientists how the Moon formed',
              rightAge5: 'Real Moon rocks brought back to Earth!',
            },
          ],
          explanationAge8:
            'Moon Walker badge earned! Time to blast off and head back to Earth!',
          explanationAge5:
            'One giant leap! You earned your Moon Walker badge!',
        },
      ],
    },
    {
      id: 'apollo-day-5',
      dayNumber: 5,
      title: 'Splashdown & Returning Home!',
      subtitle: 'Rejoining Columbia, 5,000°F reentry & Pacific rescue',
      estimatedMinutes: 9,
      badgeEmoji: '🪂',
      badgeName: 'Splashdown Hero',
      locationLabel: 'Pacific Ocean & Earth',
      yearLabel: 'July 24, 1969',
      slides: [
        {
          id: 'ap5-s1',
          title: 'Blastoff From the Moon!',
          illustrationId: 'apollo-splashdown',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-chutes',
              x: 50,
              y: 26,
              emoji: '🪂',
              label: 'Three 83-Foot Parachutes!',
              detailAge8: 'Each main parachute was nearly as wide as a basketball court! Even if one failed, two chutes could still bring the crew down safely.',
              detailAge5: 'Three gigantic striped parachutes — almost as wide as basketball courts — floated the spaceship down gently!',
            },
            {
              id: 'hs-shield',
              x: 50,
              y: 72,
              emoji: '🛡️',
              label: '5,000°F Heat Shield',
              detailAge8: 'Columbia’s curved bottom heat shield absorbed scorching 5,000°F reentry heat by slowly charring away, keeping the cabin at a comfy 70°F!',
              detailAge5: 'A super-tough bottom shield blocked the fiery heat while zooming back into Earth’s sky!',
            },
          ],
          vocab: {
            term: 'Splashdown',
            pronunciation: 'SPLASH-down',
            meaningAge8: 'A spacecraft landing gently by parachute into the ocean, where water cushions the landing and Navy ships pick up the crew.',
            meaningAge5: 'When a returning spaceship parachutes gently right into the ocean with a big SPLASH!',
          },
          textAge8:
            'After 21.5 hours on the Moon, Neil and Buzz fired Eagle’s upper ascent engine — using the lower spider legs as their launch pad! Up they soared to dock safely back with Michael Collins aboard Columbia, then fired their main engine to head home across 238,900 miles of space.',
          textAge5:
            'Time to go home! Eagle’s top cabin blasted right off the Moon, clicked back onto Michael’s spaceship Columbia, and zoomed all the way back toward blue Earth!',
          funFact: 'Tap the giant striped parachutes and the bottom heat shield above!',
        },
        {
          id: 'ap5-s2',
          title: 'Step Through the Return-to-Earth Sequence!',
          illustrationId: 'apollo-splashdown',
          cameraFocus: 'center-zoom',
          widgetId: 'apollo-splashdown-seq',
          textAge8:
            'Hitting Earth’s atmosphere at nearly 25,000 mph — about as fast as the slowest shooting stars — turned the air outside Columbia into a glowing orange fireball! Inside, the thick bottom heat shield kept Neil, Buzz, and Michael safe and comfortable.',
          textAge5:
            'Zooming back into Earth’s air made bright glowing sparks outside the window, while Columbia’s strong bottom shield kept the astronauts safe and cool!',
        },
        {
          id: 'ap5-s3',
          title: 'SPLASH! July 24, 1969 in the Pacific!',
          illustrationId: 'apollo-splashdown',
          cameraFocus: 'left',
          textAge8:
            'At 10,000 feet above the sparkling Pacific Ocean, three giant orange-and-white parachutes blossomed open! Columbia splashed down gently near the recovery aircraft carrier USS Hornet, where Navy divers tossed the crew flotation rafts and helicopters lifted them home as global heroes!',
          textAge5:
            'POP! Three huge orange-and-white parachutes opened and floated Columbia down — SPLASH! — right into the sunny Pacific Ocean where friendly helicopters picked them up!',
        },
        {
          id: 'ap5-s4',
          title: 'What Apollo 11 Inspired Next!',
          illustrationId: 'apollo-splashdown',
          cameraFocus: 'right',
          textAge8:
            'Five more Apollo crews walked on the Moon — even driving electric Moon buggies! Apollo’s guidance computer was one of the first to use tiny computer chips, which helped those chips catch on. Engineers also learned lessons that helped later spacecraft, like today’s Artemis missions preparing to send astronauts back to the Moon and onward to Mars!',
          textAge5:
            'After Apollo 11, astronauts even drove electric Moon buggies! Today’s space scientists are building brand-new Artemis rockets to return to the Moon and one day visit Mars!',
        },
      ],
      questions: [
        {
          id: 'ap5-q1',
          cardId: 'apollo-heat-shield',
          type: 'multiple-choice',
          promptAge8: 'What protected the three astronauts inside Columbia from 5,000°F heat while reentering Earth’s atmosphere at 25,000 mph?',
          promptAge5: 'What kept the astronauts cool and safe while zooming back into Earth’s sky?',
          options: [
            { id: 'a', labelAge8: 'Giant buckets of ice cubes stacked on the roof', labelAge5: 'Giant ice cubes', emoji: '🧊' },
            { id: 'b', labelAge8: 'A thick curved bottom heat shield', labelAge5: 'A super-strong bottom heat shield!', emoji: '🛡️' },
            { id: 'c', labelAge8: 'Opening the round windows to let breeze in', labelAge5: 'Opening the windows', emoji: '🪟' },
          ],
          correctOptionId: 'b',
          explanationAge8:
            'Right! The ablative heat shield absorbed and carried away the blazing heat of reentry so the cabin stayed around 70°F.',
          explanationAge5:
            'Yes! That super-tough bottom shield blocked all the fiery heat!',
        },
        {
          id: 'ap5-q2',
          cardId: 'apollo-timeline',
          type: 'order',
          promptAge8: 'Put the historic Apollo 11 mission in order from LIFTOFF to SPLASHDOWN!',
          promptAge5: 'Put Apollo 11’s big adventure in order from 1st to 3rd!',
          orderItems: [
            { id: 'apo1', labelAge8: 'Saturn V blasts off from Florida (July 16, 1969)', labelAge5: 'Giant Saturn V rocket blasts off!', emoji: '🔥' },
            { id: 'apo2', labelAge8: 'Eagle lands & astronauts walk on the Moon (July 20)', labelAge5: 'Astronauts land & bounce on the Moon!', emoji: '👣' },
            { id: 'apo3', labelAge8: 'Columbia parachutes to Pacific Splashdown (July 24)', labelAge5: 'Parachutes splash down in the ocean!', emoji: '🪂' },
          ],
          explanationAge8:
            'Mission accomplished! Eight unforgettable days from July 16 liftoff to July 20 moonwalk to July 24 Pacific splashdown!',
          explanationAge5:
            'HOORAY! Blastoff, Moonwalk, and Ocean Splashdown!',
        },
        {
          id: 'ap5-q3',
          cardId: 'apollo-parachutes',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Apollo 11 landed on an airport runway using airplane wheels instead of parachuting into the ocean.',
          promptAge5: 'Fact or Fib: Apollo 11 landed with airplane wheels on a highway.',
          correctBool: false,
          explanationAge8:
            'Fib! Columbia splashed down in the Pacific Ocean under three 83-foot orange-and-white parachutes and was picked up by USS Hornet!',
          explanationAge5:
            'Fib! No wheels — Columbia floated down under three huge parachutes and went SPLASH into the Pacific Ocean!',
        },
        {
          id: 'ap5-q4',
          cardId: 'apollo-day5-match',
          type: 'match',
          promptAge8: 'Match each part of the journey home to its job!',
          promptAge5: 'Match each homecoming helper!',
          matchPairs: [
            {
              id: 'sd1',
              leftEmoji: '🚀',
              leftAge8: 'Eagle’s Lower Spider Legs',
              leftAge5: 'Eagle’s Bottom Legs',
              rightAge8: 'Stayed on the Moon as the launch pad for liftoff',
              rightAge5: 'Acted as a launch pad to blast off the Moon',
            },
            {
              id: 'sd2',
              leftEmoji: '🪂',
              leftAge8: 'Three 83-ft Parachutes',
              leftAge5: 'Three Huge Parachutes',
              rightAge8: 'Slowed Columbia down to a gentle 20 mph ocean splash',
              rightAge5: 'Floated the capsule gently to the waves',
            },
            {
              id: 'sd3',
              leftEmoji: '🚢',
              leftAge8: 'USS Hornet & Helicopters',
              leftAge5: 'Navy Rescue Ship',
              rightAge8: 'Picked up Neil, Buzz & Michael from the Pacific Ocean',
              rightAge5: 'Lifted the astronauts safely out of the ocean!',
            },
          ],
          explanationAge8:
            'Congratulations! You have completed all 5 days of Apollo 11: Journey to the Moon!',
          explanationAge5:
            'Welcome home, Astronaut! You earned your Splashdown Hero badge!',
        },
      ],
    },
  ],
};
