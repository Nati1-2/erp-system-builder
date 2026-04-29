require("dotenv").config();

module.exports = {
  telegramToken: process.env.TELEGRAM_BOT_TOKEN,
  spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID,
  googleClientEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  googlePrivateKey: process.env.GOOGLE_PRIVATE_KEY
    ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n")
    : ""
};
