import type { HistorySegment } from '../../types/history';

export const dinosaursSegment: HistorySegment = {
  id: 'dinosaurs-fossils',
  title: 'Age of Dinosaurs & Fossil Hunters',
  era: 'Mesozoic Era (252 – 66 million years ago) & the 1800s',
  yearsAgoLabel: 'About 66 to 230 million years ago, and about 200 years ago',
  regionLabel: 'Ancient Earth • England • North America',
  subtitle: 'Giant Plant-Eaters, T. rex, a Girl Who Found Sea Monsters, and Living Dinosaurs',
  emoji: '🦕',
  themeColor: '#15803d',
  accentColor: '#facc15',
  gradient: 'linear-gradient(135deg, #14532d 0%, #15803d 50%, #65a30d 100%)',
  heroIllustrationId: 'dino-world',
  descriptionAge8:
    'Travel back millions of years! Learn how scientists know dinosaurs were real, meet giant long-necked plant-eaters, size up T. rex, dig on a windy English beach with fossil hunter Mary Anning, and find out why birds are living dinosaurs.',
  descriptionAge5:
    'Stomp back to the time of dinosaurs! Meet giant long necks, a big T. rex, a girl who found sea monster bones, and the dinosaurs that still fly around today!',
  missions: [
    // ================= DAY 1: A WORLD OF DINOSAURS =================
    {
      id: 'dino-day-1',
      dayNumber: 1,
      title: 'A World of Dinosaurs',
      subtitle: 'Deep time, three dinosaur ages, and how fossils form',
      estimatedMinutes: 9,
      badgeEmoji: '🦴',
      badgeName: 'Time Traveler',
      locationLabel: 'Planet Earth',
      yearLabel: '252 – 66 million years ago',
      slides: [
        {
          id: 'dn1-s1',
          title: 'Welcome to Dinosaur Times',
          illustrationId: 'dino-world',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-ferns',
              x: 14,
              y: 70,
              emoji: '🌿',
              label: 'Ferns and Cone Trees',
              detailAge8:
                'Dinosaurs ate plants like ferns, cycads, and trees with cones. For most of dinosaur times, there was no grass at all!',
              detailAge5: 'Lots of ferns and pine trees grew. Grass did not grow yet!',
            },
            {
              id: 'hs-volcano',
              x: 82,
              y: 26,
              emoji: '🌋',
              label: 'A Smoking Volcano',
              detailAge8:
                'Earth was warmer back then. The land was slowly moving, and volcanoes were busy in many places.',
              detailAge5: 'A volcano puffs smoke far away. The world was warm!',
            },
          ],
          vocab: {
            term: 'Dinosaur',
            pronunciation: 'DY-nuh-sor',
            meaningAge8: 'A name made in 1842 from old Greek words that mean “terrible lizard.” Dinosaurs were reptiles, but they were not lizards.',
            meaningAge5: 'A word that means “terrible lizard.” But dinosaurs were not really lizards!',
          },
          textAge8:
            'Long, long ago, dinosaurs lived on Earth. The first ones showed up about 230 million years ago. That is so long ago that no people were alive yet! Dinosaurs lived on every continent. Some were as small as a chicken. Some were longer than a basketball court.',
          textAge5:
            'Long, long ago, dinosaurs lived all over the world! Some were tiny like a chicken. Some were super giant!',
          funFact: 'Tap the ferns and the smoking volcano above to explore!',
        },
        {
          id: 'dn1-s2',
          title: 'Three Dinosaur Ages',
          illustrationId: 'dino-world',
          cameraFocus: 'left',
          widgetId: 'dino-time-ladder',
          textAge8:
            'Scientists call dinosaur times the Mesozoic Era. They split it into three parts. First came the Triassic. Next came the Jurassic. Last came the Cretaceous. Each part lasted millions and millions of years. Different dinosaurs lived in each one.',
          textAge5:
            'Dinosaur times had three parts. Each part had its own dinosaurs!',
        },
        {
          id: 'dn1-s3',
          title: 'How a Bone Turns to Stone',
          illustrationId: 'dino-world',
          cameraFocus: 'bottom',
          simId: 'dino-dig',
          textAge8:
            'How do we know dinosaurs were real? We find fossils! When an animal died, mud or sand could cover it. Over a very long time, more layers piled on top. Minerals in water slowly filled the bones. The bones turned into rock. That is a fossil.',
          textAge5:
            'Mud covered old bones. Slowly, slowly, the bones turned into rock. Those rocks are called fossils!',
        },
        {
          id: 'dn1-s4',
          title: 'Not Just Bones',
          illustrationId: 'dino-world',
          cameraFocus: 'right',
          textAge8:
            'Fossils are not only bones. Scientists find footprints in old mud. They find eggs and nests. They even find fossil poop! These clues show how dinosaurs walked, ate, and cared for babies. Scientists who study fossils are called paleontologists.',
          textAge5:
            'People find dinosaur footprints, eggs, and even fossil poop! Every clue tells a story.',
        },
      ],
      questions: [
        {
          id: 'dn1-q1',
          cardId: 'dino-fossil-meaning',
          type: 'multiple-choice',
          promptAge8: 'What is a fossil?',
          promptAge5: 'What is a fossil?',
          hintAge8: 'Think about bones that turned into stone.',
          hintAge5: 'It is very old and hard like a rock!',
          options: [
            { id: 'a', labelAge8: 'A toy dinosaur made of plastic', labelAge5: 'A toy dinosaur', emoji: '🧸' },
            { id: 'b', labelAge8: 'Remains or traces of an old living thing, kept in rock', labelAge5: 'Old bones that turned to rock', emoji: '🦴' },
            { id: 'c', labelAge8: 'A kind of volcano', labelAge5: 'A volcano', emoji: '🌋' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! A fossil is a bone, footprint, egg, or other trace of an old living thing that is kept in rock.',
          explanationAge5: 'Yes! Old bones that turned into rock!',
        },
        {
          id: 'dn1-q2',
          cardId: 'dino-no-people',
          type: 'true-false',
          promptAge8: 'Fact or Fib: People and dinosaurs like T. rex lived at the same time.',
          promptAge5: 'Fact or Fib: Cave people played with big dinosaurs.',
          correctBool: false,
          explanationAge8: 'Fib! The big dinosaurs were gone about 66 million years before the first people.',
          explanationAge5: 'Fib! The big dinosaurs were gone long, long before people.',
        },
        {
          id: 'dn1-q3',
          cardId: 'dino-paleontologist',
          type: 'multiple-choice',
          promptAge8: 'What do we call a scientist who studies fossils?',
          promptAge5: 'Who studies dinosaur bones?',
          options: [
            { id: 'a', labelAge8: 'An astronaut', labelAge5: 'An astronaut', emoji: '👩‍🚀' },
            { id: 'b', labelAge8: 'A chef', labelAge5: 'A cook', emoji: '👨‍🍳' },
            { id: 'c', labelAge8: 'A paleontologist', labelAge5: 'A paleontologist', emoji: '🔍' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! Say it: pay-lee-on-TOL-uh-jist. They study fossils to learn about ancient life.',
          explanationAge5: 'Yes! A paleontologist! That is a big word for a bone detective!',
        },
        {
          id: 'dn1-q4',
          cardId: 'dino-day1-order',
          type: 'order',
          promptAge8: 'Put the three dinosaur ages in order, from oldest to newest!',
          promptAge5: 'Put the dinosaur times in order!',
          hintAge8: 'Try: TJC. Triassic, Jurassic, Cretaceous.',
          hintAge5: 'The first one starts with T!',
          orderItems: [
            { id: 'o1', labelAge8: 'Triassic: the first dinosaurs', labelAge5: 'Triassic', emoji: '🦎' },
            { id: 'o2', labelAge8: 'Jurassic: giant long necks', labelAge5: 'Jurassic', emoji: '🦕' },
            { id: 'o3', labelAge8: 'Cretaceous: T. rex and Triceratops', labelAge5: 'Cretaceous', emoji: '🦖' },
          ],
          explanationAge8: 'Time Traveler badge earned! Next, meet the biggest animals that ever walked on land.',
          explanationAge5: 'Hooray! You earned your Time Traveler badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '⏳',
          title: 'T. rex Is Closer to You',
          detailAge8:
            'Stegosaurus lived about 150 million years ago. T. rex lived about 68 to 66 million years ago. So T. rex lived closer in time to you than to Stegosaurus!',
          detailAge5: 'T. rex and Stegosaurus never met. They lived millions of years apart!',
        },
        {
          emoji: '🌍',
          title: 'One Giant Land',
          detailAge8:
            'When dinosaurs first lived, most land was joined in one huge supercontinent called Pangaea. Over millions of years, it slowly broke apart into the continents we have today.',
          detailAge5: 'Long ago, all the land was squished together in one giant piece!',
        },
        {
          emoji: '💩',
          title: 'Fossil Poop Has a Name',
          detailAge8:
            'Fossil poop is called a coprolite. Scientists look inside for bits of bone or plants. That shows what the animal ate!',
          detailAge5: 'Fossil poop has a fancy name: coprolite! It shows what dinosaurs ate.',
        },
      ],
    },
    // ================= DAY 2: GENTLE GIANTS =================
    {
      id: 'dino-day-2',
      dayNumber: 2,
      title: 'Gentle Giants',
      subtitle: 'Long necks, plates, horns, and giant eggs',
      estimatedMinutes: 9,
      badgeEmoji: '🦕',
      badgeName: 'Giant Spotter',
      locationLabel: 'Jurassic and Cretaceous Lands',
      yearLabel: 'About 150 – 66 million years ago',
      slides: [
        {
          id: 'dn2-s1',
          title: 'The Long Necks',
          illustrationId: 'dino-giants',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-neck',
              x: 30,
              y: 30,
              emoji: '🦒',
              label: 'A Super Long Neck',
              detailAge8:
                'A long neck let these giants reach leaves high in trees, or sweep their heads over lots of ground without walking.',
              detailAge5: 'A long, long neck reached the yummy leaves way up high!',
            },
            {
              id: 'hs-eggs',
              x: 72,
              y: 88,
              emoji: '🥚',
              label: 'A Nest of Eggs',
              detailAge8:
                'Even the biggest dinosaurs hatched from eggs. Long-neck eggs were only about the size of a soccer ball or smaller.',
              detailAge5: 'Giant dinosaurs came from eggs about as big as a soccer ball!',
            },
          ],
          vocab: {
            term: 'Sauropod',
            pronunciation: 'SOR-uh-pod',
            meaningAge8: 'A plant-eating dinosaur with a long neck, a long tail, a small head, and four thick legs.',
            meaningAge5: 'A giant long-neck dinosaur that ate plants!',
          },
          textAge8:
            'The biggest dinosaurs were the sauropods. They had long necks and long tails. They walked on four legs as thick as tree trunks. Brachiosaurus could lift its head as high as a four-story building. These giants ate plants all day long.',
          textAge5:
            'The biggest dinosaurs had long, long necks and long tails. They munched plants all day!',
          funFact: 'Tap the long neck and the nest of eggs above to explore!',
        },
        {
          id: 'dn2-s2',
          title: 'How Big Were They?',
          illustrationId: 'dino-giants',
          cameraFocus: 'center-zoom',
          widgetId: 'dino-giant-compare',
          textAge8:
            'Some sauropods, like Argentinosaurus, may have been over 30 meters (100 feet) long. That is longer than three school buses in a row! They were the biggest animals ever to walk on land. Only the blue whale in the sea is bigger.',
          textAge5:
            'Some long necks were longer than three school buses! Wow!',
        },
        {
          id: 'dn2-s3',
          title: 'Plates and Spikes',
          illustrationId: 'dino-giants',
          cameraFocus: 'left',
          textAge8:
            'Stegosaurus had big bony plates on its back. Its tail had four sharp spikes. It could swing the spikes to protect itself. Its brain was small for such a big body. It lived about 150 million years ago, in the Jurassic.',
          textAge5:
            'Stegosaurus had big plates on its back and spikes on its tail. Swish!',
        },
        {
          id: 'dn2-s4',
          title: 'Three Horns',
          illustrationId: 'dino-giants',
          cameraFocus: 'right',
          textAge8:
            'Triceratops means three-horned face. It had two long horns over its eyes and one short horn on its nose. A big bony frill grew behind its head. It had a beak like a parrot for snipping plants. It lived at the same time as T. rex.',
          textAge5:
            'Triceratops had three horns on its face and a big frill like a shield!',
        },
      ],
      questions: [
        {
          id: 'dn2-q1',
          cardId: 'dino-sauropod',
          type: 'multiple-choice',
          promptAge8: 'What did long-necked sauropods eat?',
          promptAge5: 'What did the long-neck dinosaurs eat?',
          hintAge8: 'They used their long necks to reach up into trees.',
          hintAge5: 'Leaves up high!',
          options: [
            { id: 'a', labelAge8: 'Plants', labelAge5: 'Plants', emoji: '🌿' },
            { id: 'b', labelAge8: 'Other dinosaurs', labelAge5: 'Other dinosaurs', emoji: '🦖' },
            { id: 'c', labelAge8: 'Fish', labelAge5: 'Fish', emoji: '🐟' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Sauropods were plant-eaters. They ate plants all day long to fuel their giant bodies.',
          explanationAge5: 'Yes! They munched plants!',
        },
        {
          id: 'dn2-q2',
          cardId: 'dino-triceratops-horns',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The name Triceratops means three-horned face.',
          promptAge5: 'Fact or Fib: Triceratops had three horns.',
          correctBool: true,
          explanationAge8: 'Fact! Two long horns over the eyes and one short horn on the nose.',
          explanationAge5: 'Fact! One, two, three horns!',
        },
        {
          id: 'dn2-q3',
          cardId: 'dino-stegosaurus-tail',
          type: 'multiple-choice',
          promptAge8: 'What did Stegosaurus have on the end of its tail?',
          promptAge5: 'What was on Stegosaurus’s tail?',
          options: [
            { id: 'a', labelAge8: 'A big round club', labelAge5: 'A ball', emoji: '⚾' },
            { id: 'b', labelAge8: 'Four sharp spikes', labelAge5: 'Sharp spikes', emoji: '📌' },
            { id: 'c', labelAge8: 'Feathers like a fan', labelAge5: 'Feathers', emoji: '🪶' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Stegosaurus swung four tail spikes to protect itself.',
          explanationAge5: 'Yes! Pointy spikes!',
        },
        {
          id: 'dn2-q4',
          cardId: 'dino-day2-match',
          type: 'match',
          promptAge8: 'Match each dinosaur to what made it special!',
          promptAge5: 'Match each dinosaur!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🦕',
              leftAge8: 'Brachiosaurus',
              leftAge5: 'Brachiosaurus',
              rightAge8: 'A super long neck to reach tall trees',
              rightAge5: 'Long, long neck',
            },
            {
              id: 'm2',
              leftEmoji: '🛡️',
              leftAge8: 'Stegosaurus',
              leftAge5: 'Stegosaurus',
              rightAge8: 'Bony back plates and a spiky tail',
              rightAge5: 'Back plates',
            },
            {
              id: 'm3',
              leftEmoji: '🦏',
              leftAge8: 'Triceratops',
              leftAge5: 'Triceratops',
              rightAge8: 'Three horns and a big bony frill',
              rightAge5: 'Three horns',
            },
          ],
          explanationAge8: 'Giant Spotter badge earned! Next, meet the meat-eaters, including the famous T. rex.',
          explanationAge5: 'Stomp stomp! You earned your Giant Spotter badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🪨',
          title: 'Stones in the Belly',
          detailAge8:
            'Sauropods did not chew much. They gulped leaves down whole. Their huge bellies worked for a long time to break the food down.',
          detailAge5: 'Long necks swallowed leaves whole, with no chewing!',
        },
        {
          emoji: '🥚',
          title: 'Babies Grew Fast',
          detailAge8:
            'A baby sauropod hatched from an egg smaller than a soccer ball. It grew and grew for years until it was as heavy as many elephants!',
          detailAge5: 'A tiny baby long neck grew into a giant!',
        },
        {
          emoji: '👣',
          title: 'Giant Footprints in Texas',
          detailAge8:
            'At Dinosaur Valley State Park in Texas, you can see real sauropod footprints in the riverbed. They are about 113 million years old.',
          detailAge5: 'In Texas, you can see giant dinosaur footprints in a river!',
        },
      ],
    },
    // ================= DAY 3: MEAT-EATERS AND T. REX =================
    {
      id: 'dino-day-3',
      dayNumber: 3,
      title: 'Meat-Eaters and T. rex',
      subtitle: 'Sharp teeth, tiny arms, feathers, and a T. rex named Sue',
      estimatedMinutes: 9,
      badgeEmoji: '🦖',
      badgeName: 'T. rex Tracker',
      locationLabel: 'Western North America',
      yearLabel: 'About 68 – 66 million years ago',
      slides: [
        {
          id: 'dn3-s1',
          title: 'The King of the Tyrant Lizards',
          illustrationId: 'dino-trex',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-teeth',
              x: 46,
              y: 36,
              emoji: '🦷',
              label: 'Banana-Size Teeth',
              detailAge8:
                'T. rex had about 60 thick teeth. The biggest, with roots, were about 30 centimeters (12 inches) long. It could crunch through bone!',
              detailAge5: 'T. rex had big teeth as long as a banana!',
            },
            {
              id: 'hs-arms',
              x: 38,
              y: 58,
              emoji: '💪',
              label: 'Tiny Arms',
              detailAge8:
                'T. rex arms were short, with just two fingers each. They were still strong. Scientists are still not sure how T. rex used them.',
              detailAge5: 'T. rex had little short arms with two fingers!',
            },
          ],
          vocab: {
            term: 'Carnivore',
            pronunciation: 'KAR-nuh-vor',
            meaningAge8: 'An animal that eats meat. A plant-eater is called an herbivore.',
            meaningAge5: 'An animal that eats meat!',
          },
          textAge8:
            'Tyrannosaurus rex means king of the tyrant lizards. People call it T. rex. It was one of the biggest meat-eaters ever to walk on land. It was about 12 meters (40 feet) long. It walked on two strong legs. It had a huge head and a very strong bite.',
          textAge5:
            'T. rex was a giant meat-eating dinosaur. It walked on two big legs and had a huge mouth!',
          funFact: 'Tap the giant teeth and the tiny arms above to explore!',
        },
        {
          id: 'dn3-s2',
          title: 'Clues From Teeth',
          illustrationId: 'dino-trex',
          cameraFocus: 'center-zoom',
          widgetId: 'dino-tooth-detective',
          textAge8:
            'Teeth are great clues. Meat-eaters had sharp teeth with tiny bumps, like a steak knife. Plant-eaters had flat teeth or beaks for snipping leaves. By looking at teeth, scientists can tell what a dinosaur ate.',
          textAge5:
            'Sharp, pointy teeth mean meat. Flat teeth mean plants. Teeth are clues!',
        },
        {
          id: 'dn3-s3',
          title: 'Fast and Feathered',
          illustrationId: 'dino-trex',
          cameraFocus: 'left',
          textAge8:
            'Not all meat-eaters were giants. Velociraptor was about the size of a turkey! It had a big curved claw on each foot. Fossils show it had feathers. Many small meat-eating dinosaurs had feathers, a bit like birds.',
          textAge5:
            'Velociraptor was only as big as a turkey. It had feathers and a curvy claw!',
        },
        {
          id: 'dn3-s4',
          title: 'A T. rex Named Sue',
          illustrationId: 'dino-trex',
          cameraFocus: 'right',
          textAge8:
            'In 1990, fossil hunter Sue Hendrickson found a huge T. rex in South Dakota. The fossil was named Sue after her. It is one of the most complete T. rex skeletons ever found. Today Sue stands in the Field Museum in Chicago.',
          textAge5:
            'A woman named Sue found a giant T. rex. The T. rex got her name! You can visit Sue in Chicago.',
        },
      ],
      questions: [
        {
          id: 'dn3-q1',
          cardId: 'dino-trex-name',
          type: 'multiple-choice',
          promptAge8: 'What does the name Tyrannosaurus rex mean?',
          promptAge5: 'T. rex means king of the…?',
          hintAge8: 'Rex means king.',
          hintAge5: 'Think of a king!',
          options: [
            { id: 'a', labelAge8: 'Fast running bird', labelAge5: 'Fast bird', emoji: '🐦' },
            { id: 'b', labelAge8: 'King of the tyrant lizards', labelAge5: 'King of the lizards', emoji: '👑' },
            { id: 'c', labelAge8: 'Friendly plant-eater', labelAge5: 'Friendly plant-eater', emoji: '🌿' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Tyrannosaurus rex means king of the tyrant lizards.',
          explanationAge5: 'Yes! The king! Roar!',
        },
        {
          id: 'dn3-q2',
          cardId: 'dino-velociraptor-size',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Velociraptor was about the size of a turkey and had feathers.',
          promptAge5: 'Fact or Fib: Velociraptor was small like a turkey.',
          correctBool: true,
          explanationAge8: 'Fact! Real Velociraptors were small, feathered, and had a big curved claw on each foot.',
          explanationAge5: 'Fact! Small, with feathers!',
        },
        {
          id: 'dn3-q3',
          cardId: 'dino-sue-museum',
          type: 'multiple-choice',
          promptAge8: 'Where can you visit Sue, the famous T. rex, today?',
          promptAge5: 'Which city has the T. rex named Sue?',
          options: [
            { id: 'a', labelAge8: 'The Field Museum in Chicago', labelAge5: 'Chicago', emoji: '🏛️' },
            { id: 'b', labelAge8: 'The bottom of the ocean', labelAge5: 'The ocean', emoji: '🌊' },
            { id: 'c', labelAge8: 'The Moon', labelAge5: 'The Moon', emoji: '🌕' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Correct! Sue was found in South Dakota in 1990 and now stands in the Field Museum in Chicago.',
          explanationAge5: 'Yes! Sue lives in a big museum in Chicago!',
        },
        {
          id: 'dn3-q4',
          cardId: 'dino-day3-match',
          type: 'match',
          promptAge8: 'Match each tooth clue to what the dinosaur ate!',
          promptAge5: 'Match the teeth to the food!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🔪',
              leftAge8: 'Sharp teeth with tiny bumps',
              leftAge5: 'Sharp teeth',
              rightAge8: 'Meat-eater',
              rightAge5: 'Meat',
            },
            {
              id: 'm2',
              leftEmoji: '🦜',
              leftAge8: 'A beak like a parrot',
              leftAge5: 'A beak',
              rightAge8: 'Snipped tough plants',
              rightAge5: 'Snipped plants',
            },
            {
              id: 'm3',
              leftEmoji: '✏️',
              leftAge8: 'Teeth shaped like thin pegs',
              leftAge5: 'Peg teeth',
              rightAge8: 'Stripped leaves off branches',
              rightAge5: 'Pulled off leaves',
            },
          ],
          explanationAge8: 'T. rex Tracker badge earned! Next, meet a girl who found sea monsters in the cliffs.',
          explanationAge5: 'Roar! You earned your T. rex Tracker badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '👃',
          title: 'A Super Sniffer',
          detailAge8:
            'Scans of T. rex skulls show big parts of its brain were used for smelling. It had a very good sense of smell.',
          detailAge5: 'T. rex had a super nose for sniffing!',
        },
        {
          emoji: '🏃',
          title: 'Not a Super Runner',
          detailAge8:
            'Some scientists think a grown-up T. rex was too heavy to run fast. It may have walked quickly instead, a bit faster than a person can jog.',
          detailAge5: 'Big T. rex was probably not a fast runner!',
        },
        {
          emoji: '🦴',
          title: 'Sue Was Huge',
          detailAge8:
            'Sue the T. rex is about 12 meters (40 feet) long. Her skull alone weighs about 270 kilograms (600 pounds), so the real skull sits in its own case.',
          detailAge5: 'Sue’s head is so heavy that it sits in its own glass box!',
        },
      ],
    },
    // ================= DAY 4: MARY ANNING, FOSSIL HUNTER =================
    {
      id: 'dino-day-4',
      dayNumber: 4,
      title: 'Mary Anning, Fossil Hunter',
      subtitle: 'Windy cliffs, sea monsters, and a girl who would not quit',
      estimatedMinutes: 9,
      badgeEmoji: '🔨',
      badgeName: 'Fossil Finder',
      locationLabel: 'Lyme Regis, England',
      yearLabel: '1799 – 1847',
      slides: [
        {
          id: 'dn4-s1',
          title: 'A Beach Full of Treasures',
          illustrationId: 'dino-anning',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-cliffs',
              x: 22,
              y: 34,
              emoji: '🪨',
              label: 'Crumbly Cliffs',
              detailAge8:
                'The cliffs near Lyme Regis are made of soft rock layers. Storms wash pieces away, and fossils tumble out onto the beach.',
              detailAge5: 'Storms knock rocks off the cliffs, and fossils fall out!',
            },
            {
              id: 'hs-basket',
              x: 61,
              y: 72,
              emoji: '🧺',
              label: 'Mary’s Tools',
              detailAge8:
                'Mary carried a hammer, a basket, and a little dog named Tray. She had to watch the tides and falling rocks.',
              detailAge5: 'Mary took a hammer, a basket, and her dog, Tray!',
            },
          ],
          vocab: {
            term: 'Ichthyosaur',
            pronunciation: 'IK-thee-uh-sor',
            meaningAge8: 'A sea reptile from dinosaur times shaped a bit like a dolphin. Its name means “fish lizard.”',
            meaningAge5: 'A sea animal from long ago that looked like a dolphin!',
          },
          textAge8:
            'Mary Anning was born in 1799 in Lyme Regis, a town by the sea in England. Her family was poor. They hunted for fossils on the beach and sold them to visitors. Mary learned to spot fossils when she was a little girl.',
          textAge5:
            'Mary Anning lived by the sea in England. She looked for fossils on the beach with her family!',
          funFact: 'Tap the crumbly cliffs and Mary’s basket above to explore!',
        },
        {
          id: 'dn4-s2',
          title: 'A Sea Monster in the Rock',
          illustrationId: 'dino-anning',
          cameraFocus: 'left',
          widgetId: 'dino-fossil-steps',
          textAge8:
            'In 1811, Mary’s brother Joseph found a strange skull. About a year later, Mary dug out the rest of the skeleton. It was about 5 meters (17 feet) long! It was an ichthyosaur, a sea reptile. It was one of the first ever found.',
          textAge5:
            'Mary’s brother found a big skull. Then Mary dug out the whole body. It was a sea monster from long ago!',
        },
        {
          id: 'dn4-s3',
          title: 'More Amazing Finds',
          illustrationId: 'dino-anning',
          cameraFocus: 'right',
          textAge8:
            'Mary kept finding new things. In 1823, she found a whole plesiosaur. It had a tiny head, a long neck, and flippers. In 1828, she found a flying reptile called a pterosaur. Scientists all over Europe studied her fossils.',
          textAge5:
            'Mary found a sea animal with a long neck and flippers. She found a flying reptile too!',
        },
        {
          id: 'dn4-s4',
          title: 'Getting Credit at Last',
          illustrationId: 'dino-anning',
          cameraFocus: 'center-zoom',
          textAge8:
            'Back then, women were not allowed to join science clubs. Men often got the credit for Mary’s finds. But many scientists asked her for help because she knew so much. Today, Mary Anning is honored as a great fossil hunter.',
          textAge5:
            'Back then, people did not always thank Mary. Today, everyone knows she was a great fossil hunter!',
        },
      ],
      questions: [
        {
          id: 'dn4-q1',
          cardId: 'dino-anning-home',
          type: 'multiple-choice',
          promptAge8: 'Where did Mary Anning hunt for fossils?',
          promptAge5: 'Where did Mary look for fossils?',
          hintAge8: 'Think of a windy place with crumbly cliffs.',
          hintAge5: 'Waves and sand!',
          options: [
            { id: 'a', labelAge8: 'In a desert in Egypt', labelAge5: 'A desert', emoji: '🏜️' },
            { id: 'b', labelAge8: 'On a beach by cliffs in England', labelAge5: 'A beach', emoji: '🏖️' },
            { id: 'c', labelAge8: 'On top of a snowy mountain', labelAge5: 'A snowy mountain', emoji: '🏔️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Mary searched the beach and cliffs near Lyme Regis, England.',
          explanationAge5: 'Yes! By the sea!',
        },
        {
          id: 'dn4-q2',
          cardId: 'dino-ichthyosaur-sea',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The ichthyosaur Mary dug up was a sea reptile shaped a bit like a dolphin.',
          promptAge5: 'Fact or Fib: Mary’s big find lived in the sea.',
          correctBool: true,
          explanationAge8: 'Fact! Ichthyosaurs swam in the sea. Their name means fish lizard.',
          explanationAge5: 'Fact! It swam like a dolphin!',
        },
        {
          id: 'dn4-q3',
          cardId: 'dino-plesiosaur',
          type: 'multiple-choice',
          promptAge8: 'What did Mary’s 1823 plesiosaur have?',
          promptAge5: 'What did the plesiosaur have?',
          options: [
            { id: 'a', labelAge8: 'Wings and feathers', labelAge5: 'Wings', emoji: '🪶' },
            { id: 'b', labelAge8: 'Three horns', labelAge5: 'Horns', emoji: '🦏' },
            { id: 'c', labelAge8: 'A long neck and flippers', labelAge5: 'Flippers', emoji: '🐢' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! A plesiosaur had a small head, a long neck, and four flippers for swimming.',
          explanationAge5: 'Yes! Flippers for swimming!',
        },
        {
          id: 'dn4-q4',
          cardId: 'dino-day4-order',
          type: 'order',
          promptAge8: 'Put Mary Anning’s finds in order, from first to last!',
          promptAge5: 'Put Mary’s finds in order!',
          hintAge8: 'The fish lizard came first, and the flying reptile came last.',
          hintAge5: 'The dolphin shape came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1812: Ichthyosaur, the fish lizard', labelAge5: 'Fish lizard', emoji: '🐬' },
            { id: 'o2', labelAge8: '1823: Plesiosaur with a long neck', labelAge5: 'Long neck swimmer', emoji: '🐢' },
            { id: 'o3', labelAge8: '1828: Pterosaur, a flying reptile', labelAge5: 'Flying reptile', emoji: '🦅' },
          ],
          explanationAge8: 'Fossil Finder badge earned! Next, find out where the dinosaurs went, and why some never left.',
          explanationAge5: 'Tap tap! You earned your Fossil Finder badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '⚡',
          title: 'Struck by Lightning',
          detailAge8:
            'A famous story says that when Mary was a baby, lightning struck near her at a show. Three women nearby died, but baby Mary lived.',
          detailAge5: 'A story says baby Mary was okay even after lightning struck close by!',
        },
        {
          emoji: '🐚',
          title: 'Sea Shells She Sells',
          detailAge8:
            'Some people say the tongue twister “She sells sea shells by the sea shore” is about Mary. No one knows if that is true, but it is a fun idea!',
          detailAge5: 'Some people think “She sells sea shells” is about Mary!',
        },
        {
          emoji: '💩',
          title: 'Mary and Fossil Poop',
          detailAge8:
            'Mary found odd stones inside ichthyosaur skeletons. When she broke them open, she saw fish bones and scales. They were fossil poop! She helped scientists understand coprolites.',
          detailAge5: 'Mary found fossil poop with fish bones inside!',
        },
      ],
    },
    // ================= DAY 5: WHERE DID THEY GO? =================
    {
      id: 'dino-day-5',
      dayNumber: 5,
      title: 'Where Did They Go?',
      subtitle: 'A giant space rock, and the dinosaurs still flying today',
      estimatedMinutes: 9,
      badgeEmoji: '🐦',
      badgeName: 'Dino Detective',
      locationLabel: 'Mexico and the whole world',
      yearLabel: '66 million years ago – today',
      slides: [
        {
          id: 'dn5-s1',
          title: 'A Rock From Space',
          illustrationId: 'dino-museum',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-skeleton',
              x: 38,
              y: 40,
              emoji: '🦴',
              label: 'A Museum Skeleton',
              detailAge8:
                'Museums put fossil bones together like a giant puzzle. Missing pieces are made from casts so you can see the whole animal.',
              detailAge5: 'Museums put the bones together like a giant puzzle!',
            },
            {
              id: 'hs-bird',
              x: 80,
              y: 22,
              emoji: '🐦',
              label: 'A Living Dinosaur',
              detailAge8:
                'This bird flying by the window is a real dinosaur! Birds come from small, feathered meat-eating dinosaurs.',
              detailAge5: 'Look! That bird is a dinosaur that is alive today!',
            },
          ],
          vocab: {
            term: 'Extinct',
            pronunciation: 'ik-STINKT',
            meaningAge8: 'When a kind of animal or plant has died out completely, with none left alive anywhere.',
            meaningAge5: 'All gone, with none left anywhere.',
          },
          textAge8:
            'About 66 million years ago, a giant rock from space hit Earth. It was about 10 kilometers (6 miles) wide. It crashed near what is now Mexico. Dust and smoke filled the sky and blocked the sun. Plants died, and then many animals died. The big dinosaurs went extinct.',
          textAge5:
            'A giant space rock crashed into Earth. Dust blocked the sun, and the big dinosaurs died out.',
          funFact: 'Tap the skeleton and the bird by the window to explore!',
        },
        {
          id: 'dn5-s2',
          title: 'Birds Are Dinosaurs!',
          illustrationId: 'dino-museum',
          cameraFocus: 'right',
          widgetId: 'dino-bird-clues',
          textAge8:
            'Not all dinosaurs died. One group of small, feathered dinosaurs lived on. They became birds! Birds have hollow bones, feathers, and lay eggs, just like their dinosaur family. So when you see a pigeon, you are looking at a living dinosaur.',
          textAge5:
            'Some small dinosaurs with feathers lived on. They became birds! Birds are dinosaurs today!',
        },
        {
          id: 'dn5-s3',
          title: 'A Clue in Stone',
          illustrationId: 'dino-museum',
          cameraFocus: 'left',
          textAge8:
            'In 1861, workers in Germany found a fossil called Archaeopteryx. It had feathers and wings like a bird. It also had teeth, claws on its wings, and a long bony tail like a dinosaur. It was an early clue that birds came from dinosaurs.',
          textAge5:
            'People found a fossil with feathers, wings, teeth, and a long tail. Part bird and part dinosaur!',
        },
        {
          id: 'dn5-s4',
          title: 'New Finds Every Year',
          illustrationId: 'dino-museum',
          cameraFocus: 'center-zoom',
          textAge8:
            'People are still finding new dinosaurs. Scientists name many new kinds every year. Some are found by kids! Fossil hunters dig in deserts, cliffs, and badlands. Maybe someday you will find a dinosaur and give it a name.',
          textAge5:
            'People still find new dinosaurs every year. Maybe you will find one someday!',
        },
      ],
      questions: [
        {
          id: 'dn5-q1',
          cardId: 'dino-asteroid',
          type: 'multiple-choice',
          promptAge8: 'What hit Earth about 66 million years ago and ended the age of big dinosaurs?',
          promptAge5: 'What crashed into Earth?',
          hintAge8: 'It came from space.',
          hintAge5: 'Look up in the sky!',
          options: [
            { id: 'a', labelAge8: 'A giant rock from space', labelAge5: 'A space rock', emoji: '☄️' },
            { id: 'b', labelAge8: 'A huge rainbow', labelAge5: 'A rainbow', emoji: '🌈' },
            { id: 'c', labelAge8: 'A rocket ship', labelAge5: 'A rocket', emoji: '🚀' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! A space rock about 10 kilometers wide crashed near what is now Mexico.',
          explanationAge5: 'Yes! A giant space rock! Boom!',
        },
        {
          id: 'dn5-q2',
          cardId: 'dino-birds-are-dinos',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Birds are living dinosaurs.',
          promptAge5: 'Fact or Fib: Birds are dinosaurs.',
          correctBool: true,
          explanationAge8: 'Fact! Birds come from small, feathered dinosaurs. They are the dinosaurs that lived on.',
          explanationAge5: 'Fact! Tweet tweet, I am a dinosaur!',
        },
        {
          id: 'dn5-q3',
          cardId: 'dino-archaeopteryx',
          type: 'multiple-choice',
          promptAge8: 'Archaeopteryx had wings and feathers. What dinosaur parts did it ALSO have?',
          promptAge5: 'What did the bird-dinosaur fossil have?',
          options: [
            { id: 'a', labelAge8: 'Three horns and a frill', labelAge5: 'Horns', emoji: '🦏' },
            { id: 'b', labelAge8: 'Teeth, wing claws, and a long bony tail', labelAge5: 'Teeth and a long tail', emoji: '🦷' },
            { id: 'c', labelAge8: 'Fins and gills', labelAge5: 'Fins', emoji: '🐟' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! It was part bird and part dinosaur. That was a big clue.',
          explanationAge5: 'Yes! Teeth and a long tail!',
        },
        {
          id: 'dn5-q4',
          cardId: 'dino-day5-match',
          type: 'match',
          promptAge8: 'Match each dinosaur word to its meaning!',
          promptAge5: 'Match each dinosaur word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🚫',
              leftAge8: 'Extinct',
              leftAge5: 'Extinct',
              rightAge8: 'Died out, with none left alive',
              rightAge5: 'All gone',
            },
            {
              id: 'm2',
              leftEmoji: '🦴',
              leftAge8: 'Fossil',
              leftAge5: 'Fossil',
              rightAge8: 'A trace of old life kept in rock',
              rightAge5: 'Bone turned to rock',
            },
            {
              id: 'm3',
              leftEmoji: '🔍',
              leftAge8: 'Paleontologist',
              leftAge5: 'Paleontologist',
              rightAge8: 'A scientist who studies fossils',
              rightAge5: 'Bone detective',
            },
          ],
          explanationAge8: 'Dino Detective badge earned! You traveled from the first dinosaurs to the birds outside your window.',
          explanationAge5: 'You did it! You earned your Dino Detective badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🕳️',
          title: 'A Hidden Crater',
          detailAge8:
            'The crater from the space rock is buried near the town of Chicxulub in Mexico. It is about 180 kilometers (110 miles) wide!',
          detailAge5: 'The space rock left a giant hole in Mexico. Now it is buried!',
        },
        {
          emoji: '🐔',
          title: 'Chicken Cousins',
          detailAge8:
            'Scientists have found that T. rex bone protein looks a lot like chicken protein. Chickens are distant cousins of T. rex!',
          detailAge5: 'A chicken is a far-away cousin of T. rex. Cluck!',
        },
        {
          emoji: '🥚',
          title: 'The First Nests',
          detailAge8:
            'In 1923, explorer Roy Chapman Andrews and his team found nests of dinosaur eggs in the Gobi Desert in Mongolia. They were among the first dinosaur eggs known to science.',
          detailAge5: 'Explorers found nests of dinosaur eggs in a big desert!',
        },
      ],
    },
  ],
};
