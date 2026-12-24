import type { HistorySegment } from '../../types/history';

export const civilWarSegment: HistorySegment = {
  id: 'civil-war',
  title: 'The American Civil War',
  era: '1861 – 1865',
  yearsAgoLabel: 'About 160 years ago',
  regionLabel: 'Fort Sumter • Washington, D.C. • Gettysburg • Appomattox • Galveston',
  subtitle: 'A Divided Country, Life in Camp, the Fight for Freedom, Lincoln’s Words, and Coming Back Together',
  emoji: '🕊️',
  themeColor: '#475569',
  accentColor: '#2563eb',
  gradient: 'linear-gradient(135deg, #1e293b 0%, #475569 50%, #93c5fd 100%)',
  heroIllustrationId: 'cw-gettysburg',
  descriptionAge8:
    'Learn why the United States split in two, mostly over slavery. Visit a soldier’s camp, meet the brave Black soldiers who fought for freedom, hear President Lincoln’s famous speech at Gettysburg, and see how the war ended and slavery came to an end.',
  descriptionAge5:
    'A long time ago, the North and the South had a big fight called the Civil War. When it ended, slavery ended too, and the country came back together.',
  missions: [
    // ================= DAY 1: A COUNTRY DIVIDED =================
    {
      id: 'cw-day-1',
      dayNumber: 1,
      title: 'A Country Divided',
      subtitle: 'North and South, slavery, and a new president named Lincoln',
      estimatedMinutes: 9,
      badgeEmoji: '🗺️',
      badgeName: 'History Thinker',
      locationLabel: 'The United States',
      yearLabel: '1860 – 1861',
      slides: [
        {
          id: 'cw1-s1',
          title: 'Two Different Ways of Life',
          illustrationId: 'cw-divided',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-factory',
              x: 20,
              y: 40,
              emoji: '🏭',
              label: 'Northern Factories',
              detailAge8:
                'The North had many cities, factories, and railroads. Slavery was against the law in the Northern states.',
              detailAge5: 'The North had lots of factories and trains.',
            },
            {
              id: 'hs-fields',
              x: 76,
              y: 66,
              emoji: '🌱',
              label: 'Southern Fields',
              detailAge8:
                'The South had huge farms called plantations that grew cotton and tobacco. Enslaved people were forced to do the work.',
              detailAge5: 'The South had big farms with cotton.',
            },
          ],
          textAge8:
            'About 160 years ago, the United States was split by a big problem. In the South, about four million Black people were enslaved. They were forced to work on farms and were not paid. In the North, slavery was against the law. Many people in the North wanted slavery to stop spreading.',
          textAge5:
            'Long ago, the North and the South did not agree. In the South, many Black people were not free. That was very wrong.',
          funFact: 'Tap the factories and the fields above to explore!',
        },
        {
          id: 'cw1-s2',
          title: 'Why Slavery Was Wrong',
          illustrationId: 'cw-divided',
          cameraFocus: 'left',
          vocab: {
            term: 'Slavery',
            pronunciation: 'SLAY-vuh-ree',
            meaningAge8: 'When people are owned by other people and forced to work without pay or freedom.',
            meaningAge5: 'When people are not free and are forced to work.',
          },
          textAge8:
            'Enslaved people could be bought and sold like things. Families were split up. Many were not allowed to learn to read. Brave people like Frederick Douglass and Harriet Tubman fought to end slavery. They were called abolitionists.',
          textAge5:
            'Enslaved people could not go to school or choose where to live. Brave people worked hard to end slavery.',
        },
        {
          id: 'cw1-s3',
          title: 'President Lincoln',
          illustrationId: 'cw-divided',
          cameraFocus: 'right',
          widgetId: 'cw-north-south',
          textAge8:
            'In 1860, Abraham Lincoln won the vote for president. He did not want slavery to spread to new places. Leaders in many Southern states feared he would end it. So 11 states said they were leaving the country. They made their own country, called the Confederacy.',
          textAge5:
            'Abraham Lincoln became president. Some Southern states were upset, so they left the country and made their own.',
          funFact: 'Abraham Lincoln was 6 feet 4 inches tall, the tallest U.S. president ever!',
        },
        {
          id: 'cw1-s4',
          title: 'The War Begins',
          illustrationId: 'cw-divided',
          cameraFocus: 'center-zoom',
          vocab: {
            term: 'Civil War',
            pronunciation: 'SIV-ul WOR',
            meaningAge8: 'A war between groups of people inside the same country.',
            meaningAge5: 'A fight inside one country.',
          },
          textAge8:
            'Lincoln said the country must stay together. On April 12, 1861, Southern soldiers fired at a fort in South Carolina called Fort Sumter. The Civil War had begun. The North was called the Union. The South was called the Confederacy.',
          textAge5:
            'In 1861, the fighting began. The North was called the Union. The South was called the Confederacy.',
        },
      ],
      questions: [
        {
          id: 'cw1-q1',
          cardId: 'cw-main-cause',
          type: 'multiple-choice',
          promptAge8: 'What was the biggest problem that split the country?',
          promptAge5: 'What did the North and South disagree about?',
          hintAge8: 'Millions of people were not free.',
          hintAge5: 'Some people were not free.',
          options: [
            { id: 'a', labelAge8: 'Slavery', labelAge5: 'Slavery', emoji: '⛓️' },
            { id: 'b', labelAge8: 'Which sport was best', labelAge5: 'Sports', emoji: '⚾' },
            { id: 'c', labelAge8: 'The weather', labelAge5: 'The weather', emoji: '🌦️' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Slavery was the main reason the country split apart.',
          explanationAge5: 'Yes! Slavery.',
        },
        {
          id: 'cw1-q2',
          cardId: 'cw-lincoln-president',
          type: 'multiple-choice',
          promptAge8: 'Who was president during the Civil War?',
          promptAge5: 'Who was the president?',
          options: [
            { id: 'a', labelAge8: 'George Washington', labelAge5: 'George Washington', emoji: '🎖️' },
            { id: 'b', labelAge8: 'Abraham Lincoln', labelAge5: 'Abraham Lincoln', emoji: '🎩' },
            { id: 'c', labelAge8: 'Thomas Jefferson', labelAge5: 'Thomas Jefferson', emoji: '🪶' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Abraham Lincoln was elected in 1860 and led the Union through the war.',
          explanationAge5: 'Yes! Abraham Lincoln!',
        },
        {
          id: 'cw1-q3',
          cardId: 'cw-fort-sumter',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The Civil War began at Fort Sumter in South Carolina.',
          promptAge5: 'Fact or Fib: The war started at a fort.',
          correctBool: true,
          explanationAge8: 'Fact! It began there on April 12, 1861.',
          explanationAge5: 'Fact! It started at Fort Sumter.',
        },
        {
          id: 'cw1-q4',
          cardId: 'cw-day1-match',
          type: 'match',
          promptAge8: 'Match each word to what it means!',
          promptAge5: 'Match each word!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🔵',
              leftAge8: 'The Union',
              leftAge5: 'The Union',
              rightAge8: 'The Northern side',
              rightAge5: 'The North',
            },
            {
              id: 'm2',
              leftEmoji: '⚪',
              leftAge8: 'The Confederacy',
              leftAge5: 'The Confederacy',
              rightAge8: 'The Southern states that left',
              rightAge5: 'The South',
            },
            {
              id: 'm3',
              leftEmoji: '✊',
              leftAge8: 'Abolitionist',
              leftAge5: 'Abolitionist',
              rightAge8: 'A person who worked to end slavery',
              rightAge5: 'Someone who fought to end slavery',
            },
          ],
          explanationAge8: 'History Thinker badge earned! Next, visit a soldier’s camp.',
          explanationAge5: 'Great thinking! You earned your History Thinker badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🎩',
          title: 'Lincoln’s Hat',
          detailAge8:
            'Lincoln often wore a tall black stovepipe hat. He sometimes tucked letters and notes inside it.',
          detailAge5: 'Lincoln kept notes inside his tall hat!',
        },
        {
          emoji: '📚',
          title: 'Learning to Read',
          detailAge8:
            'Frederick Douglass escaped slavery and became a famous writer and speaker. He learned to read in secret when he was a boy.',
          detailAge5: 'Frederick Douglass learned to read in secret and became a famous writer!',
        },
        {
          emoji: '🪵',
          title: 'A Log Cabin Start',
          detailAge8:
            'Lincoln was born in a one-room log cabin in Kentucky. He went to school for only about one year in all, but he loved to read.',
          detailAge5: 'Lincoln grew up in a small log cabin and loved books!',
        },
      ],
    },

    // ================= DAY 2: LIFE IN CAMP =================
    {
      id: 'cw-day-2',
      dayNumber: 2,
      title: 'Life as a Soldier',
      subtitle: 'Blue and gray uniforms, camp life, letters home, and a brave nurse',
      estimatedMinutes: 9,
      badgeEmoji: '⛺',
      badgeName: 'Camp Helper',
      locationLabel: 'Army camps in Virginia and beyond',
      yearLabel: '1861 – 1865',
      slides: [
        {
          id: 'cw2-s1',
          title: 'Blue and Gray',
          illustrationId: 'cw-camp',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-tent',
              x: 28,
              y: 58,
              emoji: '⛺',
              label: 'Camp Tents',
              detailAge8:
                'Soldiers slept in rows of canvas tents. In winter, some built little log huts with chimneys.',
              detailAge5: 'Soldiers slept in tents!',
            },
            {
              id: 'hs-fire',
              x: 61,
              y: 84,
              emoji: '🔥',
              label: 'Campfire',
              detailAge8:
                'Soldiers cooked over campfires, told stories, and sang songs to pass the time.',
              detailAge5: 'They cooked and sang by the fire.',
            },
          ],
          textAge8:
            'Union soldiers mostly wore blue. Confederate soldiers often wore gray or brown. Many soldiers were farmers who had never been far from home. Some were only teens. They spent much more time in camp than in battle.',
          textAge5:
            'Soldiers from the North wore blue. Soldiers from the South wore gray. They spent lots of time in camp.',
          funFact: 'Tap the tents and the campfire above to explore!',
        },
        {
          id: 'cw2-s2',
          title: 'A Day in Camp',
          illustrationId: 'cw-camp',
          cameraFocus: 'left',
          widgetId: 'cw-soldier-gear',
          textAge8:
            'A drum woke the soldiers up early. They marched, drilled, cleaned their gear, and stood guard. Food was often a hard cracker called hardtack, with salty meat and coffee. Hardtack was so hard that soldiers dunked it in coffee to soften it.',
          textAge5:
            'A drum woke everyone up. Soldiers marched and cleaned. They ate a very hard cracker called hardtack!',
        },
        {
          id: 'cw2-s3',
          title: 'Letters From Home',
          illustrationId: 'cw-camp',
          cameraFocus: 'right',
          textAge8:
            'Soldiers missed their families very much. They wrote lots of letters home by candlelight. Getting a letter from home was the best part of the week. Many letters still exist today. They help us learn what life was really like.',
          textAge5:
            'Soldiers missed their families. They wrote letters home. Getting a letter made them so happy!',
          funFact: 'Young drummer boys helped give orders by playing different drum beats.',
        },
        {
          id: 'cw2-s4',
          title: 'The Angel of the Battlefield',
          illustrationId: 'cw-camp',
          cameraFocus: 'center-zoom',
          vocab: {
            term: 'Nurse',
            pronunciation: 'NURSS',
            meaningAge8: 'A person who takes care of sick and hurt people.',
            meaningAge5: 'Someone who helps hurt people feel better.',
          },
          textAge8:
            'Many soldiers got sick or hurt. A nurse named Clara Barton brought food, bandages, and medicine right to the battles. Soldiers called her the Angel of the Battlefield. Thousands of women were nurses in the war. Later, Clara Barton started the American Red Cross.',
          textAge5:
            'Clara Barton was a brave nurse. She helped hurt soldiers. Later she started the Red Cross.',
        },
      ],
      questions: [
        {
          id: 'cw2-q1',
          cardId: 'cw-blue-gray',
          type: 'multiple-choice',
          promptAge8: 'What color did Union soldiers usually wear?',
          promptAge5: 'What color did Northern soldiers wear?',
          options: [
            { id: 'a', labelAge8: 'Blue', labelAge5: 'Blue', emoji: '🔵' },
            { id: 'b', labelAge8: 'Green', labelAge5: 'Green', emoji: '🟢' },
            { id: 'c', labelAge8: 'Orange', labelAge5: 'Orange', emoji: '🟠' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Union soldiers wore blue. Confederate soldiers often wore gray or brown.',
          explanationAge5: 'Yes! Blue!',
        },
        {
          id: 'cw2-q2',
          cardId: 'cw-hardtack',
          type: 'multiple-choice',
          promptAge8: 'What was hardtack?',
          promptAge5: 'What was hardtack?',
          hintAge8: 'Soldiers dunked it in coffee.',
          hintAge5: 'You could eat it, but it was very hard!',
          options: [
            { id: 'a', labelAge8: 'A kind of boot', labelAge5: 'A boot', emoji: '🥾' },
            { id: 'b', labelAge8: 'A very hard cracker', labelAge5: 'A hard cracker', emoji: '🍘' },
            { id: 'c', labelAge8: 'A horse saddle', labelAge5: 'A saddle', emoji: '🐎' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Hardtack was a very hard cracker made of flour and water.',
          explanationAge5: 'Yes! A super hard cracker!',
        },
        {
          id: 'cw2-q3',
          cardId: 'cw-clara-barton',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Clara Barton cared for hurt soldiers and later started the American Red Cross.',
          promptAge5: 'Fact or Fib: Clara Barton helped hurt soldiers.',
          correctBool: true,
          explanationAge8: 'Fact! Soldiers called her the Angel of the Battlefield.',
          explanationAge5: 'Fact! She was a brave nurse.',
        },
        {
          id: 'cw2-q4',
          cardId: 'cw-day2-match',
          type: 'match',
          promptAge8: 'Match each camp thing to what it was for!',
          promptAge5: 'Match each one!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🥁',
              leftAge8: 'Drum',
              leftAge5: 'Drum',
              rightAge8: 'Woke soldiers and gave orders',
              rightAge5: 'Woke everyone up',
            },
            {
              id: 'm2',
              leftEmoji: '✉️',
              leftAge8: 'Letters',
              leftAge5: 'Letters',
              rightAge8: 'Kept soldiers in touch with home',
              rightAge5: 'Talking to family',
            },
            {
              id: 'm3',
              leftEmoji: '🩹',
              leftAge8: 'Bandages',
              leftAge5: 'Bandages',
              rightAge8: 'Helped nurses care for the hurt',
              rightAge5: 'Helped hurt people',
            },
          ],
          explanationAge8: 'Camp Helper badge earned! Next, learn about the fight for freedom.',
          explanationAge5: 'Nice work! You earned your Camp Helper badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📸',
          title: 'First War Photos',
          detailAge8:
            'The Civil War was one of the first wars to be photographed. Photographers like Mathew Brady carried big cameras in wagons to the camps.',
          detailAge5: 'People took real photos of the Civil War!',
        },
        {
          emoji: '🎵',
          title: 'Camp Music',
          detailAge8:
            'Soldiers loved music. Bands played at camp, and soldiers sang songs to feel less homesick.',
          detailAge5: 'Soldiers sang songs to feel happy!',
        },
        {
          emoji: '🐕',
          title: 'Camp Pets',
          detailAge8:
            'Some army groups kept pets like dogs, cats, and even an eagle. A dog named Sallie stayed with soldiers from Pennsylvania all through the war.',
          detailAge5: 'Some soldiers had pet dogs in camp!',
        },
      ],
    },

    // ================= DAY 3: FIGHTING FOR FREEDOM =================
    {
      id: 'cw-day-3',
      dayNumber: 3,
      title: 'Fighting for Freedom',
      subtitle: 'The Emancipation Proclamation and brave Black soldiers',
      estimatedMinutes: 9,
      badgeEmoji: '✊',
      badgeName: 'Freedom Fighter',
      locationLabel: 'Washington, D.C., and the South',
      yearLabel: '1862 – 1865',
      slides: [
        {
          id: 'cw3-s1',
          title: 'Escaping to Freedom',
          illustrationId: 'cw-freedom',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-flag',
              x: 71,
              y: 30,
              emoji: '🇺🇸',
              label: 'The Union Flag',
              detailAge8:
                'Many enslaved people escaped to Union army camps, hoping to be safe and free.',
              detailAge5: 'People ran to the Union camps to be free.',
            },
            {
              id: 'hs-road',
              x: 30,
              y: 72,
              emoji: '🛤️',
              label: 'The Road North',
              detailAge8:
                'Whole families walked many miles, often at night, to reach the Union lines.',
              detailAge5: 'Families walked a long way to be free!',
            },
          ],
          textAge8:
            'During the war, many enslaved people did not wait to be freed. They ran to Union army camps. In 1862, a brave man named Robert Smalls took over a Southern steamboat. He sailed his family and friends right past the forts to freedom!',
          textAge5:
            'Many enslaved people ran away to be free. A brave man named Robert Smalls even sailed a boat to freedom!',
          funFact: 'Tap the flag and the road above to explore!',
        },
        {
          id: 'cw3-s2',
          title: 'The Emancipation Proclamation',
          illustrationId: 'cw-freedom',
          cameraFocus: 'left',
          vocab: {
            term: 'Emancipation',
            pronunciation: 'ee-man-sih-PAY-shun',
            meaningAge8: 'Setting people free.',
            meaningAge5: 'Setting people free.',
          },
          textAge8:
            'On January 1, 1863, Lincoln signed the Emancipation Proclamation. It said that enslaved people in the Southern states at war were free. It could not free them all right away. But now the war was a fight to end slavery. Black men could join the Union army too.',
          textAge5:
            'President Lincoln signed a paper that said enslaved people in the South were free. It was a big step!',
        },
        {
          id: 'cw3-s3',
          title: 'Brave Black Soldiers',
          illustrationId: 'cw-freedom',
          cameraFocus: 'right',
          widgetId: 'cw-road-to-freedom',
          textAge8:
            'About 179,000 Black men joined the Union army. About 19,000 more served in the navy. Many had just escaped slavery. At first they got less pay than white soldiers, but they fought bravely. Sixteen Black soldiers won the Medal of Honor, the top award for bravery.',
          textAge5:
            'Lots of Black men joined the Union army to fight for freedom. They were very brave.',
        },
        {
          id: 'cw3-s4',
          title: 'The 54th Massachusetts',
          illustrationId: 'cw-freedom',
          cameraFocus: 'center-zoom',
          textAge8:
            'One famous group was the 54th Massachusetts. Two of Frederick Douglass’s sons joined it. In 1863, they charged up to a fort called Fort Wagner. Sergeant William Carney saved the flag even though he was hurt. Their courage helped convince more people that Black soldiers should fight.',
          textAge5:
            'A group of Black soldiers called the 54th was very brave. One soldier, William Carney, kept the flag safe!',
          funFact: 'The 54th Massachusetts has a big bronze memorial across from the State House in Boston.',
        },
      ],
      questions: [
        {
          id: 'cw3-q1',
          cardId: 'cw-emancipation',
          type: 'multiple-choice',
          promptAge8: 'What did the Emancipation Proclamation do?',
          promptAge5: 'What did Lincoln’s paper say?',
          hintAge8: 'Emancipation means setting people free.',
          hintAge5: 'It is about being free.',
          options: [
            { id: 'a', labelAge8: 'Made a new holiday for candy', labelAge5: 'A candy holiday', emoji: '🍬' },
            { id: 'b', labelAge8: 'Said enslaved people in Confederate states were free', labelAge5: 'People in the South were free', emoji: '🕊️' },
            { id: 'c', labelAge8: 'Ended all wars forever', labelAge5: 'No more wars', emoji: '🏳️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! Lincoln signed it on January 1, 1863. It turned the war into a fight to end slavery.',
          explanationAge5: 'Yes! It said people should be free!',
        },
        {
          id: 'cw3-q2',
          cardId: 'cw-black-soldiers',
          type: 'true-false',
          promptAge8: 'Fact or Fib: About 179,000 Black men served in the Union army.',
          promptAge5: 'Fact or Fib: Many Black soldiers fought for the Union.',
          correctBool: true,
          explanationAge8: 'Fact! About 179,000 served in the army and about 19,000 more in the navy.',
          explanationAge5: 'Fact! Lots of brave Black soldiers fought.',
        },
        {
          id: 'cw3-q3',
          cardId: 'cw-robert-smalls',
          type: 'multiple-choice',
          promptAge8: 'How did Robert Smalls escape to freedom?',
          promptAge5: 'How did Robert Smalls get free?',
          options: [
            { id: 'a', labelAge8: 'He flew in a hot air balloon', labelAge5: 'In a balloon', emoji: '🎈' },
            { id: 'b', labelAge8: 'He rode a train', labelAge5: 'On a train', emoji: '🚂' },
            { id: 'c', labelAge8: 'He sailed a Confederate steamboat', labelAge5: 'On a boat', emoji: '🚢' },
          ],
          correctOptionId: 'c',
          explanationAge8: 'Correct! In 1862, he steered a Confederate steamboat past the forts with his family on board.',
          explanationAge5: 'Yes! On a boat!',
        },
        {
          id: 'cw3-q4',
          cardId: 'cw-day3-match',
          type: 'match',
          promptAge8: 'Match each hero to what they did!',
          promptAge5: 'Match each hero!',
          matchPairs: [
            {
              id: 'm1',
              leftEmoji: '🚢',
              leftAge8: 'Robert Smalls',
              leftAge5: 'Robert Smalls',
              rightAge8: 'Sailed a steamboat to freedom',
              rightAge5: 'Sailed to freedom',
            },
            {
              id: 'm2',
              leftEmoji: '🚩',
              leftAge8: 'William Carney',
              leftAge5: 'William Carney',
              rightAge8: 'Saved the flag at Fort Wagner',
              rightAge5: 'Saved the flag',
            },
            {
              id: 'm3',
              leftEmoji: '📖',
              leftAge8: 'Frederick Douglass',
              leftAge5: 'Frederick Douglass',
              rightAge8: 'A famous speaker against slavery',
              rightAge5: 'A famous speaker',
            },
          ],
          explanationAge8: 'Freedom Fighter badge earned! Next, hear Lincoln’s famous speech at Gettysburg.',
          explanationAge5: 'Amazing! You earned your Freedom Fighter badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏛️',
          title: 'Smalls in Congress',
          detailAge8:
            'After the war, Robert Smalls was elected to the U.S. Congress from South Carolina. He served for five terms.',
          detailAge5: 'Robert Smalls later became a lawmaker!',
        },
        {
          emoji: '💵',
          title: 'Equal Pay',
          detailAge8:
            'Black soldiers were first paid less than white soldiers. Some refused any pay until it was fair. In 1864, Congress agreed to equal pay.',
          detailAge5: 'Black soldiers asked for fair pay, and they got it!',
        },
        {
          emoji: '🏅',
          title: 'Medal of Honor',
          detailAge8:
            'The Medal of Honor is the highest award for bravery in the U.S. military. William Carney was the first Black American whose brave act earned it.',
          detailAge5: 'William Carney won a very special medal!',
        },
      ],
    },

    // ================= DAY 4: GETTYSBURG =================
    {
      id: 'cw-day-4',
      dayNumber: 4,
      title: 'Gettysburg and Lincoln’s Words',
      subtitle: 'A huge battle and a short speech that people still remember',
      estimatedMinutes: 9,
      badgeEmoji: '🎙️',
      badgeName: 'Speech Listener',
      locationLabel: 'Gettysburg, Pennsylvania',
      yearLabel: 'July 1 – 3 and November 19, 1863',
      slides: [
        {
          id: 'cw4-s1',
          title: 'A Big Battle in Pennsylvania',
          illustrationId: 'cw-gettysburg',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-hills',
              x: 70,
              y: 44,
              emoji: '⛰️',
              label: 'Rolling Hills',
              detailAge8:
                'The battle was fought over farm fields, rocky hills, and small woods around the town.',
              detailAge5: 'The battle was in fields and hills.',
            },
            {
              id: 'hs-town',
              x: 22,
              y: 56,
              emoji: '🏡',
              label: 'The Town',
              detailAge8:
                'Gettysburg was a small farm town. After the battle, the people there helped care for thousands of hurt soldiers.',
              detailAge5: 'The people of the town helped hurt soldiers.',
            },
          ],
          textAge8:
            'In the summer of 1863, the Southern army marched north into Pennsylvania. The two armies met near a small town called Gettysburg. They fought for three days, from July 1 to July 3. It was the biggest battle of the war. In the end, the Union army won.',
          textAge5:
            'Two big armies met near a town called Gettysburg. They fought for three days. The Union won.',
          funFact: 'Tap the hills and the town above to explore!',
        },
        {
          id: 'cw4-s2',
          title: 'A Turning Point',
          illustrationId: 'cw-gettysburg',
          cameraFocus: 'left',
          widgetId: 'cw-gettysburg-days',
          vocab: {
            term: 'Turning Point',
            pronunciation: 'TUR-ning POYNT',
            meaningAge8: 'A moment when things start to change in a big way.',
            meaningAge5: 'When things start to change.',
          },
          textAge8:
            'Many soldiers on both sides were hurt or killed at Gettysburg. It was a very sad time. After this battle, the Southern army never marched that far north again. Many people call Gettysburg the turning point of the war. The Union began to win more.',
          textAge5:
            'It was a sad battle. Many soldiers were hurt. After it, the Union started winning more.',
        },
        {
          id: 'cw4-s3',
          title: 'A Short, Famous Speech',
          illustrationId: 'cw-gettysburg',
          cameraFocus: 'right',
          textAge8:
            'In November 1863, a cemetery was made to honor the soldiers who died. On November 19, Lincoln came to speak. Another man talked for two hours first. Then Lincoln spoke for only about two minutes. His speech had just 272 words!',
          textAge5:
            'Later, President Lincoln gave a speech at Gettysburg. It was super short, only about two minutes!',
          funFact: 'Lincoln’s whole speech had fewer words than this story has in all of today’s slides!',
        },
        {
          id: 'cw4-s4',
          title: 'A New Birth of Freedom',
          illustrationId: 'cw-gettysburg',
          cameraFocus: 'center-zoom',
          textAge8:
            'The speech is called the Gettysburg Address. It starts, “Four score and seven years ago.” A score is 20, so that means 87 years. Lincoln said the country must have “a new birth of freedom.” He said government should be “of the people, by the people, for the people.”',
          textAge5:
            'Lincoln said the country should be free and fair for everyone. People still read his speech today.',
        },
      ],
      questions: [
        {
          id: 'cw4-q1',
          cardId: 'cw-gettysburg-days',
          type: 'multiple-choice',
          promptAge8: 'How many days did the Battle of Gettysburg last?',
          promptAge5: 'How many days was the battle?',
          options: [
            { id: 'a', labelAge8: 'One day', labelAge5: 'One', emoji: '1️⃣' },
            { id: 'b', labelAge8: 'Three days', labelAge5: 'Three', emoji: '3️⃣' },
            { id: 'c', labelAge8: 'Ten days', labelAge5: 'Ten', emoji: '🔟' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Right! It lasted three days, from July 1 to July 3, 1863.',
          explanationAge5: 'Yes! Three days.',
        },
        {
          id: 'cw4-q2',
          cardId: 'cw-short-speech',
          type: 'true-false',
          promptAge8: 'Fact or Fib: Lincoln’s Gettysburg Address lasted about two hours.',
          promptAge5: 'Fact or Fib: Lincoln’s speech was very, very long.',
          correctBool: false,
          explanationAge8: 'Fib! It lasted only about two minutes and had 272 words. The speaker before him talked for two hours.',
          explanationAge5: 'Fib! It was super short.',
        },
        {
          id: 'cw4-q3',
          cardId: 'cw-four-score',
          type: 'multiple-choice',
          promptAge8: 'In “Four score and seven years ago,” how many years is that?',
          promptAge5: 'How did Lincoln’s speech start?',
          hintAge8: 'A score is 20. Four twenties plus seven.',
          hintAge5: 'It starts with “Four score”!',
          options: [
            { id: 'a', labelAge8: '47 years', labelAge5: '“Once upon a time”', emoji: '📕' },
            { id: 'b', labelAge8: '87 years', labelAge5: '“Four score and seven years ago”', emoji: '🎙️' },
            { id: 'c', labelAge8: '11 years', labelAge5: '“Hello, everybody”', emoji: '👋' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! Four twenties is 80, plus 7 is 87. That counts back to 1776, the year of the Declaration of Independence.',
          explanationAge5: 'Yes! “Four score and seven years ago.”',
        },
        {
          id: 'cw4-q4',
          cardId: 'cw-gettysburg-order',
          type: 'order',
          promptAge8: 'Put these events in order!',
          promptAge5: 'Put these in order!',
          hintAge8: 'The battle came first, and then the speech.',
          hintAge5: 'The armies came first!',
          orderItems: [
            { id: 'o1', labelAge8: 'The armies meet at Gettysburg', labelAge5: 'The armies meet', emoji: '⚔️' },
            { id: 'o2', labelAge8: 'Three days of fighting end', labelAge5: 'The battle ends', emoji: '🏳️' },
            { id: 'o3', labelAge8: 'A cemetery is made for the soldiers', labelAge5: 'A cemetery is made', emoji: '🪦' },
            { id: 'o4', labelAge8: 'Lincoln gives the Gettysburg Address', labelAge5: 'Lincoln gives a speech', emoji: '🎙️' },
          ],
          explanationAge8: 'Speech Listener badge earned! Next, see how the war ended.',
          explanationAge5: 'Well done! You earned your Speech Listener badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '📝',
          title: 'Five Copies',
          detailAge8:
            'Lincoln wrote out his speech by hand five times. One copy is kept in the White House, and another is at the Library of Congress.',
          detailAge5: 'Lincoln wrote his speech by hand five times!',
        },
        {
          emoji: '🏞️',
          title: 'A Park Today',
          detailAge8:
            'The battlefield is now Gettysburg National Military Park. Visitors can walk the fields and see more than 1,300 monuments.',
          detailAge5: 'You can visit the battlefield today!',
        },
        {
          emoji: '👏',
          title: 'Quiet Clapping',
          detailAge8:
            'The speech was so short that some people in the crowd were surprised when it ended. Later, it became one of the most famous speeches in history.',
          detailAge5: 'The speech ended so fast that people were surprised!',
        },
      ],
    },

    // ================= DAY 5: THE WAR ENDS =================
    {
      id: 'cw-day-5',
      dayNumber: 5,
      title: 'The War Ends',
      subtitle: 'Appomattox, sad news, Juneteenth, and the end of slavery',
      estimatedMinutes: 10,
      badgeEmoji: '🕊️',
      badgeName: 'Peace Builder',
      locationLabel: 'Appomattox Court House, Virginia, and Galveston, Texas',
      yearLabel: '1865',
      slides: [
        {
          id: 'cw5-s1',
          title: 'Meeting at Appomattox',
          illustrationId: 'cw-appomattox',
          cameraFocus: 'wide',
          hotspots: [
            {
              id: 'hs-house',
              x: 50,
              y: 40,
              emoji: '🏠',
              label: 'The McLean House',
              detailAge8:
                'The two generals met in the parlor of a brick house owned by a man named Wilmer McLean.',
              detailAge5: 'The generals met in a brick house.',
            },
            {
              id: 'hs-horses',
              x: 17,
              y: 80,
              emoji: '🐴',
              label: 'Horses',
              detailAge8:
                'Grant let Confederate soldiers keep their horses so they could plant crops at home that spring.',
              detailAge5: 'Soldiers got to keep their horses to help on their farms.',
            },
          ],
          textAge8:
            'By 1865, the Southern army was tired, hungry, and much smaller. On April 9, General Robert E. Lee met Union General Ulysses S. Grant. They met in a house in a Virginia village called Appomattox Court House. Lee agreed to give up. Soon the rest of the fighting stopped too.',
          textAge5:
            'In 1865, the two top generals met in a house. The Southern general agreed to stop fighting.',
          funFact: 'Tap the house and the horses above to explore!',
        },
        {
          id: 'cw5-s2',
          title: 'Kind Terms',
          illustrationId: 'cw-appomattox',
          cameraFocus: 'left',
          vocab: {
            term: 'Surrender',
            pronunciation: 'suh-REN-der',
            meaningAge8: 'To agree to stop fighting and give up.',
            meaningAge5: 'To give up and stop fighting.',
          },
          textAge8:
            'Grant was kind to the Confederate soldiers. He let them go home. He let them keep their horses for spring planting. He even sent food to the hungry soldiers. Lincoln wanted the country to heal and come back together.',
          textAge5:
            'General Grant was kind. He let the soldiers go home and gave them food.',
        },
        {
          id: 'cw5-s3',
          title: 'A Sad Day',
          illustrationId: 'cw-appomattox',
          cameraFocus: 'right',
          textAge8:
            'Just five days later, on April 14, 1865, President Lincoln was shot at a theater in Washington. He died the next morning. People all over the country were shocked and very sad. Millions came to see the train that took him home to Illinois.',
          textAge5:
            'A few days later, President Lincoln died. People all over the country were very sad.',
        },
        {
          id: 'cw5-s4',
          title: 'Juneteenth and Freedom',
          illustrationId: 'cw-appomattox',
          cameraFocus: 'center-zoom',
          simId: 'cw-country-map',
          widgetId: 'cw-war-timeline',
          textAge8:
            'News moved slowly back then. On June 19, 1865, Union soldiers came to Galveston, Texas. They told the people there that all enslaved people were free. That day is called Juneteenth. In December 1865, a new law called the 13th Amendment ended slavery in the whole country for good.',
          textAge5:
            'On June 19, 1865, people in Texas heard they were free! We call it Juneteenth. Soon slavery ended everywhere in America.',
          funFact: 'Juneteenth became a national holiday in 2021.',
        },
      ],
      questions: [
        {
          id: 'cw5-q1',
          cardId: 'cw-appomattox',
          type: 'multiple-choice',
          promptAge8: 'Which two generals met at Appomattox to end the fighting?',
          promptAge5: 'Who met in the house?',
          options: [
            { id: 'a', labelAge8: 'Robert E. Lee and Ulysses S. Grant', labelAge5: 'General Lee and General Grant', emoji: '🤝' },
            { id: 'b', labelAge8: 'George Washington and King George', labelAge5: 'Washington and a king', emoji: '👑' },
            { id: 'c', labelAge8: 'Paul Revere and Clara Barton', labelAge5: 'Paul and Clara', emoji: '🐎' },
          ],
          correctOptionId: 'a',
          explanationAge8: 'Right! Lee surrendered to Grant on April 9, 1865.',
          explanationAge5: 'Yes! Lee and Grant!',
        },
        {
          id: 'cw5-q2',
          cardId: 'cw-juneteenth',
          type: 'multiple-choice',
          promptAge8: 'What does Juneteenth remember?',
          promptAge5: 'What is Juneteenth about?',
          hintAge8: 'It happened in Galveston, Texas.',
          hintAge5: 'It is a happy day about being free.',
          options: [
            { id: 'a', labelAge8: 'The day the first train ran', labelAge5: 'The first train', emoji: '🚂' },
            { id: 'b', labelAge8: 'News of freedom reaching enslaved people in Texas', labelAge5: 'People learning they were free', emoji: '🎉' },
            { id: 'c', labelAge8: 'The first day of summer vacation', labelAge5: 'Summer vacation', emoji: '🏖️' },
          ],
          correctOptionId: 'b',
          explanationAge8: 'Correct! On June 19, 1865, enslaved people in Galveston, Texas, learned they were free.',
          explanationAge5: 'Yes! People learned they were free!',
        },
        {
          id: 'cw5-q3',
          cardId: 'cw-13th-amendment',
          type: 'true-false',
          promptAge8: 'Fact or Fib: The 13th Amendment ended slavery in the whole United States.',
          promptAge5: 'Fact or Fib: After the war, slavery ended in all of America.',
          correctBool: true,
          explanationAge8: 'Fact! It became law in December 1865.',
          explanationAge5: 'Fact! Slavery ended everywhere.',
        },
        {
          id: 'cw5-q4',
          cardId: 'cw-war-order',
          type: 'order',
          promptAge8: 'Put the Civil War in order, from earliest to latest!',
          promptAge5: 'Put these in order!',
          hintAge8: 'Fort Sumter came first. The 13th Amendment came last.',
          hintAge5: 'The fort came first!',
          orderItems: [
            { id: 'o1', labelAge8: '1861: The war begins at Fort Sumter', labelAge5: 'The war starts', emoji: '💥' },
            { id: 'o2', labelAge8: '1863: The Emancipation Proclamation', labelAge5: 'Lincoln’s freedom paper', emoji: '📜' },
            { id: 'o3', labelAge8: '1865: Lee surrenders at Appomattox', labelAge5: 'The fighting stops', emoji: '🤝' },
            { id: 'o4', labelAge8: '1865: The 13th Amendment ends slavery', labelAge5: 'Slavery ends', emoji: '🕊️' },
          ],
          explanationAge8: 'Peace Builder badge earned! You finished the Civil War world!',
          explanationAge5: 'Hooray! You earned your Peace Builder badge!',
        },
      ],
      deepFacts: [
        {
          emoji: '🏠',
          title: 'War at His Door, Twice',
          detailAge8:
            'Wilmer McLean’s first farm was near the first big battle of the war in 1861. He moved away to stay safe, and the war ended in his new parlor!',
          detailAge5: 'The war started near this man’s first house and ended in his second house!',
        },
        {
          emoji: '🎉',
          title: 'Juneteenth Today',
          detailAge8:
            'Families celebrate Juneteenth with picnics, music, parades, and red foods and drinks. It began in Texas and is now celebrated across the country.',
          detailAge5: 'People celebrate Juneteenth with picnics and parades!',
        },
        {
          emoji: '🗳️',
          title: 'More Changes',
          detailAge8:
            'After the 13th Amendment, the 14th and 15th Amendments promised Black Americans citizenship and the right to vote. People had to keep working for many years to make those promises real.',
          detailAge5: 'New laws promised Black Americans the right to vote.',
        },
      ],
    },
  ],
};
