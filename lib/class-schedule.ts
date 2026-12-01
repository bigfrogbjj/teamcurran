export interface ClassEntry {
  time: string
  name: string
  concurrent?: boolean // shown at same time as the next entry
  tag?: 'gi' | 'nogi' | 'kids' | 'muay-thai' | 'open-mat' | 'womens'
}

// Day index: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
export const WEEKLY_SCHEDULE: Record<number, ClassEntry[]> = {
  0: [], // Sunday — no classes
  1: [ // Monday
    { time: '11am', name: 'Gi – Fundamentals',    tag: 'gi' },
    { time: '12pm', name: 'Gi – Mixed Level',     tag: 'gi' },
    { time: '4:15pm', name: 'Gi – Little Frogs',  tag: 'kids' },
    { time: '5pm',  name: 'Gi – Kids Advanced',   tag: 'kids' },
    { time: '6pm',  name: 'Muay Thai',             tag: 'muay-thai' },
    { time: '7pm',  name: 'NoGi – Fundamentals',  tag: 'nogi' },
    { time: '8pm',  name: 'NoGi – Advanced',      tag: 'nogi' },
  ],
  2: [ // Tuesday — 12pm NoGi runs two concurrent classes
    { time: '11am', name: 'Muay Thai',                          tag: 'muay-thai' },
    { time: '12pm', name: 'NoGi Adult Fundamentals',            tag: 'nogi', concurrent: true },
    { time: '12pm', name: 'NoGi Adult Advanced',                tag: 'nogi' },
    { time: '5pm',  name: 'Gi – Kids All Ages',                 tag: 'kids' },
    { time: '6pm',  name: 'Gi – Fundamentals',                  tag: 'gi' },
    { time: '7pm',  name: 'Gi – Advanced',                      tag: 'gi' },
  ],
  3: [ // Wednesday
    { time: '11am', name: 'Gi – Fundamentals',    tag: 'gi' },
    { time: '12pm', name: 'Gi – Mixed Level',     tag: 'gi' },
    { time: '4:15pm', name: 'Gi – Little Frogs',  tag: 'kids' },
    { time: '5pm',  name: 'NoGi – Kids Advanced', tag: 'kids' },
    { time: '6pm',  name: 'Muay Thai',             tag: 'muay-thai' },
    { time: '7pm',  name: 'NoGi – Fundamentals',  tag: 'nogi' },
    { time: '8pm',  name: 'NoGi – Advanced',      tag: 'nogi' },
  ],
  4: [ // Thursday — 12pm NoGi runs two concurrent classes
    { time: '11am', name: 'Muay Thai',                          tag: 'muay-thai' },
    { time: '12pm', name: 'NoGi Adult Fundamentals',            tag: 'nogi', concurrent: true },
    { time: '12pm', name: 'NoGi Adult Advanced',                tag: 'nogi' },
    { time: '5pm',  name: 'Gi – Kids All Ages',                 tag: 'kids' },
    { time: '6pm',  name: 'Gi – Fundamentals',                  tag: 'gi' },
    { time: '7pm',  name: 'Gi – Advanced',                      tag: 'gi' },
  ],
  5: [ // Friday
    { time: '12pm', name: 'NoGi Open Mat — Visitors Welcome!', tag: 'open-mat' },
  ],
  6: [ // Saturday
    { time: '10am', name: 'Kids NoGi',            tag: 'kids' },
    { time: '11am', name: 'Gi – Fundamentals',    tag: 'gi' },
    { time: '12pm', name: 'Gi – Advanced',        tag: 'gi' },
  ],
}

// One-time class additions keyed by YYYY-MM-DD (local date)
const ONE_TIME_CLASSES: Record<string, ClassEntry[]> = {
  '2026-10-30': [{ time: '5pm', name: 'Halloween Party @ Team Curran HQ', tag: 'open-mat' }],
  '2026-11-27': [{ time: '6:30pm', name: "Women's Open Mat", tag: 'womens' }],
  '2026-12-18': [{ time: '6:30pm', name: "Women's Open Mat", tag: 'womens' }],
}

// Holiday schedule — dates where the normal schedule is replaced or closed
// closed: true means the gym is closed entirely
// classes: replaces the normal day's schedule
export interface HolidayEntry {
  label: string
  closed?: boolean
  classes?: ClassEntry[]
}

export const HOLIDAY_SCHEDULE: Record<string, HolidayEntry> = {
  '2026-12-24': {
    label: 'Christmas Eve',
    classes: [{ time: '12pm', name: 'Gi Open Mat', tag: 'open-mat' }],
  },
  '2026-12-25': {
    label: 'Christmas Day',
    closed: true,
  },
  '2026-12-31': {
    label: "New Year's Eve",
    classes: [{ time: '12pm', name: 'Gi Open Mat', tag: 'open-mat' }],
  },
  '2027-01-01': {
    label: "New Year's Day",
    classes: [{ time: '12pm', name: 'NoGi Open Mat', tag: 'open-mat' }],
  },
}

export function getTodaySchedule(): ClassEntry[] {
  const now = new Date()
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  const holiday = HOLIDAY_SCHEDULE[dateKey]
  if (holiday) return holiday.closed ? [] : (holiday.classes ?? [])
  const base = WEEKLY_SCHEDULE[now.getDay()] ?? []
  const extras = ONE_TIME_CLASSES[dateKey] ?? []
  return [...base, ...extras]
}

export function getUpcomingHolidays(): Array<{ date: string; entry: HolidayEntry }> {
  const now = new Date()
  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return Object.entries(HOLIDAY_SCHEDULE)
    .filter(([date]) => date >= todayKey)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, entry]) => ({ date, entry }))
}

export const TAG_COLORS: Record<string, string> = {
  'gi':        'bg-black text-white border-gray-700',
  'nogi':      'bg-brand text-white border-brand',
  'kids':      'bg-sky-500/20 text-sky-300 border-sky-500/40',
  'muay-thai': 'bg-gray-300 text-black border-gray-400',
  'open-mat':  'bg-gray-800 text-white border-gray-600',
  'womens':    'bg-rose-500/20 text-rose-300 border-rose-500/40',
}
