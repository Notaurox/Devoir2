const conversionTable = {
  length: {
    ft: { m: (value) => value * 0.3048 },
    m: { ft: (value) => value / 0.3048 },
    km: { mi: (value) => value * 0.6213711922 },
    mi: { km: (value) => value / 0.6213711922 },
  },
  volume: {
    l: { gal: (value) => value * 0.2641720524 },
    gal: { l: (value) => value / 0.2641720524 },
  },
};

export const supportedConversions = [
  { category: "length", from: "ft", to: "m" },
  { category: "length", from: "m", to: "ft" },
  { category: "length", from: "km", to: "mi" },
  { category: "length", from: "mi", to: "km" },
  { category: "volume", from: "l", to: "gal" },
  { category: "volume", from: "gal", to: "l" },
];

export function convertUnit({ category, from, to, value }) {
  const numericValue = Number(value);

  if (!Number.isFinite(numericValue)) {
    throw new Error("La valeur doit être un nombre valide.");
  }

  if (from === to) {
    return numericValue;
  }

  const converter = conversionTable[category]?.[from]?.[to];
  if (!converter) {
    throw new Error("Cette conversion n’est pas prise en charge.");
  }

  return converter(numericValue);
}
