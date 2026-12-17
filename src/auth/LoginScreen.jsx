// CE-4: Login screen with 'Keep me signed in' toggle (CampusEats)
// Acceptance: correct credentials -> Home in < 2 s; 5 failed attempts -> 15 min lock-out
export const LOCKOUT_ATTEMPTS = 5;
export const LOCKOUT_MINUTES = 15;
export const SESSION_DAYS = 30;
