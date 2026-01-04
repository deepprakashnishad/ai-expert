const runInvoiceDecision =
  require('../application/runInvoiceDecision');

module.exports = {
  async decide(req, res) {
    const tenantId = req.headers['x-tenant-id'];
    const { invoiceId } = req.params;

    console.log("InvoiceDecisionController#decide called with tenantId:", tenantId, "invoiceId:", invoiceId);

    if (!tenantId || !invoiceId) {
      return res.badRequest("Missing tenantId or invoiceId");
    }

    const result = await runInvoiceDecision({
      tenantId,
      entityRef: {
        type: 'invoice',
        id: invoiceId
      }
    });

    return res.json({ success: true, result });
  }
};
