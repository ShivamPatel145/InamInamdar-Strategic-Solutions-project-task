export function sanitizeMoney(value: number) {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Number(value))
}

export function calculateInvoiceTotal(subtotal: number, taxAmount: number) {
  const safeSubtotal = sanitizeMoney(subtotal)
  const safeTaxAmount = sanitizeMoney(taxAmount)
  return safeSubtotal + safeTaxAmount
}
