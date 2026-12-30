import { useEffect, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import type { AgeMode, CameraFocus, IllustrationId, SceneHotspot } from '../types/history';
import { speak } from '../utils/speech';
import { playTap } from '../utils/sound';

interface SceneIllustrationProps {
  id: IllustrationId;
  cameraFocus?: CameraFocus;
  hotspots?: SceneHotspot[];
  ageMode?: AgeMode;
  soundEnabled?: boolean;
  animate?: boolean;
  kenBurns?: boolean;
  className?: string;
  alt?: string;
}

const SCENE_LABELS: Record<IllustrationId, string> = {
  'titanic-shipyard': 'RMS Titanic sailing out from a sunny 1912 harbor with four tall funnels',
  'titanic-palace': 'Inside the Grand Staircase and wireless radio room of RMS Titanic',
  'titanic-iceberg': 'Starry North Atlantic night showing an iceberg mostly hidden underwater',
  'titanic-rescue': 'Lifeboats meeting rescue ship RMS Carpathia at golden sunrise',
  'titanic-wreck': 'Deep-sea yellow robot submersible illuminating Titanic on the ocean floor',
  'egypt-nile': 'Papyrus sailboat gliding down the sparkling blue Nile River in Ancient Egypt',
  'egypt-pharaoh': 'Golden royal mask and treasures of young Pharaoh King Tutankhamun',
  'egypt-pyramids': 'Great Pyramids of Giza, the Great Sphinx, and ancient Egyptian builders',
  'egypt-mummies': 'Painted turquoise-and-gold Egyptian sarcophagus beside a sacred black cat',
  'egypt-hieroglyphs': 'Ancient Egyptian papyrus scroll, reed brushes, and glowing hieroglyphic stone',
  'texas-caddo': 'Peaceful historic Caddo village in East Texas beside a river and blooming bluebonnets',
  'texas-alamo': 'Iconic limestone Alamo mission chapel in San Antonio under a golden Texas sky',
  'texas-cowboys': 'Vaqueros and Texas cowboys herding wide-horned Longhorn cattle across a sunset prairie',
  'texas-spindletop': '1901 Spindletop wooden oil derrick gushing high into the sunlit Texas sky',
  'texas-space': '1960s NASA Mission Control in Houston cheering as a rocket flies to the Moon',
  'apollo-saturnv': 'Giant Saturn V moon rocket lifting off from Florida on July 16, 1969',
  'apollo-crew': 'Three Apollo 11 astronauts floating weightlessly inside the spacecraft overlooking Earth',
  'apollo-lander': 'Golden spider-legged Eagle Lunar Module descending toward the Sea of Tranquility',
  'apollo-moonwalk': 'Two Apollo 11 astronauts bouncing in low Moon gravity with Earth glowing above',
  'apollo-splashdown': 'Apollo 11 capsule descending under three giant orange-and-white parachutes over the Pacific',
  'vikings-longship': 'A Viking longship with a striped square sail and a carved prow crossing a blue fjord',
  'vikings-village': 'A Viking farm village with turf-roofed longhouses, smoke rising, and sheep in the fields',
  'vikings-runes': 'A tall carved Viking runestone covered in runes and a twisting snake pattern',
  'vikings-explorers': 'Viking sod houses on a green shore at L’Anse aux Meadows in Newfoundland',
  'vikings-traders': 'A busy Viking trading town harbor with ships, silver coins, and furs for trade',
  'china-terracotta': 'Rows of life-size clay Terracotta Army soldiers standing in their pit',
  'china-greatwall': 'The Great Wall of China winding over green mountains with stone watchtowers',
  'china-silkroad': 'A camel caravan crossing golden desert dunes on the Silk Road',
  'china-inventions': 'A scholar’s desk in old China with paper, a brush, a south-pointing spoon compass, and printing blocks',
  'china-forbidden-city': 'Red walls and golden roofs of the Forbidden City palace in Beijing',
  'inca-cusco': 'Inca stone walls with giant tightly fitted stones in Cusco, high in the Andes',
  'inca-roads': 'An Inca road and a woven grass rope bridge over a deep mountain river canyon',
  'inca-quipu': 'An Inca quipu of colorful knotted cords hanging from one main cord',
  'inca-terraces': 'Green farming terraces stepping down an Andes mountainside with llamas grazing',
  'inca-machu-picchu': 'Machu Picchu’s stone city on a green mountain ridge above the clouds',
  'greece-acropolis': 'The white marble Parthenon temple on the Acropolis hill above ancient Athens',
  'greece-olympia': 'Runners racing down the long dirt track of the ancient stadium at Olympia',
  'greece-myths': 'A Greek storyteller beside a painted vase, with Mount Olympus in the clouds',
  'greece-thinkers': 'Greek thinkers talking in a columned courtyard with scrolls and an open-air theater',
  'greece-agora': 'A busy ancient Greek marketplace with pottery, olives, and a long columned walkway',
  'wright-bike-shop': 'The Wright brothers’ bicycle shop in Dayton, Ohio, with bikes and tools',
  'wright-gliders': 'A big white glider flying like a kite over the sand dunes of Kitty Hawk',
  'wright-wind-tunnel': 'A homemade wooden wind tunnel and small test wings in a workshop',
  'wright-first-flight': 'The 1903 Wright Flyer lifting off the sand at Kitty Hawk on a cold windy morning',
  'wright-legacy': 'The Wright Flyer hanging in a museum while airplanes fly in the sky above',
  'rome-forum': 'The Colosseum and the Roman Forum with columns and temples under a blue sky',
  'rome-aqueduct': 'A tall stone Roman aqueduct with arches carrying water across a valley',
  'rome-pompeii-street': 'A stone street in Pompeii with stepping stones, shops, and a bakery',
  'rome-vesuvius': 'Mount Vesuvius rising above the town of Pompeii and the blue bay',
  'rome-dig': 'Archaeologists gently brushing dirt off a colorful mosaic in Pompeii',
  'dino-world': 'A green dinosaur-time valley with ferns, cone trees, small dinosaurs, and a smoking volcano far away',
  'dino-giants': 'Giant long-necked dinosaurs eating from tall trees beside a nest of eggs',
  'dino-trex': 'A big Tyrannosaurus rex with sharp teeth and short arms in a Cretaceous forest',
  'dino-anning': 'Mary Anning with a hammer, a basket, and her dog on the beach below the crumbly cliffs of Lyme Regis',
  'dino-museum': 'A museum hall with a giant dinosaur skeleton and a bird flying past the window',
  'knight-castle': 'A stone castle with towers, battlements, a moat, and a lowered drawbridge',
  'knight-training': 'Pages and squires training in a castle yard with wooden swords and a quintain target',
  'knight-armor': 'An armorer’s workshop with chain mail, plate armor, an anvil, and painted shields',
  'knight-feast': 'A castle great hall feast with a high table, a big fireplace, tapestries, and a minstrel',
  'knight-tournament': 'Two knights on horses jousting along a wooden tilt barrier while a crowd cheers from the stands',
  'tubman-maryland': 'Fields, woods, a small cabin, and marshes on Maryland’s Eastern Shore',
  'tubman-north-star': 'A quiet forest at night under a sky full of stars, with the Big Dipper pointing to the North Star',
  'tubman-safe-house': 'A safe house at night with a glowing lantern in the window and a horse-drawn wagon waiting',
  'tubman-civil-war': 'Union steamboats moving up the Combahee River past rice fields in South Carolina',
  'tubman-auburn': 'Harriet Tubman’s brick home and farm in Auburn, New York, with apple trees and a garden',
  'lc-keelboat': 'The Corps of Discovery keelboat with a sail and flag heading up the wide Missouri River',
  'lc-prairie': 'Prairie dogs popping out of burrows on the Great Plains with bison grazing far away',
  'lc-fort-mandan': 'A snowy log fort beside round Mandan earth lodges near a frozen river',
  'lc-rockies': 'Snowy Rocky Mountain peaks with horses and explorers on a narrow trail',
  'lc-pacific': 'Crashing waves on the Pacific coast with a small log fort among tall trees',
  'gold-sutters-mill': 'A wooden sawmill beside the American River with a shiny gold flake in the water',
  'gold-journey': 'A covered wagon pulled by oxen on a trail and a tall sailing ship heading to California',
  'gold-panning': 'Miners swirling gold pans in a mountain stream beside tents and a wooden sluice',
  'gold-boomtown': 'Busy gold rush San Francisco with tents, wooden stores, and a harbor full of ship masts',
  'gold-statehood': 'People celebrating California statehood under a bear flag, with hills and a river',
  'rail-sacramento': 'A steam locomotive and a river steamboat on the Sacramento riverfront',
  'rail-sierra': 'Workers building a railroad tunnel and snow sheds in the snowy granite Sierra Nevada mountains',
  'rail-plains': 'A track crew laying rails across the Great Plains with bison in the distance',
  'rail-race': 'A busy crew racing to lay track across the Utah desert past a ten-mile sign',
  'rail-golden-spike': 'Two steam engines, Jupiter and No. 119, meeting nose to nose at Promontory Summit',
  'rev-colonies': 'A colonial harbor town with brick houses, a church steeple, and tall ships arriving from Britain',
  'rev-tea-party': 'Disguised colonists tipping wooden tea chests from a ship into Boston Harbor at night',
  'rev-midnight-ride': 'A rider galloping under the moon past a church steeple with two glowing lanterns',
  'rev-declaration': 'Leaders in a tall-windowed meeting room in Philadelphia with a quill pen and the Declaration of Independence',
  'rev-delaware': 'Soldiers crossing an icy river in a long wooden boat on a snowy winter night',
  'cw-divided': 'A map-like view of a country split in two, with factories in the North and cotton fields in the South',
  'cw-camp': 'A Civil War army camp with rows of white tents, a campfire, and a drummer',
  'cw-freedom': 'A family walking toward a Union camp at sunrise under a waving American flag',
  'cw-gettysburg': 'Green rolling hills, a stone wall, and a small town at Gettysburg, Pennsylvania',
  'cw-appomattox': 'A red brick house with a porch in the quiet village of Appomattox Court House, Virginia',
  'maya-rainforest': 'Stone Maya temples rising above a thick green rainforest, with a quetzal bird and monkeys',
  'maya-pyramid': 'A tall stepped Maya pyramid with steep stairs and a small temple on top',
  'maya-glyphs': 'A carved Maya stone covered in glyphs beside a painted folding book and dot-and-bar numbers',
  'maya-stars': 'A round Maya stone observatory tower under a starry night sky with bright Venus',
  'maya-ballgame': 'A Maya ball court with sloped walls and a stone ring, beside a cacao tree with pods',
  'meso-rivers': 'Two blue rivers with green land between them, a reed house, mud bricks drying, and a reed boat',
  'meso-fields': 'A canal with a wooden gate between golden barley and a field plowed by oxen, with sheep and date palms',
  'meso-city': 'The walled city of Uruk with crowded mud-brick houses, a white temple, a potter, and a donkey',
  'meso-ziggurat': 'The giant stepped ziggurat of Ur with three long stairways and a small temple on top',
  'meso-home': 'A mud-brick house courtyard where a woman grinds barley and two children play a board game',
  'meso-writing': 'A hand pressing a cut reed into a clay tablet, beside a tablet that shows the marks for 1, 10, and 30',
  'meso-school': 'A teacher and four students writing on clay tablets in a mud-brick schoolroom',
  'meso-seal': 'A hand rolling a carved blue seal over clay, leaving a row of lions and palm trees',
  'meso-poet': 'The poet Enheduanna reading from a clay tablet at night under a full moon',
  'meso-laws': 'King Hammurabi and a crowd beside a tall black stone covered in carved laws',
  'meso-gilgamesh': 'Gilgamesh and his friend Enkidu in a cedar forest, with gazelles and a snake holding a plant',
  'meso-ishtar-gate': 'The tall blue Ishtar Gate of Babylon with rows of bulls, dragons, and lions, and a parade in front',
  'meso-gardens': 'Tall garden terraces with trees and a waterfall, with question marks and two archaeologists searching',
  'meso-today': 'Children in a museum looking at clay tablets under a clock, with a reed house on the water outside',
};

const FALLBACK_EMOJI: Record<string, string> = {
  titanic: '🚢',
  egypt: '🐪',
  texas: '🤠',
  apollo: '🚀',
  vikings: '⛵',
  china: '🐉',
  inca: '🦙',
  greece: '🏛️',
  wright: '✈️',
  rome: '🌋',
  dino: '🦕',
  knight: '🏰',
  tubman: '🌟',
  lc: '🧭',
  gold: '⛏️',
  rail: '🚂',
  rev: '🔔',
  cw: '🕊️',
  maya: '🌽',
  meso: '🧱',
};

export function SceneIllustration({
  id,
  cameraFocus = 'wide',
  hotspots,
  ageMode = 'age8',
  soundEnabled = true,
  animate = true,
  kenBurns = false,
  className = '',
  alt,
}: SceneIllustrationProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [id]);

  useEffect(() => {
    setActiveHotspotId(null);
  }, [id, cameraFocus, hotspots]);

  const activeHotspot = hotspots?.find((h) => h.id === activeHotspotId) ?? null;

  if (!failed) {
    return (
      <div className={`scene-media-wrap ${loaded ? 'is-loaded' : ''} ${className}`}>
        <img
          src={`/scenes/${id}.jpg`}
          alt={alt ?? SCENE_LABELS[id]}
          className={`scene-img focus-${cameraFocus} ${animate ? 'scene-img-gentle' : ''} ${
            kenBurns ? 'scene-img-kenburns' : ''
          }`}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />

        {hotspots && hotspots.length > 0 && (
          <div className="hotspot-layer">
            {hotspots.map((spot) => {
              const isOpen = spot.id === activeHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={`hotspot-pin ${isOpen ? 'active' : ''}`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.label}`}
                  onClick={() => {
                    playTap(soundEnabled);
                    setActiveHotspotId(isOpen ? null : spot.id);
                  }}
                >
                  <span aria-hidden="true">{spot.emoji}</span>
                  <span className="hotspot-pin-label">{spot.label}</span>
                </button>
              );
            })}

            {activeHotspot && (
              <div className="hotspot-popover" role="dialog" aria-label={activeHotspot.label}>
                <div className="hotspot-popover-head">
                  <strong>
                    {activeHotspot.emoji} {activeHotspot.label}
                  </strong>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="hotspot-mini-btn"
                      aria-label="Read discovery aloud"
                      onClick={() =>
                        speak(
                          `${activeHotspot.label}. ${
                            ageMode === 'age5' ? activeHotspot.detailAge5 : activeHotspot.detailAge8
                          }`,
                        )
                      }
                    >
                      <Volume2 size={15} />
                    </button>
                    <button
                      type="button"
                      className="hotspot-mini-btn"
                      aria-label="Close discovery"
                      onClick={() => setActiveHotspotId(null)}
                    >
                      <X size={15} />
                    </button>
                  </div>
                </div>
                <p>
                  {ageMode === 'age5' ? activeHotspot.detailAge5 : activeHotspot.detailAge8}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`scene-fallback ${className}`} role="img" aria-label={alt ?? SCENE_LABELS[id]}>
      <span className="scene-fallback-emoji" aria-hidden="true">
        {FALLBACK_EMOJI[id.split('-')[0]] ?? '🕰️'}
      </span>
      <span className="scene-fallback-text">{SCENE_LABELS[id]}</span>
    </div>
  );
}
