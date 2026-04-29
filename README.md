# Simple ERP System Builder

A practical mini-ERP for small manufacturing / meal prep businesses.

## Stack
- Google Sheets (database)
- Telegram Bot (data input)
- Node.js (backend)

## Features
- Track inventory changes
- Record sales
- Record expenses
- View quick summary report
- See dashboard totals in Google Sheets

## Folder Structure
- `demo/` sample scenarios and data placeholders
- `google-sheets/` formulas and template placeholders
- `telegram-bot/` Node.js bot source code
- `automation/` Google Apps Script alternative
- `deployment/` setup and environment guide
- `screenshots/` UI placeholders

## Quick Start
1. Create your Google Sheet with tabs:
   - Inventory
   - Sales
   - Expenses
   - Cash Flow
   - Dashboard
2. Follow formula setup in `google-sheets/formulas.md`
3. Configure service account + env in `deployment/setup-guide.md`
4. Run bot:
   - `cd telegram-bot`
   - `npm install`
   - `npm start`

## Test Commands
- `/sale 2 bread 50`
- `/expense 100 fuel`
- `/inventory add 10 rice`
- `/report`
