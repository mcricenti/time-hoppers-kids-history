import type { DeckWidgetId, WidgetDeck } from '../../types/history';
import { VIKINGS_WIDGETS } from './vikings';
import { CHINA_WIDGETS } from './ancientChina';
import { INCA_WIDGETS } from './inca';
import { GREECE_WIDGETS } from './ancientGreece';
import { WRIGHT_WIDGETS } from './wrightBrothers';
import { ROME_WIDGETS } from './romePompeii';

export const WIDGET_DECKS: Record<DeckWidgetId, WidgetDeck> = {
  ...VIKINGS_WIDGETS,
  ...CHINA_WIDGETS,
  ...INCA_WIDGETS,
  ...GREECE_WIDGETS,
  ...WRIGHT_WIDGETS,
  ...ROME_WIDGETS,
} as Record<DeckWidgetId, WidgetDeck>;
