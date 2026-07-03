import React from 'react';
import { calculateBalances, simplifyDebts } from '../utils/settlement';
import { formatCurrency } from '../utils/currency';

function Settlement({ expenses, members }) {
  if (members.length < 2 || expenses.length === 0) {
    return null; // No settlement needed
  }

  const balances = calculateBalances(expenses, members);
  const transactions = simplifyDebts(balances);

  const getMemberName = (id) => members.find(m => m.id === id)?.name || 'Unknown';

  return (
    <div className="card">
      <h2>Who Owes Whom</h2>
      {transactions.length === 0 ? (
        <p>All settled up!</p>
      ) : (
        <ul>
          {transactions.map((t, i) => (
            <li key={i}>
              <strong>{getMemberName(t.from)}</strong> owes <strong>{getMemberName(t.to)}</strong>{' '}
              <strong>{formatCurrency(t.amount)}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Settlement;