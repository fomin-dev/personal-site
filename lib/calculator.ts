export type ServiceId = "bot" | "site" | "script";

export type CalcOption = { id: string; price: number; days: number };

export type CalcService = {
  id: ServiceId;
  base: number;
  days: number;
  /** Upper bound shown to visitors, where the price list publishes a range. */
  max?: number;
  options: CalcOption[];
};

export const SUPPORT_PRICE = 20;

export const CALC_SERVICES: CalcService[] = [
  {
    id: "bot",
    base: 25,
    days: 2,
    options: [
      { id: "payments", price: 25, days: 2 },
      { id: "broadcast", price: 15, days: 1 },
      { id: "crm", price: 30, days: 2 },
      { id: "languages", price: 15, days: 1 },
    ],
  },
  {
    id: "site",
    base: 75,
    days: 3,
    options: [
      { id: "seo", price: 15, days: 1 },
      { id: "form", price: 20, days: 1 },
      { id: "motion", price: 25, days: 2 },
      { id: "languages", price: 25, days: 1 },
    ],
  },
  {
    id: "script",
    base: 50,
    days: 2,
    max: 200,
    options: [
      { id: "scraping", price: 30, days: 1 },
      { id: "api", price: 30, days: 1 },
      { id: "schedule", price: 20, days: 1 },
      { id: "reports", price: 30, days: 1 },
    ],
  },
];

export function estimate(service: CalcService, selected: string[]) {
  const chosen = service.options.filter((option) => selected.includes(option.id));
  const rawPrice = service.base + chosen.reduce((sum, option) => sum + option.price, 0);
  const price = service.max ? Math.min(rawPrice, service.max) : rawPrice;
  const minDays = service.days + chosen.reduce((sum, option) => sum + option.days, 0);
  return { price, minDays, maxDays: minDays + 1 };
}
