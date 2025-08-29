function formatTime(unix, timezone, withSeconds = true) {
  // unix и timezone приходят в секундах
  const date = new Date((unix + timezone) * 1000);

  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(date.getUTCSeconds()).padStart(2, "0");

  return withSeconds ? `${hours}:${minutes}:${seconds}` : `${hours}:${minutes}`;
}

export default formatTime;
