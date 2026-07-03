import React, { useState } from 'react';
import useTrip from '../hooks/useTrip';
import MemberList from '../components/MemberList';
import AddExpenseForm from '../components/AddExpenseForm';
import ExpenseList from '../components/ExpenseList';
import Settlement from '../components/Settlement';
import ShareTrip from '../components/ShareTrip';
import { formatCurrency } from '../utils/currency';

function TripPage({ tripId, navigate }) {
  const { trip, loading, error } = useTrip(tripId);
  const [showAddExpense, setShowAddExpense] = useState(false);

  if (loading) return <p>Loading trip...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (!trip) return (
    <div>
      <h1>Trip not found</h1>
      <p>The trip ID "{tripId}" is invalid or the trip has been deleted.</p>
      <button onClick={() => navigate('/')}>Go Home</button>
    </div>
  );

  const members = trip.members ? Object.entries(trip.members).map(([id, data]) => ({ id, ...data })) : [];
  const expenses = trip.expenses ? Object.entries(trip.expenses).map(([id, data]) => ({ id, ...data })) : [];

  const totalSpend = expenses.reduce((sum, ex) => sum + ex.amount, 0);

  return (
    <div>
      <button onClick={() => navigate('/')} style={{ float: 'left' }}>← Home</button>
      <ShareTrip tripId={tripId} />
      <h1>{trip.name}</h1>
      <p><strong>Total Spend:</strong> {formatCurrency(totalSpend)}</p>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <MemberList tripId={tripId} members={members} />
        </div>
        <div style={{ flex: 2, minWidth: '400px' }}>
          <h2>Expenses</h2>
          <button onClick={() => setShowAddExpense(!showAddExpense)}>
            {showAddExpense ? 'Cancel' : '+ Add Expense'}
          </button>
          {showAddExpense && (
            <AddExpenseForm
              tripId={tripId}
              members={members}
              onSave={() => setShowAddExpense(false)}
            />
          )}
          <ExpenseList
            tripId={tripId}
            expenses={expenses}
            members={members}
          />
        </div>
      </div>

      <Settlement expenses={expenses} members={members} />
    </div>
  );
}

export default TripPage;