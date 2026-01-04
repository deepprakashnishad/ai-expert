const runInvoiceDecision =
  require('../application/runInvoiceDecision');

module.exports = {

  async invoice(req, res) {
    try {
      const input = req.body;

      if (!input || !input.current) {
        return res.badRequest("Invalid demo input");
      }

      const result = await runInvoiceDecision({
        tenantKey: 'demo',
        decisionType: 'invoice_approval',
        entityId: 'demo-invoice',
        contextOverride: input,
        isDemo: true
      });

      return res.ok(result);

    } catch (err) {
      return res.serverError(err);
    }
  }

};
