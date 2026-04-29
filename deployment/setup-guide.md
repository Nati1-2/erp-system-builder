# Setup Guide (Simple ERP)

## 1. Create Telegram Bot
1. Open Telegram and chat with BotFather.
2. Run `/newbot` and follow steps.
3. Copy bot token.

## 2. Create Google Spreadsheet
1. Create one spreadsheet.
2. Add tabs: Inventory, Sales, Expenses, Cash Flow, Dashboard.
3. Add columns and formulas from `google-sheets/formulas.md`.

## 3. Create Google Service Account
1. Open Google Cloud Console.
2. Create project and enable **Google Sheets API**.
3. Create a service account.
4. Generate JSON key.
5. Share your spreadsheet with service account email (Editor access).

## 4. Configure Environment
1. Open `deployment/env.example`.
2. Copy values into `telegram-bot/.env`.
3. Replace with your real keys.

## 5. Install and Run Bot
```bash
cd telegram-bot
npm install
npm start
```

## 6. Run Test Commands in Telegram
- `/sale 2 bread 50`
- `/expense 100 fuel`
- `/inventory add 10 rice`
- `/report`

## 7. Troubleshooting
- If bot does not reply, check `TELEGRAM_BOT_TOKEN`.
- If sheet is not updated, check Spreadsheet ID and service account sharing.
- If auth fails, verify private key format and escaped newlines.
