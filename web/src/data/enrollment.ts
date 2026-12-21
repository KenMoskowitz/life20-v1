// The next Access Your Next Level group, used by /access-your-next-level.
// Update all of this together each time a new group opens.
// (/join now redirects to the free Circle community; see vercel.json.)

export const nextGroup = {
  startLabel: 'Tuesday, January 12',
  // The same first and last session as dates, for search engines.
  startsOn: '2027-01-12',
  endsOn: '2027-02-16',
  schedule: [
    { label: 'January', dates: 'Jan 12, Jan 19, Jan 26' },
    { label: 'February', dates: 'Feb 2, Feb 9, Feb 16' },
  ],
  // Fast-action bonus: a private one-to-one session with Laura before the
  // group starts, for anyone who joins by the end of the day after the
  // December 3 training.
  bonusDeadline: '2026-12-04T23:59:59-08:00',
  bonusDeadlineLabel: 'Friday, December 4',
  // Enrollment closes at the end of this day (Pacific), or when 10 seats fill.
  closesAt: '2027-01-08T23:59:59-08:00',
  closesLabel: 'Friday, January 8',
};
