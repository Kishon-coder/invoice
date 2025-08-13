import React, { useState } from "react";
import jsPDF from "jspdf";

const InvoiceForm = () => {
  const [client, setClient] = useState({
    name: "",
    address: "",
    invoiceNumber: "",
    date: "",
  });

  const [items, setItems] = useState([
    { description: "", quantity: 0, rate: 0, amount: 0 },
  ]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = field === "description" ? value : parseFloat(value) || 0;
    newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { description: "", quantity: 0, rate: 0, amount: 0 }]);
  };

  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const getSubtotal = () => items.reduce((sum, item) => sum + item.amount, 0);
  const tax = getSubtotal() * 0.18;
  const total = getSubtotal() + tax;

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text(`Invoice #${client.invoiceNumber}`, 10, 10);
    doc.text(`Date: ${client.date}`, 10, 20);
    doc.text(`Client: ${client.name}`, 10, 30);
    doc.text(`Address: ${client.address}`, 10, 40);

    let y = 60;
    items.forEach((item, i) => {
      doc.text(`${i + 1}. ${item.description} - ${item.quantity} x ${item.rate} = ₹${item.amount}`, 10, y);
      y += 10;
    });

    doc.text(`Subtotal: ₹${getSubtotal().toFixed(2)}`, 10, y + 10);
    doc.text(`Tax (18%): ₹${tax.toFixed(2)}`, 10, y + 20);
    doc.text(`Total: ₹${total.toFixed(2)}`, 10, y + 30);

    doc.save("invoice.pdf");
  };

  return (
    <div className="bg-white shadow p-6 rounded-lg max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Client Details</h2>
      <input className="input" placeholder="Client Name" value={client.name} onChange={(e) => setClient({ ...client, name: e.target.value })} />
      <input className="input" placeholder="Client Address" value={client.address} onChange={(e) => setClient({ ...client, address: e.target.value })} />
      <input className="input" placeholder="Invoice Number" value={client.invoiceNumber} onChange={(e) => setClient({ ...client, invoiceNumber: e.target.value })} />
      <input className="input" placeholder="Date" type="date" value={client.date} onChange={(e) => setClient({ ...client, date: e.target.value })} />

      <h2 className="text-xl font-semibold mt-6 mb-4">Invoice Items</h2>
      {items.map((item, index) => (
        <div key={index} className="grid grid-cols-4 gap-2 mb-2 items-center">
          <input className="input" placeholder="Description" value={item.description} onChange={(e) => handleItemChange(index, "description", e.target.value)} />
          <input className="input" placeholder="Quantity" type="number" value={item.quantity} onChange={(e) => handleItemChange(index, "quantity", e.target.value)} />
          <input className="input" placeholder="Rate" type="number" value={item.rate} onChange={(e) => handleItemChange(index, "rate", e.target.value)} />
          <button className="bg-red-500 text-white rounded px-2 py-1" onClick={() => removeItem(index)}>Remove</button>
        </div>
      ))}
      <button className="bg-blue-500 text-white px-3 py-1 rounded mt-2" onClick={addItem}>+ Add Item</button>

      <div className="mt-6">
        <p>Subtotal: ₹{getSubtotal().toFixed(2)}</p>
        <p>Tax (18%): ₹{tax.toFixed(2)}</p>
        <p className="font-bold">Total: ₹{total.toFixed(2)}</p>
      </div>

      <button className="bg-green-600 text-white px-4 py-2 rounded mt-4" onClick={generatePDF}>Download PDF</button>
    </div>
  );
};

export default InvoiceForm;
