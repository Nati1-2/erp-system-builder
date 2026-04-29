const sheetsService = require("../services/googleSheetsService");
const { getTodayDate } = require("../utils/formatter");

async function handleExpenseCommand(bot, msg, match) {
  const chatId = msg.chat.id;
  const args = (match && match[1] ? match[1] : "").trim().split(/\s+/);

  if (args.length < 2) {
    await bot.sendMessage(chatId, "Usage: /expense {amount} {description}\nExample: /expense 100 fuel");
    return;
  }

  const amount = Number(args[0]);
  const description = args.slice(1).join(" ");

  if (!Number.isFinite(amount) || amount <= 0) {
    await bot.sendMessage(chatId, "Amount must be a number greater than 0.");
    return;
  }

  if (!description) {
    await bot.sendMessage(chatId, "Description is required.");
    return;
  }

  await sheetsService.addExpense({
    date: getTodayDate(),
    description,
    amount
  });

  await bot.sendMessage(chatId, `Expense saved: ${amount} for ${description}`);
}

module.exports = { handleExpenseCommand };
