


function InvoicePreview({
  business,
  customer,
  items,
  subtotal,
  totalGST,
  grandTotal,
  onDownload
}) {

  return (
    <div>

      {/* Download PDF Button */}
      <button
        type="button"
        onClick={onDownload}
      >
        Download PDF
      </button>

      <div className="invoice-preview">

        {/* Invoice Header */}
        <div className="invoice-top">

          <div>
            <h1>{business.name}</h1>
            <p>{business.address}</p>
            <p>Phone: {business.phone}</p>

            {business.gstin && (
              <p>GSTIN: {business.gstin}</p>
            )}
          </div>

          <div className="invoice-title">
            <h2>TAX INVOICE</h2>
            <p>Invoice No: INV-001</p>
            <p>Date: {new Date().toLocaleDateString('en-IN')}</p>
          </div>

        </div>

        <hr />

        {/* Seller and Customer Details */}
        <div className="invoice-parties">

          <div className="party-box">
            <h3>Bill From</h3>
            <h4>{business.name}</h4>
            <p>{business.address}</p>
            <p>Phone: {business.phone}</p>

            {business.gstin && (
              <p>GSTIN: {business.gstin}</p>
            )}
          </div>

          <div className="party-box">
            <h3>Bill To</h3>
            <h4>{customer.name}</h4>
            <p>{customer.address}</p>
            <p>Phone: {customer.phone}</p>

            {customer.gstin && (
              <p>GSTIN: {customer.gstin}</p>
            )}
          </div>

        </div>

        {/* Product Table */}
        <div className="invoice-table">

          <h3>Invoice Items</h3>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Price</th>
                <th>GST</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => {

                const amount = Number(item.quantity) * Number(item.price)
                const gstAmount = amount * Number(item.gst) / 100

                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.description}</td>
                    <td>{item.quantity}</td>
                    <td>₹{Number(item.price).toFixed(2)}</td>
                    <td>{item.gst}%</td>
                    <td>₹{(amount + gstAmount).toFixed(2)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>

        </div>

        {/* Invoice Total */}
        <div className="invoice-bottom">

          <div className="invoice-note">
            <h3>Thank You</h3>
            <p>Please Visit Again.</p>
          </div>

          <div className="invoice-totals">

            <div>
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div>
              <span>Total GST</span>
              <span>₹{totalGST.toFixed(2)}</span>
            </div>

            <div className="final-total">
              <span>Grand Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default InvoicePreview
