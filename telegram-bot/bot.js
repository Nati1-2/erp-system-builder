require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");

const config = require("./config/config");
const sheetsService = require("./services/googleSheetsService");
const { handleSaleCommand } = require("./commands/sales");
const { handleExpenseCommand } = require("./commands/expenses");
const { handleInventoryCommand } = require("./commands/inventory");
const { handleHelpCommand } = require("./commands/help");
const { formatCurrency } = require("./utils/formatter");

if (!config.telegramToken || !config.spreadsheetId || !config.googleClientEmail || !config.googlePrivateKey) {
  throw new Error(
    "Missing required env variables. Check TELEGRAM_BOT_TOKEN, GOOGLE_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY."
  );
}

const bot = new TelegramBot(config.telegramToken, { polling: true });

bot.onText(/^\/start$/, async (msg) => {
  await handleHelpCommand(bot, msg);
});

bot.onText(/^\/help$/, async (msg) => {
  await handleHelpCommand(bot, msg);
});

bot.onText(/^\/sale(?:\s+(.+))?$/i, async (msg, match) => {
  try {
    await handleSaleCommand(bot, msg, match);
  } catch (error) {
    console.error("sale command error:", error.message);
    await bot.sendMessage(msg.chat.id, "Could not save sale. Please try again.");
  }
});

bot.onText(/^\/expense(?:\s+(.+))?$/i, async (msg, match) => {
  try {
    await handleExpenseCommand(bot, msg, match);
  } catch (error) {
    console.error("expense command error:", error.message);
    await bot.sendMessage(msg.chat.id, "Could not save expense. Please try again.");
  }
});

bot.onText(/^\/inventory(?:\s+(.+))?$/i, async (msg, match) => {
  try {
    await handleInventoryCommand(bot, msg, match);
  } catch (error) {
    console.error("inventory command error:", error.message);
    await bot.sendMessage(msg.chat.id, "Could not update inventory. Please try again.");
  }
});

bot.onText(/^\/report$/i, async (msg) => {
  try {
    const report = await sheetsService.getDashboardReport();

    const text = [
      "Business Report:",
      `Total Sales: ${formatCurrency(report.totalSales)}`,
      `Total Expenses: ${formatCurrency(report.totalExpenses)}`,
      `Net Profit: ${formatCurrency(report.netProfit)}`,
      `Low Inventory Alert: ${report.lowInventoryAlert}`
    ].join("\n");

    await bot.sendMessage(msg.chat.id, text);
  } catch (error) {
    console.error("report command error:", error.message);
    await bot.sendMessage(msg.chat.id, "Could not load report. Please check Dashboard sheet.");
  }
});

console.log("Simple ERP Telegram bot is running...");
