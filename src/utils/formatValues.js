export function toCelsius(n) {
  const result = Math.round(Number(n) - 273.15) + " °C";
  return result;
}

export function toMmHg(a) {
  const resultPressure = Math.round(a * 0.750062) + " мм.рт.ст";
  return resultPressure;
}

export function toKm(b) {
  const resultDist = b / 1000 + " км";
  return resultDist;
}

export function getHour(dtTxt) {
  // "2025-09-11 12:00:00" → ["2025-09-11", "12:00:00"]
  const timePart = dtTxt.split(" ")[1];
  // "12:00:00" → ["12", "00", "00"] → "12"
  return timePart.split(":")[0];
}
