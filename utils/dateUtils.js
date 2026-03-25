// 時間格式轉換函數
function formatDate(dateTimeString) {
  const dateTime = new Date(dateTimeString);
  const year = dateTime.getFullYear();
  const month = String(dateTime.getMonth() + 1).padStart(2, "0");
  const day = String(dateTime.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDateTime(dateTimeString) {
  const dateTime = new Date(dateTimeString);
  const year = dateTime.getFullYear();
  const month = String(dateTime.getMonth() + 1).padStart(2, "0");
  const day = String(dateTime.getDate()).padStart(2, "0");
  const hour = String(dateTime.getHours()).padStart(2, "0");
  const min = String(dateTime.getMinutes()).padStart(2, "0");
  const sec = String(dateTime.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hour}:${min}:${sec}`;
}

function formatTimestamp(timestamp) {
  if (!timestamp) return "";

  const numericTimestamp = Math.floor(Number(timestamp) * 1000);

  const date = new Date(numericTimestamp);
  if (isNaN(date.getTime())) {
    return "";
  }
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // 月份是從0開始的，因此需要+1
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hour = String(date.getUTCHours()).padStart(2, "0");
  const min = String(date.getUTCMinutes()).padStart(2, "0");
  const sec = String(date.getUTCSeconds()).padStart(2, "0");

  return `${year}.${month}.${day}\n${hour}:${min}:${sec}`;
}

module.exports = {
  formatDate,
  formatDateTime,
  formatTimestamp,
};
