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

// Функция для получения даты и месяца
export function getDateMonth(dtTxt) {
  const datePart = dtTxt.split(" ")[0];
  const dateObj = new Date(datePart);
  const day = dateObj.getDate();

  const months = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря"
  ];

  const month = months[dateObj.getMonth()]; // getMonth() возвращает 0-11
  return `${day} ${month}`;
}


export function getHour(dtTxt) {
  const timePart = dtTxt.split(" ")[1]; // "12:00:00"
  const hour = timePart.split(":")[0];
  return `${hour}:00`;
}

