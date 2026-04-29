# Project Plan (Simple ERP)

## Goal
Build a lightweight ERP that non-technical staff can use through Telegram.

## Scope
1. Google Sheets as central data store
2. Telegram bot for data entry
3. Simple reporting from dashboard cells

## Sheets
- Inventory: movements and running balance
- Sales: daily transactions and totals
- Expenses: outgoing costs
- Cash Flow: sales vs expenses
- Dashboard: key business numbers + low stock alert

## Bot Commands
- `/sale {qty} {product} {price}`
- `/expense {amount} {description}`
- `/inventory add {qty} {item}`
- `/inventory remove {qty} {item}`
- `/report`

## Simplicity Rules
- Small files
- Clear function names
- Basic validation only
- Human-readable error messages
