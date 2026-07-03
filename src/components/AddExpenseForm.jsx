import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, push } from 'firebase/database';
import { centsToDollars, dollarsToCents } from '../utils/currency';

function AddExpenseForm({ tripId, members, onSave }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [included, setIncluded] = useState([]);

  useEffect(() => {
    // Default to all members included
    setIncluded(members.map(m => m.id));
    // Default payer to the first member if available
    if (members.length > 0) {
      setPaidBy(members[0].id);
    }
  }, [members]);

  const handleIncludedChange = (memberId) => {
    setIncluded(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const amountInCents = dollarsToCents(amount);

    if (!trimmedName || amountInCents <= 0 || !paidBy || included.length === 0) {
      alert('Please fill all fields correctly. Amount must be positive and at least one member must be included.');
      return;
    }
    
    // Check if payer and included members still exist
    const allMemberIds = members.map(m => m.id);
    if (!allMemberIds.includes(paidBy) || !included.every(id => allMemberIds.includes(id))) {
        alert("Some members involved in this expense no longer exist. Please refresh and try again.");
        return;
    }

    const newExpense = {
      name: trimmedName,
      amount: amountInCents,
      paidBy,
      included,
      splitType: 'equal', // For simplicity, only implementing equal split as per core request
    };

    const expensesRef = ref(db, `trips/${tripId}/expenses`);
    push(expensesRef, newExpense);

    onSave(); // Close form
  };

  return (
    <div className="card">
      <h3>Add New Expense</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Description: </label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div>
          <label>Amount (₹): </label>
          <input type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} required />
        </div>
        <div>
          <label>Paid by: </label>
          <select value={paidBy} onChange={e => setPaidBy(e.target.value)} required>
            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div>
          <label>Split between: </label>
          <div>
            {members.map(m => (
              <label key={m.id} style={{ display: 'block' }}>
                <input
                  type="checkbox"
                  checked={included.includes(m.id)}
                  onChange={() => handleIncludedChange(m.id)}
                />
                {m.name}
              </label>
            ))}
          </div>
        </div>
        <button type="submit">Save Expense</button>
      </form>
    </div>
  );
}

export default AddExpenseForm;