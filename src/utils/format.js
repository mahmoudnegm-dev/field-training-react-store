const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
})

export function formatPrice(value) {
  return currencyFormatter.format(Number(value) || 0)
}

export function truncate(text, limit) {
  const value = String(text || '')
  return value.length > limit ? `${value.slice(0, limit).trim()}...` : value
}
