const CURRENCY_SYMBOL = '₹';

export function formatCurrency(amountInCents) {
  const amount = amountInCents / 100;
  return `${CURRENCY_SYMBOL}${amount.toFixed(2)}`;
}

export function dollarsToCents(amount) {
  return Math.round(parseFloat(amount) * 100);
}

export function centsToDollars(amount) {
    return amount / 100;
}