function distributeRemainder(total, numShares) {
    const remainder = total % numShares;
    const shares = [];
    for (let i = 0; i < numShares; i++) {
        shares.push(Math.floor(total / numShares));
    }
    for (let i = 0; i < remainder; i++) {
        shares[i]++;
    }
    return shares;
}

export function calculateBalances(expenses, members) {
    const balances = members.reduce((acc, member) => {
        acc[member.id] = { paid: 0, owed: 0, name: member.name };
        return acc;
    }, {});

    expenses.forEach(expense => {
        if (!balances[expense.paidBy]) return; // Payer has been removed

        balances[expense.paidBy].paid += expense.amount;

        const validIncluded = expense.included.filter(id => balances[id]);
        if (validIncluded.length === 0) return;

        const shares = distributeRemainder(expense.amount, validIncluded.length);

        validIncluded.forEach((memberId, index) => {
            balances[memberId].owed += shares[index];
        });
    });

    const netBalances = {};
    for (const memberId in balances) {
        netBalances[memberId] = balances[memberId].paid - balances[memberId].owed;
    }
    return netBalances;
}

export function simplifyDebts(balances) {
    const debtors = [];
    const creditors = [];

    for (const person in balances) {
        const balance = balances[person];
        if (balance > 0) {
            creditors.push({ person, amount: balance });
        } else if (balance < 0) {
            debtors.push({ person, amount: -balance });
        }
    }

    const transactions = [];

    while (debtors.length > 0 && creditors.length > 0) {
        const debtor = debtors[0];
        const creditor = creditors[0];
        const amount = Math.min(debtor.amount, creditor.amount);

        transactions.push({ from: debtor.person, to: creditor.person, amount });

        debtor.amount -= amount;
        creditor.amount -= amount;

        if (debtor.amount === 0) debtors.shift();
        if (creditor.amount === 0) creditors.shift();
    }

    return transactions;
}