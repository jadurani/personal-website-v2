// Server-only helper (not a server action): appends one inquiry row.
import "server-only";
import { JWT } from "google-auth-library";
import { GoogleSpreadsheet } from "google-spreadsheet";

/** The value trimmed, or undefined when blank. */
const setValue = (value: string | undefined) => value?.trim() || undefined;

function config() {
  const spreadsheetId = setValue(process.env.SPREADSHEET_ID);
  const sheetId = setValue(process.env.SHEET_ID);
  // A blank SHEET_ID must not become Number("") === 0, the first tab.
  const sheetIndex = sheetId === undefined ? NaN : Number(sheetId);
  const clientEmail = setValue(process.env.GOOGLE_CLIENT_EMAIL);
  const privateKey = process.env.GOOGLE_SERVICE_PRIVATE_KEY?.replace(
    /\\n/g,
    "\n"
  );

  if (
    !spreadsheetId ||
    !clientEmail ||
    !privateKey ||
    !Number.isInteger(sheetIndex)
  ) {
    throw new Error("Google Sheet is not configured");
  }
  return { spreadsheetId, sheetIndex, clientEmail, privateKey };
}

/** Appends [fullName, email, message]. Throws on missing config or Sheet errors. */
export async function appendInquiryRow(
  row: [string, string, string]
): Promise<void> {
  const { spreadsheetId, sheetIndex, clientEmail, privateKey } = config();
  const auth = new JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const doc = new GoogleSpreadsheet(spreadsheetId, auth);
  await doc.loadInfo();

  const sheet = doc.sheetsByIndex[sheetIndex];
  if (!sheet) throw new Error("Google Sheet tab not found");
  // raw: store text as typed, so input starting with "=" is never a formula.
  await sheet.addRow(row, { raw: true });
}
