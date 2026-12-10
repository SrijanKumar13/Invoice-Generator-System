
function CustomerDetails({ customer, updateCustomer }) {
  return (
    <section className="form-section">

      <h2>Customer Details</h2>

      <label>Customer Name</label>
      
      <input
        type="text"
        placeholder="Enter customer name"
        value={customer.name}
        onChange={(e) => updateCustomer('name', e.target.value)}
        required
      />


      <label>Phone Number</label>
      <input
        type="tel"
        placeholder="Enter phone number"
        value={customer.phone}
        onChange={(e) =>
          updateCustomer('phone', e.target.value)
        }
      />

      <label>Billing Address</label>
      <textarea
        placeholder="Enter billing address"
        value={customer.address}
        onChange={(e) =>
          updateCustomer('address', e.target.value)
        }
      ></textarea>

      <label>GSTIN (Optional)</label>
      <input
        type="text"
        placeholder="Enter GSTIN"
        value={customer.gstin}
        onChange={(e) =>
          updateCustomer('gstin', e.target.value)
        }
      />

    </section>
  )
}

export default CustomerDetails
