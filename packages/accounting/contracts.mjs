// Map each reviewed src/routes.rs method to the actual handler body and response.
// Numbers are integer minor units. Totals exceeding safe JS range travel as text.
export const accountingContract = {};
const type = name => 'import("./types.js").' + name;
const success = name => type("Success") + "<" + type(name) + ">";
function register(method,path,methodName,purpose,auth,response,query,input) {
  accountingContract["accounting:"+method+" "+path] = {
    methodName, typeBase:methodName[0].toUpperCase()+methodName.slice(1), response, purpose, auth,
    ...(query?{query:type(query)}:{}), ...(input?{input:type(input)}:{})
  };
}
const publicGet = (path,method,purpose,output) => register("GET",path,method,purpose,"Public service metadata.",type(output));
publicGet("/health","health","Check service liveness.","ServiceHealth");
publicGet("/ready","ready","Check database access. A successful response is an empty body and 503 indicates failure.","Readiness");
publicGet("/api/openapi.json","openApi","Inspect the service route and permission catalog.","AccountingOpenApi");
publicGet("/api/v1/integration/flow","flow","Inspect the queue and supported event payloads.","FlowMetadata");
const base = "/api/v1/accounting/books";
const auth = (suffix,action) => {
  if(action==="create") return "IDP accounting:create. The principal becomes the initial book member.";
  const scoped="IDP accounting:"+action+"_own or accounting:"+action+"_all";
  return scoped+(suffix?" and active membership in this book.":
    ". With only accounting:create the directory returns no books.");
};
const path = suffix => base+(suffix?"/{book}/"+suffix:"");
const read = (suffix,op,action,response,purpose,query) =>
  register("GET",path(suffix),op,purpose,auth(suffix,action),success(response),query);
const write = (suffix,op,action,input,purpose) =>
  register("POST",path(suffix),op,purpose,auth(suffix,action),success("Mutation"),null,input);

read("","books","list","BookDirectory","List accessible books, the current user UUID and available accounting actions.");
read("records","records","list","Summary[]","List up to 100 newest references per page, without amounts, participants or journal lines.","RecordFilter");
read("records/{id}","record","read","Detail","Inspect the source document, ledger postings and links.");
read("members","members","members_list","Membership[]","List access grants for this book, including revoked access.","PageFilter");
read("reports","report","report","ReportRow[]","Read trial balance, ledger movements, financial statements, aging, reconciliation or expense budgets. Monetary aggregates are decimal integer strings.","ReportFilter");
read("audit","audit","audit","AuditEntry[]","List successful actions in reverse sequence without raw request bodies.","PageFilter");
read("tax-register","taxRegister","export","TaxRow[]","Export itemized invoice and tax data for review, in pages of 100. This does not submit a tax return.","RegisterFilter");
write("","createBook","create","NewBook","Open an independent book and grant the initiating user access.");
write("members","setMember","members","Membership","Grant or revoke another user’s access. The user must also have each IDP action permission.");
write("accounts","createAccount","chart","Account","Add a unique account code with a fixed financial statement classification.");
write("periods","openPeriod","periods","Period","Create a fiscal period with inclusive, nonoverlapping boundaries.");
write("close","closePeriod","close","Target","Lock an open fiscal period permanently. Later postings to that period fail.");
write("drafts","createDraft","draft","Draft","Prepare a balanced journal draft in an open period. No posting occurs yet.");
write("post","postJournal","post","Target","Post an existing draft exactly once. A second user is required in dual approval books.");
write("reverse","reverseJournal","reverse","Reversal","Append a compensating journal for a posted manual entry in an open period.");
write("invoices","issueInvoice","invoice","ManualBilling","Post a customer invoice or supplier bill and its tax lines using configured accounts.");
write("credit-notes","issueCredit","credit","ManualCredit","Credit one or more original invoice lines. A paid invoice can leave an outstanding refund.");
write("unreconcile","unreconcilePayment","unreconcile","Unreconcile","Remove a bank match in an open period and record the reason. Existing payment postings are retained.");
write("imports/erp","importErpInvoice","import","ErpBilling","Import one ERP invoice or a linked credit in creation order. An identical external reference and body replay safely, while a changed body conflicts.");
write("payments","recordPayment","settle","Payment","Apply a payment to an invoice or a refund to a credit. Clearing a cheque is atomic with settlement.");
write("cheques","registerCheque","cheque","Cheque","Register a pending cheque against an outstanding invoice.");
write("bounce","bounceCheque","cheque","Target","Mark a pending cheque as bounced without changing the general ledger.");
write("statements","recordBankLine","statement","BankLine","Register a signed statement row with a unique reference.");
write("reconcile","reconcilePayment","reconcile","Reconciliation","Match one unmatched bank row and payment with the same signed amount and bank account.");
write("budgets","createBudget","budget","Budget","Plan one expense account per period and optional cost center.");
write("assets","registerAsset","asset","Asset","Register an existing capital asset with straight-line depreciation parameters. Record acquisition separately.");
write("depreciate","depreciateAsset","depreciate","Target","Post the next monthly depreciation charge. Reuse an X-Idempotency-Key UUID on retries to avoid advancing twice.");
