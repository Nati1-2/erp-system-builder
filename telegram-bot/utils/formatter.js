function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function formatCurrency(value) {
  const number = Number(value || 0);
  return `Rp ${number.toLocaleString("en-US")}`;
}

module.exports = {
  getTodayDate,
  formatCurrency
};
