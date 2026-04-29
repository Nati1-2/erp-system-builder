const sheetsService = require("../services/googleSheetsService");
const { getTodayDate } = require("../utils/formatter");

async function handleInventoryCommand(bot, msg, match) {
  const chatId = msg.chat.id;
  const args = (match && match[1] ? match[1] : "").trim().split(/\s+/);

  if (args.length < 3) {
    await bot.sendMessage(
      chatId,
      "Usage: /inventory add {qty} {item} OR /inventory remove {qty} {item}\nExample: /inventory add 10 rice"
    );
    return;
  }

  const action = String(args[0]).toLowerCase();
  const qty = Number(args[1]);
  const item = args.slice(2).join(" ");

  if (!["add", "remove"].includes(action)) {
    await bot.sendMessage(chatId, "Action must be add or remove.");
    return;
  }

  if (!Number.isFinite(qty) || qty <= 0) {
    await bot.sendMessage(chatId, "Quantity must be a number greater than 0.");
    return;
  }

  if (!item) {
    await bot.sendMessage(chatId, "Item name is required.");
    return;
  }

  const quantityIn = action === "add" ? qty : 0;
  const quantityOut = action === "remove" ? qty : 0;

  await sheetsService.addInventory({
    date: getTodayDate(),
    item,
    quantityIn,
    quantityOut
  });

  await bot.sendMessage(chatId, `Inventory updated: ${action} ${qty} ${item}`);
}

module.exports = { handleInventoryCommand };
