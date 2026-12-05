/** Format an integer VND amount as "190.000 ₫" */
export function formatMoney(amount: number): string {
  return amount.toLocaleString('vi-VN').replace(/,/g, '.') + ' ₫'
}

export function Money({ amount }: { amount: number }) {
  return <span className="money">{formatMoney(amount)}</span>
}
