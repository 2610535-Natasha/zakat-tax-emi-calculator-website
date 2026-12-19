// config.js - ONE place for nisab and tax slabs (Member 1).
// Only change values here when the official numbers change.
const CONFIG = {
  nisab: {
    value: 503529,                                   // Rs (52.5 tola silver)
    source: "Silver nisab, 52.5 tola (add official website here)",
    date: "17 February 2026"
  },
  tax: {
    source: "Federal Board of Revenue (FBR), salaried individual slabs",
    date: "Tax Year 2026",
    // to: null means "and above"
    slabs: [
      { from: 0,       to: 600000,  rate: 0 },
      { from: 600000,  to: 1200000, rate: 0.05 },
      { from: 1200000, to: 2200000, rate: 0.15 },
      { from: 2200000, to: 3200000, rate: 0.25 },
      { from: 3200000, to: 4100000, rate: 0.30 },
      { from: 4100000, to: null,    rate: 0.35 }
    ]
  }
};
