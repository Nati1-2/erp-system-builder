/**
 * Optional Google Apps Script helper (alternative integration).
 * Use this only if you want to post data to Sheets without Node.js API auth.
 */

function appendSale(date, product, qty, price) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Sales");
  sheet.appendRow([date, product, qty, price]);
}

function appendExpense(date, description, amount) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Expenses");
  sheet.appendRow([date, description, amount]);
}

function appendInventory(date, item, qtyIn, qtyOut) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Inventory");
  sheet.appendRow([date, item, qtyIn, qtyOut]);
}
