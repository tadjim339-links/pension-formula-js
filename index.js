"use strict";

/** Average of the highest `window` consecutive salaries (final average salary, FAS). */
function finalAverageSalary(salaries, window) {
  if (!Array.isArray(salaries) || salaries.length === 0) throw new RangeError("salaries must be a non-empty array");
  if (!Number.isInteger(window) || window < 1 || window > salaries.length) throw new RangeError("window must be an integer between 1 and salaries.length");
  let best = -Infinity;
  for (let i = 0; i + window <= salaries.length; i++) {
    let sum = 0;
    for (let j = i; j < i + window; j++) sum += salaries[j];
    best = Math.max(best, sum / window);
  }
  return best;
}

/** Annual pension = FAS x years x multiplier (percent per year), optionally capped at a share of FAS. */
function annualPension({ fas, years, ratePercent, capShare }) {
  if (!(fas > 0) || !(years > 0) || !(ratePercent > 0)) throw new RangeError("fas, years and ratePercent must be positive numbers");
  let pension = fas * years * (ratePercent / 100);
  if (capShare !== undefined) pension = Math.min(pension, fas * capShare);
  return pension;
}

/** Banded multiplier: bands = [{ upto: 20, rate: 1.66 }, { upto: null, rate: 2.0 }] applied to successive years. */
function bandedPension({ fas, years, bands }) {
  let remaining = years, prev = 0, total = 0;
  for (const b of bands) {
    const span = b.upto == null ? remaining : Math.min(remaining, b.upto - prev);
    if (span > 0) { total += fas * span * (b.rate / 100); remaining -= span; }
    if (b.upto != null) prev = b.upto;
  }
  return total;
}

module.exports = { finalAverageSalary, annualPension, bandedPension };
