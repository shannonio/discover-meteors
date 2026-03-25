const getHemisphere = (lat, lng) => {
  const ns = lat >= 0 ? "Northern Hemisphere" : "Southern Hemisphere";
  const ew = lng >= 0 ? "Eastern Hemisphere" : "Western Hemisphere";
  return `${ns}, ${ew}`;
};

const getRegionLabel = (lat, lng) => {
  if (lat > 35 && lng > -10 && lng < 40) return "Europe";
  if (lat > 10 && lat < 75 && lng > 40 && lng < 180) return "Asia";
  if (lat > -35 && lat < 35 && lng > -20 && lng < 55) return "Africa";
  if (lat > 5 && lng < -30 && lng > -170) return "North America";
  if (lat < 15 && lng < -30 && lng > -90) return "South America";
  if (lat < -10 && lng > 110 && lng < 180) return "Australia / Oceania";
  if (lat < -60) return "Antarctica";
  return "A different part of Earth";
};

export const normalize = (rows) => {
  console.log("normalizing", rows.length, "rows of data");
  return rows
    .map((m) => ({
      ...m,
      mass: Number(m.mass || 0),
      reclat: Number(m.reclat),
      reclong: Number(m.reclong),
      yearNum: new Date(m.year).getFullYear(),
      hemisphere: getHemisphere(Number(m.reclat), Number(m.reclong)),
      regionLabel: getRegionLabel(Number(m.reclat), Number(m.reclong)),
    }))
    .filter(
      (m) =>
        m.name &&
        Number.isFinite(m.reclat) &&
        Number.isFinite(m.reclong) &&
        Number.isFinite(m.yearNum),
    )
    .sort((a, b) => a.yearNum - b.yearNum);
};
