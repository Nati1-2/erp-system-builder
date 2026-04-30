const { google } = require("googleapis");
const config = require("../config/config");

class GoogleSheetsService {
  constructor() {
    this.sheetsApi = null;
  }

  async init() {
    if (this.sheetsApi) return this.sheetsApi;

    if (!config.hasGoogleConfig) {
      throw new Error(
        "Google Sheets config is missing. Set GOOGLE_SPREADSHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, and GOOGLE_PRIVATE_KEY."
      );
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: config.googleClientEmail,
        private_key: config.googlePrivateKey
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"]
    });

    const client = await auth.getClient();
    this.sheetsApi = google.sheets({ version: "v4", auth: client });
    return this.sheetsApi;
  }

  async appendRow(range, values) {
    const sheets = await this.init();
    await sheets.spreadsheets.values.append({
      spreadsheetId: config.spreadsheetId,
      range,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [values]
      }
    });
  }

  async addSale({ date, product, quantity, price }) {
    // "Total" column uses formula in sheet, so we send first 4 columns only.
    await this.appendRow("Sales!A:D", [date, product, quantity, price]);
  }

  async addExpense({ date, description, amount }) {
    await this.appendRow("Expenses!A:C", [date, description, amount]);
  }

  async addInventory({ date, item, quantityIn, quantityOut }) {
    // "Balance" column is formula-driven in sheet.
    await this.appendRow("Inventory!A:D", [date, item, quantityIn, quantityOut]);
  }

  async getDashboardReport() {
    const sheets = await this.init();
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: config.spreadsheetId,
      range: "Dashboard!A1:B10"
    });

    const rows = res.data.values || [];
    const map = {};

    rows.forEach((row) => {
      const key = row[0];
      const value = row[1] || "0";
      if (key) map[key] = value;
    });

    return {
      totalSales: map["Total Sales"] || "0",
      totalExpenses: map["Total Expenses"] || "0",
      netProfit: map["Net Profit"] || "0",
      lowInventoryAlert: map["Low Inventory Alert"] || "No alerts"
    };
  }
}

module.exports = new GoogleSheetsService();
