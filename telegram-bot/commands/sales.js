const sheetsService = require("../services/googleSheetsService");
const { getTodayDate } = require("../utils/formatter");

async function handleSaleCommand(bot, msg, match) {
  const chatId = msg.chat.id;
  const args = (match && match[1] ? match[1] : "").trim().split(/\s+/);

  if (args.length < 3) {
    await bot.sendMessage(chatId, "Usage: /sale {qty} {product} {price}\nExample: /sale 2 bread 50");
    return;
  }

  const quantity = Number(args[0]);
  const price = Number(args[args.length - 1]);
  const product = args.slice(1, -1).join(" ");

  if (!Number.isFinite(quantity) || quantity <= 0) {
    await bot.sendMessage(chatId, "Quantity must be a number greater than 0.");
    return;
  }

  if (!Number.isFinite(price) || price <= 0) {
    await bot.sendMessage(chatId, "Price must be a number greater than 0.");
    return;
  }

  if (!product) {
    await bot.sendMessage(chatId, "Product name is required.");
    return;
  }

  await sheetsService.addSale({
    date: getTodayDate(),
    product,
    quantity,
    price
  });

  await bot.sendMessage(chatId, `Sale saved: ${quantity} x ${product} @ ${price}`);
}

module.exports = { handleSaleCommand };
