import type { DeckWidgetId, WidgetDeck } from '../../types/history';
import { VIKINGS_WIDGETS } from './vikings';
import { CHINA_WIDGETS } from './ancientChina';
import { INCA_WIDGETS } from './inca';
import { GREECE_WIDGETS } from './ancientGreece';
import { WRIGHT_WIDGETS } from './wrightBrothers';
import { ROME_WIDGETS } from './romePompeii';
import { DINO_WIDGETS } from './dinosaurs';
import { KNIGHT_WIDGETS } from './knightsCastles';
import { TUBMAN_WIDGETS } from './harrietTubman';
import { LEWIS_CLARK_WIDGETS } from './lewisClark';
import { GOLD_WIDGETS } from './goldRush';
import { RAIL_WIDGETS } from './goldenSpike';

export const WIDGET_DECKS: Record<DeckWidgetId, WidgetDeck> = {
  ...VIKINGS_WIDGETS,
  ...CHINA_WIDGETS,
  ...INCA_WIDGETS,
  ...GREECE_WIDGETS,
  ...WRIGHT_WIDGETS,
  ...ROME_WIDGETS,
  ...DINO_WIDGETS,
  ...KNIGHT_WIDGETS,
  ...TUBMAN_WIDGETS,
  ...LEWIS_CLARK_WIDGETS,
  ...GOLD_WIDGETS,
  ...RAIL_WIDGETS,
} as Record<DeckWidgetId, WidgetDeck>;
