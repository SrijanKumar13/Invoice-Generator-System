
function BusinessDetails({ business, updateBusiness }) {
  return (
    <section className="form-section">

      <h2>Business Details (Seller)</h2>

      <label>Business Name</label>
      
      <input
        type="text"
        placeholder="Enter business name"
        value={business.name}
        onChange={(e) => updateBusiness('name', e.target.value)}
        required
      />


      <label>Business Address</label>
      <textarea
        placeholder="Enter business address"
        value={business.address}
        onChange={(e) =>
          updateBusiness('address', e.target.value)
        }
      ></textarea>

      <label>Phone Number</label>
      <input
        type="tel"
        placeholder="Enter business phone number"
        value={business.phone}
        onChange={(e) =>
          updateBusiness('phone', e.target.value)
        }
      />

      <label>GSTIN (Optional)</label>
      <input
        type="text"
        placeholder="Enter business GSTIN"
        value={business.gstin}
        onChange={(e) =>
          updateBusiness('gstin', e.target.value)
        }
      />

    </section>
  )
}

export default BusinessDetails
