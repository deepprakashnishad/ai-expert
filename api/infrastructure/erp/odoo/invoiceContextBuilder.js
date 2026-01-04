const invoicesAdapter = require('../../../adapters/odoo/invoices');

module.exports = async function buildInvoiceContext({ invoiceId }) {
  const raw = await invoicesAdapter.fetchInvoice(invoiceId);

  const historyRaw = await invoicesAdapter.fetchRecentInvoices({
    partnerId: raw.partner_id?.[0],
    limit: 20
  });

  const current = {
    invoice_id: raw.id,
    amount: raw.amount_total,
    currency: raw.currency_id?.[1] || "UNKNOWN",
    vendor_id: raw.partner_id?.[0],
    vendor_name: raw.partner_id?.[1],
    invoice_date: raw.invoice_date,
    due_date: raw.invoice_date_due,
    status: raw.state
  };

  const history = historyRaw.map(h => ({
    amount: h.amount_total,
    invoice_date: h.invoice_date,
    status: h.state
  }));

  console.log("Built invoice context:", { current, history });

  return {
    entity_type: "invoice",
    entity_id: String(raw.id),
    evaluation_date: new Date().toISOString().split("T")[0],
    current,
    history
  };
};
