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
