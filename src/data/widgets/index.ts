import type { DeckWidgetId, WidgetDeck } from '../../types/history';
import { VIKINGS_WIDGETS } from './vikings';
import { CHINA_WIDGETS } from './ancientChina';
import { INCA_WIDGETS } from './inca';

export const WIDGET_DECKS: Record<DeckWidgetId, WidgetDeck> = {
  ...VIKINGS_WIDGETS,
  ...CHINA_WIDGETS,
  ...INCA_WIDGETS,
} as Record<DeckWidgetId, WidgetDeck>;
