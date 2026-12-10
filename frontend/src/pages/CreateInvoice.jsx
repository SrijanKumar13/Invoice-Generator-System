

import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

import BusinessDetails from '../components/BusinessDetails'
import CustomerDetails from '../components/CustomerDetails'
import InvoiceItems from '../components/InvoiceItems'
import InvoiceSummary from '../components/InvoiceSummary'
import InvoicePreview from './InvoicePreview'

function CreateInvoice({ setPage }) {

  const [showPreview, setShowPreview] = useState(false)

  const [business, setBusiness] = useState({
    name: '',
    address: '',
    phone: '',
    gstin: ''
  })

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    gstin: ''
  })

  const [items, setItems] = useState([
    { description: '', quantity: 1, price: 0, gst: 18 }
  ])

  function updateBusiness(field, value) {
    setBusiness({
      ...business,
      [field]: value
    })
  }

  function updateCustomer(field, value) {
    setCustomer({
      ...customer,
      [field]: value
    })
  }

  function addItem() {
    setItems([
      ...items,
      { description: '', quantity: 1, price: 0, gst: 18 }
    ])
  }

  function updateItem(index, field, value) {
    const updatedItems = [...items]
    updatedItems[index][field] = value
    setItems(updatedItems)
  }

  function removeItem(index) {
    const updatedItems = items.filter((item, i) => i !== index)
    setItems(updatedItems)
  }

  const subtotal = items.reduce((total, item) => {
    return total + Number(item.quantity) * Number(item.price)
  }, 0)

  const totalGST = items.reduce((total, item) => {
    const amount = Number(item.quantity) * Number(item.price)
    const gstAmount = amount * Number(item.gst) / 100
    return total + gstAmount
  }, 0)

  const grandTotal = subtotal + totalGST

  // Generate and download PDF using FastAPI
  async function downloadPDF() {

    try {
      console.log('Download PDF button clicked')

      const response = await fetch('http://127.0.0.1:8000/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          business,
          customer,
          items
        })
      })

      if (!response.ok) {
        alert('PDF generation failed')
        return
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = url
      link.download = 'Invoice.pdf'

      document.body.appendChild(link)
      link.click()
      link.remove()

      window.URL.revokeObjectURL(url)

    } catch (error) {
      alert('Unable to connect to the backend')
      console.error(error)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    setShowPreview(true)
  }

  return (
    <div>

      {showPreview ? (

        <div>

          <button
            type="button"
            onClick={() => setShowPreview(false)}
          >
            <ArrowLeft size={18} />
            Back to Edit
          </button>

          <InvoicePreview
            business={business}
            customer={customer}
            items={items}
            subtotal={subtotal}
            totalGST={totalGST}
            grandTotal={grandTotal}
            onDownload={downloadPDF}
          />

        </div>

      ) : (

        <div>

          <button
            type="button"
            onClick={() => setPage('dashboard')}
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <h1 style={{ marginTop: '30px' }}>Create Invoice</h1>
          <p>Enter the details to create a new invoice.</p>

          <form onSubmit={handleSubmit}>

            <BusinessDetails
              business={business}
              updateBusiness={updateBusiness}
            />

            <CustomerDetails
              customer={customer}
              updateCustomer={updateCustomer}
            />

            <InvoiceItems
              items={items}
              addItem={addItem}
              updateItem={updateItem}
              removeItem={removeItem}
            />

            <InvoiceSummary
              subtotal={subtotal}
              totalGST={totalGST}
              grandTotal={grandTotal}
            />

            <button type="submit">
              Preview Invoice
            </button>

          </form>

        </div>

      )}

    </div>
  )
}

export default CreateInvoice
