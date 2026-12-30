export type AgeMode = 'age5' | 'age8';

export type QuestionType = 'multiple-choice' | 'true-false' | 'order' | 'match';

export type IllustrationId =
  | 'titanic-shipyard'
  | 'titanic-palace'
  | 'titanic-iceberg'
  | 'titanic-rescue'
  | 'titanic-wreck'
  | 'egypt-nile'
  | 'egypt-pharaoh'
  | 'egypt-pyramids'
  | 'egypt-mummies'
  | 'egypt-hieroglyphs'
  | 'texas-caddo'
  | 'texas-alamo'
  | 'texas-cowboys'
  | 'texas-spindletop'
  | 'texas-space'
  | 'apollo-saturnv'
  | 'apollo-crew'
  | 'apollo-lander'
  | 'apollo-moonwalk'
  | 'apollo-splashdown'
  | 'vikings-longship'
  | 'vikings-village'
  | 'vikings-runes'
  | 'vikings-explorers'
  | 'vikings-traders'
  | 'china-terracotta'
  | 'china-greatwall'
  | 'china-silkroad'
  | 'china-inventions'
  | 'china-forbidden-city'
  | 'inca-cusco'
  | 'inca-roads'
  | 'inca-quipu'
  | 'inca-terraces'
  | 'inca-machu-picchu'
  | 'greece-acropolis'
  | 'greece-olympia'
  | 'greece-myths'
  | 'greece-thinkers'
  | 'greece-agora'
  | 'wright-bike-shop'
  | 'wright-gliders'
  | 'wright-wind-tunnel'
  | 'wright-first-flight'
  | 'wright-legacy'
  | 'rome-forum'
  | 'rome-aqueduct'
  | 'rome-pompeii-street'
  | 'rome-vesuvius'
  | 'rome-dig'
  | 'dino-world'
  | 'dino-giants'
  | 'dino-trex'
  | 'dino-anning'
  | 'dino-museum'
  | 'knight-castle'
  | 'knight-training'
  | 'knight-armor'
  | 'knight-feast'
  | 'knight-tournament'
  | 'tubman-maryland'
  | 'tubman-north-star'
  | 'tubman-safe-house'
  | 'tubman-civil-war'
  | 'tubman-auburn'
  | 'lc-keelboat'
  | 'lc-prairie'
  | 'lc-fort-mandan'
  | 'lc-rockies'
  | 'lc-pacific'
  | 'gold-sutters-mill'
  | 'gold-journey'
  | 'gold-panning'
  | 'gold-boomtown'
  | 'gold-statehood'
  | 'rail-sacramento'
  | 'rail-sierra'
  | 'rail-plains'
  | 'rail-race'
  | 'rail-golden-spike'
  | 'rev-colonies'
  | 'rev-tea-party'
  | 'rev-midnight-ride'
  | 'rev-declaration'
  | 'rev-delaware'
  | 'cw-divided'
  | 'cw-camp'
  | 'cw-freedom'
  | 'cw-gettysburg'
  | 'cw-appomattox'
  | 'maya-rainforest'
  | 'maya-pyramid'
  | 'maya-glyphs'
  | 'maya-stars'
  | 'maya-ballgame'
  | 'meso-rivers'
  | 'meso-fields'
  | 'meso-city'
  | 'meso-ziggurat'
  | 'meso-home'
  | 'meso-writing'
  | 'meso-school'
  | 'meso-seal'
  | 'meso-poet'
  | 'meso-laws'
  | 'meso-gilgamesh'
  | 'meso-ishtar-gate'
  | 'meso-gardens'
  | 'meso-today';

/** Distinct camera crop/framing so consecutive slides on a scene feel visually fresh. */
export type CameraFocus = 'wide' | 'left' | 'right' | 'center-zoom' | 'top' | 'bottom';

/** Interactive educational widgets & cutaway diagrams attached to specific story slides. */
export type InteractiveWidgetId =
  | 'titanic-size-compare'
  | 'titanic-funnels-cutaway'
  | 'titanic-voyage-map'
  | 'titanic-decks-cutaway'
  | 'titanic-morse-sos'
  | 'titanic-compartments'
  | 'titanic-lifeboats-math'
  | 'titanic-ocean-zones'
  | 'egypt-nile-seasons'
  | 'egypt-double-crown'
  | 'egypt-pyramid-scale'
  | 'egypt-canopic-cats'
  | 'egypt-cartouche-maker'
  | 'texas-six-flags'
  | 'texas-timeline-1836'
  | 'texas-vaquero-gear'
  | 'texas-size-compare'
  | 'texas-symbols-explorer'
  | 'apollo-rocket-stages'
  | 'apollo-crew-roles'
  | 'apollo-moon-distance'
  | 'apollo-moon-weight'
  | 'apollo-splashdown-seq'
  | DeckWidgetId;

/** Newer widgets are tap-through "decks" described as data in src/data/widgets/. */
export type DeckWidgetId =
  | 'vikings-longship-parts'
  | 'vikings-longhouse-life'
  | 'vikings-rune-writer'
  | 'vikings-voyage-map'
  | 'vikings-trade-goods'
  | 'china-qin-standards'
  | 'china-wall-signals'
  | 'china-silk-steps'
  | 'china-four-inventions'
  | 'china-dynasty-timeline'
  | 'inca-four-regions'
  | 'inca-chasqui-relay'
  | 'inca-quipu-counter'
  | 'inca-potato-lab'
  | 'inca-machu-picchu-tour'
  | 'greece-democracy-vote'
  | 'greece-olympic-events'
  | 'greece-gods-gallery'
  | 'greece-big-ideas'
  | 'greece-greek-words'
  | 'wright-workshop-tools'
  | 'wright-wing-warping'
  | 'wright-flyer-parts'
  | 'wright-four-flights'
  | 'wright-flight-timeline'
  | 'rome-republic-empire'
  | 'rome-engineering'
  | 'rome-pompeii-tour'
  | 'rome-eruption-steps'
  | 'rome-timeline'
  | 'dino-time-ladder'
  | 'dino-giant-compare'
  | 'dino-tooth-detective'
  | 'dino-fossil-steps'
  | 'dino-bird-clues'
  | 'knight-castle-parts'
  | 'knight-page-to-knight'
  | 'knight-armor-pieces'
  | 'knight-castle-jobs'
  | 'knight-tournament-events'
  | 'tubman-life-timeline'
  | 'tubman-night-guides'
  | 'tubman-railroad-words'
  | 'tubman-combahee-raid'
  | 'tubman-honors'
  | 'lc-louisiana-purchase'
  | 'lc-new-animals'
  | 'lc-sacagawea-journey'
  | 'lc-route-map'
  | 'lc-crew-roles'
  | 'gold-real-or-fools'
  | 'gold-three-routes'
  | 'gold-mining-tools'
  | 'gold-boomtown-life'
  | 'gold-what-changed'
  | 'rail-before-after'
  | 'rail-tunnel-blasting'
  | 'rail-track-laying'
  | 'rail-ten-mile-day'
  | 'rail-golden-spike-day'
  | 'rev-thirteen-colonies'
  | 'rev-tea-party-steps'
  | 'rev-lantern-signal'
  | 'rev-declaration-ideas'
  | 'rev-war-timeline'
  | 'cw-north-south'
  | 'cw-soldier-gear'
  | 'cw-road-to-freedom'
  | 'cw-gettysburg-days'
  | 'cw-war-timeline'
  | 'maya-rainforest-life'
  | 'maya-pyramid-tour'
  | 'maya-number-maker'
  | 'maya-calendar-wheels'
  | 'maya-cacao-steps'
  | 'meso-farm-life'
  | 'meso-ziggurat-climb'
  | 'meso-tablet-steps'
  | 'meso-law-stone'
  | 'meso-gate-animals';

/** Playable picture simulations in src/sims/. Every world has one. */
export type SimId =
  | 'titanic-iceberg-dive'
  | 'egypt-pyramid-pull'
  | 'texas-gusher'
  | 'apollo-moon-jump'
  | 'vikings-sail-west'
  | 'china-beacon-fires'
  | 'inca-quipu-knots'
  | 'greece-vote'
  | 'wright-balance'
  | 'rome-arch'
  | 'dino-dig'
  | 'knight-castle-builder'
  | 'tubman-north-star-walk'
  | 'lc-map-maker'
  | 'gold-pan-swirl'
  | 'rail-meet-in-the-middle'
  | 'rev-lantern-code'
  | 'cw-country-map'
  | 'maya-snake-shadow'
  | 'meso-water-the-barley';

export interface WidgetDeckItem {
  emoji: string;
  label: string;
  infoAge8: string;
  infoAge5: string;
}

/** A tap-through widget: tap an item to read about it. 'pills' = side-by-side tabs, 'deck' = stacked steps. */
export interface WidgetDeck {
  title: string;
  layout: 'pills' | 'deck';
  items: WidgetDeckItem[];
}

export interface SceneHotspot {
  id: string;
  /** Percentage coordinates (0–100) over the 16:9 illustration frame */
  x: number;
  y: number;
  emoji: string;
  label: string;
  detailAge8: string;
  detailAge5: string;
}

export interface VocabSpotlight {
  term: string;
  pronunciation?: string;
  meaningAge8: string;
  meaningAge5: string;
}

export interface StorySlide {
  id: string;
  title: string;
  illustrationId: IllustrationId;
  cameraFocus?: CameraFocus;
  hotspots?: SceneHotspot[];
  widgetId?: InteractiveWidgetId;
  /** A playable picture simulation shown under the scene. */
  simId?: SimId;
  vocab?: VocabSpotlight;
  textAge8: string;
  textAge5: string;
  funFact?: string;
}

export interface QuizOption {
  id: string;
  labelAge8: string;
  labelAge5: string;
  emoji: string;
}

export interface OrderItem {
  id: string;
  labelAge8: string;
  labelAge5: string;
  emoji: string;
}

export interface MatchPair {
  id: string;
  leftEmoji: string;
  leftAge8: string;
  leftAge5: string;
  rightAge8: string;
  rightAge5: string;
}

export interface QuizQuestion {
  id: string;
  cardId: string;
  type: QuestionType;
  promptAge8: string;
  promptAge5: string;
  hintAge8?: string;
  hintAge5?: string;
  options?: QuizOption[];
  correctOptionId?: string;
  correctBool?: boolean;
  /** Items listed in their TRUE chronological order (earliest -> latest). */
  orderItems?: OrderItem[];
  /** 3 pairs to match left clue -> right meaning. */
  matchPairs?: MatchPair[];
  explanationAge8: string;
  explanationAge5: string;
}

export interface HistoricalPhoto {
  src: string;
  captionAge8: string;
  captionAge5: string;
  year: string;
  credit: string;
}

export interface DeepFact {
  emoji: string;
  title: string;
  detailAge8: string;
  detailAge5: string;
}

export interface Mission {
  id: string;
  dayNumber: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  badgeEmoji: string;
  badgeName: string;
  locationLabel?: string;
  yearLabel?: string;
  videoUrl?: string;
  videoTitle?: string;
  videoChannel?: string;
  historicalPhotos?: HistoricalPhoto[];
  deepFacts?: DeepFact[];
  slides: StorySlide[];
  questions: QuizQuestion[];
}

export interface HistorySegment {
  id: string;
  title: string;
  era: string;
  yearsAgoLabel: string;
  regionLabel: string;
  subtitle: string;
  emoji: string;
  themeColor: string;
  accentColor: string;
  gradient: string;
  heroIllustrationId: IllustrationId;
  descriptionAge8: string;
  descriptionAge5: string;
  missions: Mission[];
}

export interface FutureSegmentIdea {
  id: string;
  title: string;
  era: string;
  emoji: string;
  teaser: string;
  themeColor: string;
}

export type LeitnerBox = 1 | 2 | 3 | 4 | 5;

export interface CardReviewState {
  cardId: string;
  segmentId: string;
  box: LeitnerBox;
  nextReviewDate: string; // YYYY-MM-DD local date
  correctCount: number;
  wrongCount: number;
  lastReviewedAt: string; // ISO timestamp
  /** How many answers came before the last miss. Gone once the missed question is answered right. */
  missedAt?: number;
}

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  ageMode: AgeMode;
  streakDays: number;
  lastActiveDate: string | null;
  minutesToday: number;
  todayDate: string;
  completedMissionIds: string[];
  earnedBadges: string[];
  /** Memory Days finished since the last new chapter. After two, the next chapter opens. */
  memoryDaysInRow: number;
  reviews: Record<string, CardReviewState>;
}

export interface AppSettings {
  soundEnabled: boolean;
  autoNarrate: boolean;
  customVideoUrls: Record<string, string>; // missionId -> YouTube/video URL
}

export interface AppState {
  activeProfileId: string;
  profiles: ChildProfile[];
  settings: AppSettings;
}
