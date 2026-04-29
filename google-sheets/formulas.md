# Google Sheets Formulas Setup

Create these tabs in one spreadsheet:
- Inventory
- Sales
- Expenses
- Cash Flow
- Dashboard

## 1) Inventory Sheet
Headers in row 1:
- A1: Date
- B1: Item Name
- C1: Quantity In
- D1: Quantity Out
- E1: Balance

Balance formula in E2 (running stock per item):

```excel
=ARRAYFORMULA(IF(B2:B="","",SUMIFS(C$2:C,B$2:B,B2:B)-SUMIFS(D$2:D,B$2:B,B2:B)))
```

## 2) Sales Sheet
Headers:
- A1: Date
- B1: Product
- C1: Quantity
- D1: Price
- E1: Total

Total formula in E2:

```excel
=ARRAYFORMULA(IF(C2:C="","",C2:C*D2:D))
```

## 3) Expenses Sheet
Headers:
- A1: Date
- B1: Description
- C1: Amount

## 4) Cash Flow Sheet
Headers:
- A1: Date
- B1: Total Sales
- C1: Total Expenses
- D1: Net Cash Flow

Simple daily summary formula example (manual date in A2 first):

```excel
=IF(A2="","",SUMIFS(Sales!E:E,Sales!A:A,A2))
```
for B2,

```excel
=IF(A2="","",SUMIFS(Expenses!C:C,Expenses!A:A,A2))
```
for C2,

```excel
=IF(A2="","",B2-C2)
```
for D2.

You can drag down for more dates.

## 5) Dashboard Sheet
Use labels in column A and formulas in column B:

- A1: Metric | B1: Value
- A2: Total Sales
- A3: Total Expenses
- A4: Net Profit
- A5: Low Inventory Alert

Formulas:

B2:
```excel
=SUM(Sales!E2:E)
```

B3:
```excel
=SUM(Expenses!C2:C)
```

B4:
```excel
=B2-B3
```

B5 (list low stock items where balance <= 5):
```excel
=IFERROR(TEXTJOIN(", ",TRUE,QUERY(Inventory!B2:E,"select B where E <= 5 label B ''",0)),"No alerts")
```
