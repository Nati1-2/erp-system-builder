async function handleHelpCommand(bot, msg) {
  const chatId = msg.chat.id;

  const helpText = [
    "Simple ERP Bot Commands:",
    "/sale {qty} {product} {price}",
    "/expense {amount} {description}",
    "/inventory add {qty} {item}",
    "/inventory remove {qty} {item}",
    "/report",
    "",
    "Examples:",
    "/sale 2 bread 50",
    "/expense 100 fuel",
    "/inventory add 10 rice"
  ].join("\n");

  await bot.sendMessage(chatId, helpText);
}

module.exports = { handleHelpCommand };
