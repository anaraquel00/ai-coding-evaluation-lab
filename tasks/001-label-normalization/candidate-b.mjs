// Synthetic candidate response B; authored for this lab, not a recorded model output.
export function normalizeLabels(values) {
  if (!Array.isArray(values)) throw new TypeError('Expected an array');
  const labels = [];
  for (const value of values) {
    if (typeof value !== 'string') throw new TypeError('Expected a string');
    const label = value.trim().toLowerCase();
    if (label && !labels.includes(label)) labels.push(label);
  }
  return labels.sort();
}
