/** Page sections in reading order; ids match the section elements. */
export const NAV_ITEMS = ["services", "calculator", "portfolio", "process", "why", "faq"] as const;
export type NavKey = (typeof NAV_ITEMS)[number];
