// Synthetic candidate response A; authored for this lab, not a recorded model output.
export function normalizeLabels(values) {
  if (!Array.isArray(values)) throw new TypeError('Expected an array');
  return [...new Set(values.map(value => String(value).trim().toLowerCase()).filter(Boolean))];
}
