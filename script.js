const TAX_RATE = 0.18;

const items = [
  { name: "Service Fee", price: 50.00, quantity: 1 },
  { name: "Product License", price: 15.50, quantity: 3 }
];

function renderTable() {
  const tbody = document.getElementById('invoice-body');
  tbody.innerHTML = '';
  items.forEach((item, idx) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <input type="text" value="${item.name}" onchange="updateItem(${idx}, 'name', this.value)" />
      </td>
      <td>
        <input type="number" min="0" step="0.01" value="${item.price}" onchange="updateItem(${idx}, 'price', parseFloat(this.value))" />
      </td>
      <td>
        <input type="number" min="1" value="${item.quantity}" onchange="updateItem(${idx}, 'quantity', parseInt(this.value))" />
      </td>
      <td>${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button class="remove-btn" onclick="removeItem(${idx})">X</button>
      </td>
    `;
    tbody.appendChild(row);
  });
  updateTotals();
}

function updateItem(idx, field, value) {
  items[idx][field] = value || (field === 'name' ? '' : 0);
  renderTable();
}

function removeItem(idx) {
  items.splice(idx, 1);
  renderTable();
}

function addItem() {
  items.push({ name: '', price: 0, quantity: 1 });
  renderTable();
}

function updateTotals() {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * TAX_RATE;
  const grandTotal = subtotal + tax;

  document.getElementById('subtotal').textContent = subtotal.toFixed(2);
  document.getElementById('tax').textContent = tax.toFixed(2);
  document.getElementById('grand-total').textContent = grandTotal.toFixed(2);
}

// Button event
document.getElementById('add-item-btn').addEventListener('click', addItem);

// Initial render
renderTable();
