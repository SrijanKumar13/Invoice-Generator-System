
import { Plus, Trash2 } from 'lucide-react'

function InvoiceItems({ items, addItem, updateItem, removeItem }) {
  return (
    <section className="form-section">

      <div className="section-heading">
        <h2>Invoice Items</h2>

        <button onClick={addItem}>
          <Plus size={16} />
          Add Item
        </button>
      </div>

      {items.map((item, index) => (

        <div className="item-row" key={index}>

          <div>
            <label>Item Description</label>
            <input
              type="text"
              placeholder="Enter product name"
              value={item.description}
              onChange={(e) =>
                updateItem(index, 'description', e.target.value)
              }
              required
            />
          </div>

          <div>
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateItem(index, 'quantity', e.target.value)
              }
            />
          </div>

          <div>
            <label>Price (₹)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={item.price}
              onChange={(e) =>
                updateItem(index, 'price', e.target.value)
              }
            />
          </div>

          <div>
            <label>GST Rate</label>
            <select
              value={item.gst}
              onChange={(e) =>
                updateItem(index, 'gst', e.target.value)
              }
            >
              <option value="0">0%</option>
              <option value="3">3%</option>
              <option value="5">5%</option>
              <option value="12">12%</option>
              <option value="18">18%</option>
              <option value="28">28%</option>
            </select>
          </div>

          <div>
            <label>Amount (₹)</label>
            <p>
              ₹{(
                Number(item.quantity) * Number(item.price)
              ).toFixed(2)}
            </p>
          </div>

          <button
            type="button"
            className="remove-button"
            onClick={() => removeItem(index)}
            disabled={items.length === 1}
            title="Remove item"
          >
            <Trash2 size={18} />
          </button>

        </div>

      ))}

    </section>
  )
}

export default InvoiceItems
