
function InvoiceSummary({ subtotal, totalGST, grandTotal }) {
  return (
    <section className="form-section">

      <h2>Invoice Summary</h2>

      <div className="summary-row">
        <span>Subtotal</span>
        <span>₹{subtotal.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Total GST</span>
        <span>₹{totalGST.toFixed(2)}</span>
      </div>

      <div className="summary-row grand-total">
        <span>Grand Total</span>
        <span>₹{grandTotal.toFixed(2)}</span>
      </div>

    </section>
  )
}

export default InvoiceSummary
