// CE-7: Cart and pickup time-slot ordering (CampusEats)
// Acceptance: totals update on quantity change; max 20 orders per pickup slot
export const MAX_ORDERS_PER_SLOT = 20;
export const SLOT_MINUTES = 15;
export const lineTotal = (price, qty) => Math.round(price * qty * 100) / 100;
