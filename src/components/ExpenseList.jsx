import React from 'react';
import { db } from '../firebase';
import { ref, remove } from 'firebase/database';
import { formatCurrency } from '../utils/currency';

function ExpenseList({ tripId, expenses, members }) {

  const getMemberName = (id) => members.find(m => m.id === id)?.name || 'Unknown Member';

  const handleRemoveExpense = (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      const expenseRef = ref(db, `trips/${tripId}/expenses/${expenseId}`);
      remove(expenseRef);
    }
  };

  if (expenses.length === 0) {
    return <p>No expenses yet. Add one to get started!</p>;
  }

  return (
    <div>
      {expenses.map(expense => (
        <div key={expense.id} className="card">
          <strong>{expense.name}</strong> ({formatCurrency(expense.amount)})
          <button onClick={() => handleRemoveExpense(expense.id)} style={{ float: 'right' }}>Delete</button>
          <p style={{ margin: '0.5em 0' }}>
            Paid by: {getMemberName(expense.paidBy)}
          </p>
          <p style={{ fontSize: '0.9em', color: '#ccc' }}>
            Split among: {expense.included.map(getMemberName).join(', ')}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;