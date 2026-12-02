# pension-formula-js

A tiny dependency-free JavaScript helper for the arithmetic behind many defined-benefit pension formulas: **final average salary (FAS) x years of service x multiplier**.

```js
const { finalAverageSalary, annualPension, bandedPension } = require("./index");

// FAS = average of the highest 3 consecutive salaries
const fas = finalAverageSalary([50000, 52000, 54000, 56000, 60000], 3); // 56666.67

// Flat multiplier: 30 years at 2% of an $80,000 FAS
annualPension({ fas: 80000, years: 30, ratePercent: 2 }); // 48000

// Optional cap as a share of FAS
annualPension({ fas: 80000, years: 40, ratePercent: 2, capShare: 0.75 }); // 60000

// Banded multiplier: first 20 years at 1.5%, remaining years at 2%
bandedPension({ fas: 100000, years: 25, bands: [{ upto: 20, rate: 1.5 }, { upto: null, rate: 2 }] }); // 40000
```

## Notes

- The multiplier, FAS window and any cap are **inputs you supply**. Every plan sets its own; this library ships no plan rules. Check your plan's official documents or benefit statement.
- Results are rough estimates of the basic formula only. They ignore early-retirement reductions, cost-of-living adjustments, survivor options and plan-specific rules.
- `finalAverageSalary` picks the best window of consecutive entries, so pass salaries in chronological order.

## Tests

```
npm test
```

## Prefer a browser?

If you would rather not run code, there is a point-and-click version: [teacherpensionestimator.com](https://teacherpensionestimator.com/?utm_source=github&utm_medium=readme) lets you try the same FAS x years x multiplier math with state-specific presets.

MIT licensed.
