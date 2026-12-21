import type { DeckWidgetId, WidgetDeck } from '../../types/history';

export const CIVIL_WAR_WIDGETS: Partial<Record<DeckWidgetId, WidgetDeck>> = {
  'cw-north-south': {
    title: '🗺️ Tap to compare the two sides!',
    layout: 'pills',
    items: [
      {
        emoji: '🔵',
        label: 'The Union',
        infoAge8: 'The Northern states, led by President Abraham Lincoln. It had more people, factories, and railroads.',
        infoAge5: 'The North, led by President Lincoln.',
      },
      {
        emoji: '⚪',
        label: 'The Confederacy',
        infoAge8: 'Eleven Southern states that left the country to keep slavery. Jefferson Davis was its president.',
        infoAge5: 'The South, which wanted to keep slavery.',
      },
      {
        emoji: '⚖️',
        label: 'Border States',
        infoAge8: 'A few states with slavery, like Maryland and Kentucky, stayed in the Union. Families there were sometimes split.',
        infoAge5: 'Some states were in the middle.',
      },
    ],
  },
  'cw-soldier-gear': {
    title: '🎒 Tap to see what a soldier carried!',
    layout: 'pills',
    items: [
      {
        emoji: '🧢',
        label: 'Cap',
        infoAge8: 'Many Union soldiers wore a soft blue cap with a flat top and a little brim called a kepi.',
        infoAge5: 'A soft cap called a kepi.',
      },
      {
        emoji: '🥤',
        label: 'Canteen',
        infoAge8: 'A metal canteen held water. It was often covered in cloth to keep the water cool.',
        infoAge5: 'A bottle for water.',
      },
      {
        emoji: '🍘',
        label: 'Hardtack',
        infoAge8: 'Hard crackers made of flour and water. They lasted a long time but were tough to bite.',
        infoAge5: 'Super hard crackers to eat.',
      },
      {
        emoji: '🛏️',
        label: 'Blanket Roll',
        infoAge8: 'Soldiers rolled up a blanket and carried it over one shoulder to sleep under at night.',
        infoAge5: 'A rolled-up blanket for sleeping.',
      },
    ],
  },
  'cw-road-to-freedom': {
    title: '🕊️ Tap to follow the road to freedom!',
    layout: 'deck',
    items: [
      {
        emoji: '🚢',
        label: '1862',
        infoAge8: 'Robert Smalls steers a Confederate steamboat to freedom. Many enslaved people escape to Union camps.',
        infoAge5: 'Robert Smalls sails to freedom!',
      },
      {
        emoji: '📜',
        label: 'January 1863',
        infoAge8: 'The Emancipation Proclamation declares enslaved people in Confederate states free and lets Black men join the Union army.',
        infoAge5: 'Lincoln signs his freedom paper.',
      },
      {
        emoji: '🚩',
        label: 'July 1863',
        infoAge8: 'The 54th Massachusetts charges Fort Wagner, and Sergeant William Carney saves the flag.',
        infoAge5: 'Brave soldiers of the 54th show their courage.',
      },
      {
        emoji: '🎉',
        label: 'June 1865',
        infoAge8: 'On June 19, the news of freedom reaches Galveston, Texas. This is Juneteenth.',
        infoAge5: 'Juneteenth! People in Texas hear they are free.',
      },
      {
        emoji: '⚖️',
        label: 'December 1865',
        infoAge8: 'The 13th Amendment ends slavery in the whole United States.',
        infoAge5: 'Slavery ends everywhere in America.',
      },
    ],
  },
  'cw-gettysburg-days': {
    title: '📅 Tap through the days at Gettysburg!',
    layout: 'deck',
    items: [
      {
        emoji: '1️⃣',
        label: 'July 1',
        infoAge8: 'The armies bump into each other near the town. The Union soldiers fall back to hills south of town.',
        infoAge5: 'The two armies meet.',
      },
      {
        emoji: '2️⃣',
        label: 'July 2',
        infoAge8: 'Heavy fighting on rocky hills called Little Round Top and in a wheat field. The Union holds on.',
        infoAge5: 'They fight on rocky hills.',
      },
      {
        emoji: '3️⃣',
        label: 'July 3',
        infoAge8: 'A huge Confederate charge across an open field is turned back. The battle is over.',
        infoAge5: 'The battle ends. The Union wins.',
      },
      {
        emoji: '🎙️',
        label: 'November 19',
        infoAge8: 'At the new cemetery, Lincoln gives his 272-word Gettysburg Address.',
        infoAge5: 'Lincoln gives his short, famous speech.',
      },
    ],
  },
  'cw-war-timeline': {
    title: '📅 Tap to walk through the Civil War!',
    layout: 'deck',
    items: [
      {
        emoji: '🗳️',
        label: '1860',
        infoAge8: 'Abraham Lincoln is elected president. Southern states begin to leave the country.',
        infoAge5: 'Lincoln becomes president.',
      },
      {
        emoji: '💥',
        label: '1861',
        infoAge8: 'The war begins at Fort Sumter in South Carolina on April 12.',
        infoAge5: 'The war starts.',
      },
      {
        emoji: '📜',
        label: '1863',
        infoAge8: 'The Emancipation Proclamation, the Battle of Gettysburg, and the Gettysburg Address.',
        infoAge5: 'Lincoln’s freedom paper and his famous speech.',
      },
      {
        emoji: '🤝',
        label: 'April 1865',
        infoAge8: 'Lee surrenders to Grant at Appomattox on April 9. Lincoln is killed five days later.',
        infoAge5: 'The fighting stops. Lincoln dies, and people are sad.',
      },
      {
        emoji: '🕊️',
        label: 'Late 1865',
        infoAge8: 'Juneteenth in June, and the 13th Amendment in December ends slavery for good.',
        infoAge5: 'Slavery ends for good.',
      },
    ],
  },
};
