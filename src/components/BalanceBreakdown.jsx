import React from 'react';
import { formatCurrency } from '../utils/currency';

const breakdownItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '4px 0',
  borderBottom: '1px solid #444',
};

const expenseNameStyle = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  maxWidth: '200px',
  flexShrink: 1,
};

function BalanceBreakdown({ member, expenses, breakdown }) {
  if (breakdown.lines.length === 0) {
    return <p>No transactions yet.</p>;
  }

  return (
    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#2a2a2a', borderRadius: '4px' }}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {breakdown.lines.map((line, index) => {
          const expense = expenses.find(e => e.id === line.expenseId);
          const expenseName = expense ? expense.name : '...';
          return (
            <li key={index} style={breakdownItemStyle}>
              <span
                style={{
                  ...expenseNameStyle,
                  color: line.type === 'credit' ? '#4caf50' : '#f44336',
                }}
                title={expenseName}
              >
                {line.type === 'credit' ? '+' : '-'} {expenseName}
              </span>
              <span style={{ color: line.type === 'credit' ? '#4caf50' : '#f44336', marginLeft: '10px' }}>
                {formatCurrency(line.amount)}
              </span>
            </li>
          );
        })}
      </ul>
      <div style={{ ...breakdownItemStyle, borderBottom: 'none', fontWeight: 'bold', marginTop: '10px' }}>
        <span>Net Balance</span>
        <span>
          {
            breakdown.net === 0 ? formatCurrency(0) :
            breakdown.net > 0 ? `+${formatCurrency(breakdown.net)}` :
            `-${formatCurrency(Math.abs(breakdown.net))}`
          }
        </span>
      </div>
      <p style={{ fontSize: '0.8em', color: '#aaa', margin: '5px 0 0' }}>
        {
          breakdown.net === 0 ? "You are settled up." :
          breakdown.net > 0 ? "You are owed this amount." :
          "You owe this amount."
        }
      </p>
    </div>
  );
}

export default BalanceBreakdown;