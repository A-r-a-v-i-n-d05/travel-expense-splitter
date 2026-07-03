import React, { useState } from 'react';
import { calculateBreakdowns, simplifyDebts } from '../utils/settlement';
import { formatCurrency } from '../utils/currency';
import BalanceBreakdown from './BalanceBreakdown';

function Settlement({ expenses, members }) {
  const [expandedMember, setExpandedMember] = useState(null);

  if (members.length < 2 || expenses.length === 0) {
    return null; // No settlement needed
  }

  const breakdowns = calculateBreakdowns(expenses, members);
  const netBalances = Object.keys(breakdowns).reduce((acc, memberId) => {
    // The net balance is derived directly from the breakdown calculation, ensuring consistency.
    acc[memberId] = breakdowns[memberId].net;
    return acc;
  }, {});
  const transactions = simplifyDebts(netBalances);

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
      <h3 style={{ marginTop: '2em' }}>Member Balances</h3>
      {members.map(member => (
        <div key={member.id} className="card" style={{ marginBottom: '0.5em' }}>
          <div onClick={() => setExpandedMember(expandedMember === member.id ? null : member.id)} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
            <strong>{member.name}</strong>
            <span style={{ color: netBalances[member.id] >= 0 ? '#4caf50' : '#f44336' }}>
              Net: {formatCurrency(netBalances[member.id] || 0)}
            </span>
          </div>
          {expandedMember === member.id && (
            <BalanceBreakdown member={member} expenses={expenses} breakdown={breakdowns[member.id]} />
          )}
        </div>
      ))}
    </div>
  );
}

export default Settlement;