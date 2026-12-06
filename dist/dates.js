// Signed years use negative numbers for BCE. Each entry represents one dated phase.
export function dateIntervals(work) {
  return work.dateRanges ?? work.dateNumbers.flatMap(years => work.id === 20
    ? years.map(year => [year, year])
    : [[Math.min(...years), Math.max(...years)]]);
}

export function signedDateIntervals(work) {
  return work.dateRanges ?? dateIntervals(work).map(([lo, hi]) => [-hi, -lo]);
}

const bands = [
  { first: -Infinity, last: -1, margin: 1000 },
  { first: 1, last: 499, margin: 100 },
  { first: 500, last: 1900, margin: 50 },
  { first: 1901, last: Infinity, margin: 10 }
];

// Base the margin on each source year, even for a range spanning a period boundary.
export function acceptedDateIntervals(work) {
  return signedDateIntervals(work).map(([lo, hi]) => {
    const windows = bands.filter(({ first, last }) => lo <= last && hi >= first)
      .map(({ first, last, margin }) => [
        Math.max(first > 0 ? 1 : -Infinity, Math.max(lo, first) - margin),
        Math.min(last < 0 ? -1 : Infinity, Math.min(hi, last) + margin)
      ]);
    const earliest = Math.min(...windows.map(([start]) => start));
    const latest = Math.max(...windows.map(([, end]) => end));
    return [lo > 0 ? Math.max(1, earliest) : earliest, hi < 0 ? Math.min(-1, latest) : latest];
  });
}

function parseYear(text) {
  const match = text.trim().match(/^(?:(BCE|CE)\s*)?(\d+)(?:\s*(BCE|CE))?$/i);
  if (!match || (match[1] && match[3])) return null;
  const value = Number(match[2]);
  return { value, era: match[1] || match[3] };
}

export function checkDate(work, answer) {
  const text = String(answer).toUpperCase().replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/\bB\.?\s*C\.?(?:\s*E\.?)?/g, 'BCE')
    .replace(/\b(?:A\.?\s*D\.?|C\.?\s*E\.?)/g, 'CE')
    .replace(/\b(?:CIRCA\s+|C\.\s*)/g, '').trim();
  const correct = {status: 'correct', message: 'Accepted date.'};
  const incorrect = {status: 'incorrect', message: 'Outside the date tolerance or era.'};
  const review = {status: 'review', message: 'Enter one year or a date range.'};
  if (work.date && String(answer).trim().toLowerCase() === work.date.trim().toLowerCase()) return correct;

  // Retain the original course's separately labeled Karnak milestones.
  if (work.id === 20 && /\b(?:TEMPLE|HALL)\b/.test(text)) {
    const labels = text.split(/\s*[;,]\s*/);
    const answers = labels.map(label => label.match(/^(TEMPLE|HALL)\s*:?\s*(.+)$/));
    if (answers.some(item => !item)) return review;
    return answers.every(([, phase, date]) => {
      const year = phase === 'TEMPLE' ? 1550 : 1250;
      return checkDate({dateRanges:[[-year, -year]]}, date).status === 'correct';
    }) ? correct : incorrect;
  }

  const years = text.split(/\s*(?:[–—-]|\bTO\b)\s*/).map(parseYear);
  if (years.length > 2 || years.some(year => !year)) return review;
  if (years.some(({value}) => !Number.isSafeInteger(value) || value === 0)) return incorrect;
  const sharedEra = years.find(year => year.era)?.era;
  const accepted = acceptedDateIntervals(work).some(([lo, hi]) =>
    years.every(({value, era}) => {
      const sign = era || sharedEra;
      const candidates = sign === 'BCE' ? [-value] : sign === 'CE' ? [value] : [value, -value];
      return candidates.some(year => year >= lo && year <= hi);
    })
  );
  return accepted ? correct : incorrect;
}
